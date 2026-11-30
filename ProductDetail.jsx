import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { getProduct } from '../api/client';
import { useCart } from '../context/CartContext';
import { Spinner, ErrorMessage } from '../components/Feedback';
import Rating from '../components/Rating';
import { capitalize, formatPrice } from '../utils/format';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, loading, error, retry } = useFetch(() => getProduct(id), [id]);
  const { addToCart, getQuantity } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (loading) return <Spinner label="Loading product…" />;
  if (error) {
    return (
      <>
        <ErrorMessage message={error} onRetry={retry} />
        <p className="center"><Link to="/products" className="link">← Back to products</Link></p>
      </>
    );
  }

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const inCart = getQuantity(product.id);

  return (
    <section>
      <button className="link-btn back" onClick={() => navigate(-1)}>← Back</button>

      <div className="detail">
        <div className="detail__media">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="detail__info">
          <Link to={`/products?category=${encodeURIComponent(product.category)}`} className="card__category">
            {capitalize(product.category)}
          </Link>
          <h1>{product.title}</h1>
          {product.rating && <Rating rate={product.rating.rate} count={product.rating.count} />}
          <p className="detail__price">{formatPrice(product.price)}</p>
          <p className="detail__desc">{product.description}</p>

          <div className="detail__actions">
            <div className="qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">–</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">+</button>
            </div>
            <button className="btn btn--large" onClick={handleAdd}>
              {added ? '✓ Added to cart' : 'Add to Cart'}
            </button>
          </div>

          {inCart > 0 && (
            <p className="muted">
              You have {inCart} in your cart · <Link to="/cart" className="link">Go to cart</Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
