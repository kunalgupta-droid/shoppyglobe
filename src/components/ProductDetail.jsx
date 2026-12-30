import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { addToCart } from '../redux/cartSlice';
import formatPrice from '../utils/formatPrice';

// Details of one product, picked by the :id in the URL
export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');

  // Fetch again whenever the id changes; abort the old request on cleanup
  useEffect(() => {
    const controller = new AbortController();
    setProduct(null);
    setError('');
    fetch(`https://dummyjson.com/products/${encodeURIComponent(id)}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(res.status === 404 ? 'Product not found' : `Status ${res.status}`);
        return res.json();
      })
      .then(setProduct)
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message);
      });
    return () => controller.abort();
  }, [id]);

  if (error) return <p className="error">{error}. <Link to="/">Back to Home</Link></p>;
  if (!product) return <p>Loading product…</p>;

  return (
    <article className="detail">
      <img src={product.thumbnail} alt={product.title} loading="lazy" />
      <div>
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <p>Category: {product.category}</p>
        <p>Rating: ⭐ {product.rating}</p>
        <p>In stock: {product.stock}</p>
        <p className="price">{formatPrice(product.price)}</p>
        <button onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
      </div>
    </article>
  );
}
