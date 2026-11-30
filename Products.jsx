import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { getProducts } from '../api/client';
import ProductGrid from '../components/ProductGrid';
import CategoryFilter from '../components/CategoryFilter';
import { Spinner, ErrorMessage } from '../components/Feedback';

export default function Products() {
  const { data: products, loading, error, retry } = useFetch(getProducts);
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'all';
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('default');

  const categories = useMemo(
    () => (products ? [...new Set(products.map((p) => p.category))] : []),
    [products]
  );

  const visible = useMemo(() => {
    if (!products) return [];
    let list = products;
    if (category !== 'all') list = list.filter((p) => p.category === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((p) => p.title.toLowerCase().includes(q));
    }
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'rating') list = [...list].sort((a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0));
    return list;
  }, [products, category, query, sort]);

  const selectCategory = (cat) => setParams(cat === 'all' ? {} : { category: cat });

  return (
    <section>
      <div className="page-head">
        <h1>Products</h1>
        {products && <span className="muted">{visible.length} of {products.length} items</span>}
      </div>

      {loading && <Spinner label="Fetching products…" />}
      {error && <ErrorMessage message={error} onRetry={retry} />}

      {!loading && !error && (
        <>
          <div className="toolbar">
            <CategoryFilter categories={categories} selected={category} onSelect={selectCategory} />
            <div className="toolbar__right">
              <input
                type="search"
                className="input"
                placeholder="Search products…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search products"
              />
              <select className="input" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
                <option value="default">Sort: Featured</option>
                <option value="price-asc">Price: Low to high</option>
                <option value="price-desc">Price: High to low</option>
                <option value="rating">Top rated</option>
              </select>
            </div>
          </div>
          <ProductGrid products={visible} emptyMessage="No products match your filters." />
        </>
      )}
    </section>
  );
}
