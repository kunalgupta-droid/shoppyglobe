import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import formatPrice from '../utils/formatPrice';

// One product card in the grid
export default function ProductItem({ product, onAdd }) {
  return (
    <li className="card">
      <Link to={`/product/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        <h3>{product.title}</h3>
      </Link>
      <p className="price">{formatPrice(product.price)}</p>
      <button onClick={() => onAdd(product)}>Add to Cart</button>
    </li>
  );
}

ProductItem.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    thumbnail: PropTypes.string.isRequired,
  }).isRequired,
  onAdd: PropTypes.func.isRequired,
};
