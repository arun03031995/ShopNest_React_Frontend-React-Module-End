import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';
import Rating from './Rating';

export default function ProductCard({ product }) {
  const { addToCart, getQuantity } = useCart();
  const inCart = getQuantity(product.id);

  const handleAdd = (e) => {
    e.preventDefault(); // don't follow the card link
    addToCart(product);
  };

  return (
    <Link to={`/products/${product.id}`} className="card">
      <div className="card__media">
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>
      <div className="card__body">
        <span className="card__category">{product.category}</span>
        <h3 className="card__title">{product.title}</h3>
        {product.rating && <Rating rate={product.rating.rate} count={product.rating.count} />}
        <div className="card__footer">
          <span className="price">{formatPrice(product.price)}</span>
          <button className="btn btn--small" onClick={handleAdd}>
            {inCart ? `In cart (${inCart}) +` : 'Add +'}
          </button>
        </div>
      </div>
    </Link>
  );
}
