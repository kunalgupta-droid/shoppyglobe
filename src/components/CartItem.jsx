import PropTypes from 'prop-types';
import formatPrice from '../utils/formatPrice';

// One cart row. The parent passes the handlers as props
export default function CartItem({ item, onChange, onRemove }) {
  return (
    <li className="row">
      <img src={item.thumbnail} alt={item.title} loading="lazy" />
      <div className="grow">
        <h3>{item.title}</h3>
        <p>{formatPrice(item.price)}</p>
      </div>
      <button aria-label="Decrease quantity" disabled={item.quantity === 1}
        onClick={() => onChange(item.id, -1)}>−</button>
      <span>{item.quantity}</span>
      <button aria-label="Increase quantity" onClick={() => onChange(item.id, 1)}>+</button>
      <button onClick={() => onRemove(item.id)}>Remove</button>
    </li>
  );
}

CartItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    thumbnail: PropTypes.string.isRequired,
    quantity: PropTypes.number.isRequired,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};
