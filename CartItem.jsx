import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';

export default function CartItem({ item }) {
  const { increment, decrement, removeFromCart } = useCart();

  return (
    <li className="cart-item">
      <Link to={`/products/${item.id}`} className="cart-item__img">
        <img src={item.image} alt={item.title} />
      </Link>

      <div className="cart-item__info">
        <Link to={`/products/${item.id}`} className="cart-item__title">{item.title}</Link>
        <span className="muted">{formatPrice(item.price)} each</span>
        <button className="link-btn" onClick={() => removeFromCart(item.id)}>
          Remove
        </button>
      </div>

      <div className="qty" aria-label="Quantity">
        <button onClick={() => decrement(item.id)} aria-label={`Decrease quantity of ${item.title}`}>–</button>
        <span aria-live="polite">{item.quantity}</span>
        <button onClick={() => increment(item.id)} aria-label={`Increase quantity of ${item.title}`}>+</button>
      </div>

      <strong className="cart-item__line">{formatPrice(item.price * item.quantity)}</strong>
    </li>
  );
}
