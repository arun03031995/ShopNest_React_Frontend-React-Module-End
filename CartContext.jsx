import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

export const TAX_RATE = 0.18; // 18% estimate — change to suit your region

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { product, qty = 1 } = action;
      const existing = state.find((i) => i.id === product.id);
      if (existing) {
        return state.map((i) => (i.id === product.id ? { ...i, quantity: i.quantity + qty } : i));
      }
      const { id, title, price, image, category } = product;
      return [...state, { id, title, price, image, category, quantity: qty }];
    }
    case 'INCREMENT':
      return state.map((i) => (i.id === action.id ? { ...i, quantity: i.quantity + 1 } : i));
    case 'DECREMENT':
      return state
        .map((i) => (i.id === action.id ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0);
    case 'REMOVE':
      return state.filter((i) => i.id !== action.id);
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('cart')) ?? [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], loadCart);

  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(items));
    } catch {
      /* storage unavailable — cart still works in memory */
    }
  }, [items]);

  const value = useMemo(() => {
    const itemCount = items.reduce((n, i) => n + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const tax = subtotal * TAX_RATE;
    return {
      items,
      itemCount,
      subtotal,
      tax,
      total: subtotal + tax,
      addToCart: (product, qty) => dispatch({ type: 'ADD', product, qty }),
      increment: (id) => dispatch({ type: 'INCREMENT', id }),
      decrement: (id) => dispatch({ type: 'DECREMENT', id }),
      removeFromCart: (id) => dispatch({ type: 'REMOVE', id }),
      clearCart: () => dispatch({ type: 'CLEAR' }),
      getQuantity: (id) => items.find((i) => i.id === id)?.quantity ?? 0,
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
