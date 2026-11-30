import { Link } from 'react-router-dom';
import { useCart, TAX_RATE } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { formatPrice } from '../utils/format';

export default function Cart() {
  const { items, itemCount, subtotal, tax, total, clearCart } = useCart();

  if (!items.length) {
    return (
      <section className="empty-cart">
        <div className="empty-cart__icon" aria-hidden="true">🛒</div>
        <h1>Your cart is empty</h1>
        <p className="muted">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn btn--large">Start shopping</Link>
      </section>
    );
  }

  return (
    <section>
      <div className="page-head">
        <h1>Your cart</h1>
        <span className="muted">{itemCount} item{itemCount !== 1 && 's'}</span>
      </div>

      <div className="cart">
        <div>
          <ul className="cart__list">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </ul>
          <button className="link-btn" onClick={clearCart}>Clear cart</button>
        </div>

        <aside className="summary">
          <h2>Order summary</h2>
          <dl>
            <div><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div><dt>Estimated tax ({Math.round(TAX_RATE * 100)}%)</dt><dd>{formatPrice(tax)}</dd></div>
            <div><dt>Shipping</dt><dd>Free</dd></div>
            <div className="summary__total"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
          </dl>
          <button className="btn btn--large btn--block" onClick={() => alert('Checkout is a demo — thanks for shopping!')}>
            Checkout
          </button>
          <Link to="/products" className="link center-block">Continue shopping</Link>
        </aside>
      </div>
    </section>
  );
}
