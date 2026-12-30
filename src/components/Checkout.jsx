import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { clearCart } from '../redux/cartSlice';
import { selectCartItems, selectCartTotal } from '../redux/selectors';
import formatPrice from '../utils/formatPrice';

// Dummy checkout form with an order summary
export default function Checkout() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [placed, setPlaced] = useState(false);

  // Go back Home shortly after the order is placed
  useEffect(() => {
    if (!placed) return;
    const timer = setTimeout(() => navigate('/'), 2500);
    return () => clearTimeout(timer);
  }, [placed, navigate]);

  // Runs only after the browser has validated the form
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(clearCart());
    setPlaced(true);
  };

  if (placed) return <h1 role="status">Order placed</h1>;
  if (!items.length) return <p>Add something to your cart first. <Link to="/">Browse products</Link></p>;

  return (
    <div className="checkout">
      <form onSubmit={handleSubmit}>
        <h1>Checkout</h1>
        <label>Full name<input required name="name" /></label>
        <label>Email<input required type="email" name="email" /></label>
        <label>Phone<input required type="tel" name="phone" pattern="[0-9]{10}" title="10 digit number" /></label>
        <label>Address<textarea required name="address" /></label>
        <button>Place Order</button>
      </form>
      <aside>
        <h2>Order summary</h2>
        <ul>
          {items.map((i) => (
            <li key={i.id}>{i.title} × {i.quantity}: {formatPrice(i.price * i.quantity)}</li>
          ))}
        </ul>
        <strong>Total: {formatPrice(total)}</strong>
      </aside>
    </div>
  );
}
