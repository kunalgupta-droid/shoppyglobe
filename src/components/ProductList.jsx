import { lazy } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import useProducts from '../hooks/useProducts';
import { addToCart } from '../redux/cartSlice';
import { setSearch } from '../redux/searchSlice';
import { selectSearch } from '../redux/selectors';

const ProductItem = lazy(() => import('./ProductItem'));

// Home page: product grid with search
export default function ProductList() {
  const { products, loading, error } = useProducts();
  const search = useSelector(selectSearch);
  const dispatch = useDispatch();
  // Filter by title using the search text from Redux
  const visible = products.filter((p) =>
    p.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  if (loading) return <p>Loading products…</p>;
  if (error) return <p className="error">Could not load products: {error}. Please refresh.</p>;

  return (
    <>
      <input
        className="search"
        type="search"
        placeholder="Search products"
        aria-label="Search products"
        value={search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />
      {visible.length === 0 && <p>No products match your search.</p>}
      <ul className="grid">
        {visible.map((product) => (
          <ProductItem key={product.id} product={product} onAdd={(p) => dispatch(addToCart(p))} />
        ))}
      </ul>
    </>
  );
}
