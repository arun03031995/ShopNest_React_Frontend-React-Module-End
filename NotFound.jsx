import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="empty-cart">
      <h1>404 — Page not found</h1>
      <p className="muted">That page doesn't exist.</p>
      <Link to="/" className="btn">Go home</Link>
    </section>
  );
}
