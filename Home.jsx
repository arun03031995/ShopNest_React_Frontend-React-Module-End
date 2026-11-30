import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { getProducts } from '../api/client';
import ProductGrid from '../components/ProductGrid';
import { Spinner, ErrorMessage } from '../components/Feedback';

export default function Home() {
  const { data: products, loading, error, retry } = useFetch(getProducts);

  const featured = products
    ? [...products].sort((a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0)).slice(0, 4)
    : [];

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">New season · Free returns</p>
          <h1>Good things,<br />thoughtfully picked.</h1>
          <p className="hero__sub">
            Clothing, jewellery and electronics — browse the catalogue, filter by category, and check out in seconds.
          </p>
          <Link to="/products" className="btn btn--large">Shop all products →</Link>
        </div>
        <div className="hero__art" aria-hidden="true">
          <span>◐</span>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Top rated</h2>
          <Link to="/products" className="link">View all</Link>
        </div>
        {loading && <Spinner label="Loading featured products…" />}
        {error && <ErrorMessage message={error} onRetry={retry} />}
        {!loading && !error && <ProductGrid products={featured} />}
      </section>
    </>
  );
}
