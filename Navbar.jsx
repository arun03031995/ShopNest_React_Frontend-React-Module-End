import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Products' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { itemCount } = useCart(); // read straight from context — no props
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={() => setOpen(false)}>
          Shop<span>Sphere</span>
        </Link>

        <button
          className="navbar__toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          ☰
        </button>

        <nav className={`navbar__links ${open ? 'is-open' : ''}`}>
          {links.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/cart" className="navbar__cart" onClick={() => setOpen(false)}>
            Cart
            {itemCount > 0 && <span className="badge" aria-label={`${itemCount} items`}>{itemCount}</span>}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
