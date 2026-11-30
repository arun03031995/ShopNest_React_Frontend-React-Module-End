# ShopSphere — React E-commerce Storefront

A React 18 + Vite storefront with React Router, a Context API cart, and Axios data fetching.

## Features vs. requirements

| Requirement | Where |
|---|---|
| Routes: Home, Products, Product Detail (`/products/:id`), Cart, Contact | `src/App.jsx` |
| Reusable components: Navbar, ProductCard, CartItem, ProductGrid, CategoryFilter | `src/components/` |
| Global cart with Context API + `useContext` (no prop drilling) | `src/context/CartContext.jsx` → `useCart()` |
| Fetch with `useEffect` + Axios, loading spinner, friendly error + retry | `src/api/client.js`, `src/hooks/useFetch.js`, `src/components/Feedback.jsx` |
| Product Detail via `useParams` with Add to Cart | `src/pages/ProductDetail.jsx` |
| Cart page: +/– quantity, remove, subtotal, tax estimate, total | `src/pages/Cart.jsx`, `src/components/CartItem.jsx` |
| Netlify deploy with SPA routing | `netlify.toml`, `public/_redirects` |

Extras: cart persists in `localStorage`, category filter syncs to the URL (`/products?category=jewelery`), search + sort, responsive mobile menu, 404 page, validated contact form.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Backend API

By default the app uses `https://fakestoreapi.com`. To point it at your own backend, copy `.env.example` to `.env` and set `VITE_API_URL`. The API needs `GET /products` and `GET /products/:id` returning `{ id, title, price, description, category, image, rating?: { rate, count } }`.

To test the error state, set `VITE_API_URL=https://invalid.example` and reload.

## Deploy to Netlify

**Option A — Git (recommended)**
1. Push this folder to a GitHub repo.
2. Netlify → *Add new site* → *Import an existing project* → pick the repo.
3. Build settings are read from `netlify.toml` (`npm run build`, publish `dist`). Add `VITE_API_URL` under *Site configuration → Environment variables* if using your own backend.
4. Deploy — your live URL looks like `https://your-site.netlify.app`.

**Option B — CLI**
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

**Option C — Drag & drop**
Run `npm run build`, then drag the `dist/` folder onto https://app.netlify.com/drop.

`_redirects` / `netlify.toml` make deep links like `/products/3` work on refresh.
