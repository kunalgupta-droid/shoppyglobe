import { lazy } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { changeQuantity, removeFromCart } from '../redux/cartSlice';
import { selectCartItems, selectCartTotal } from '../redux/selectors';
import formatPrice from '../utils/formatPrice';

const CartItem = lazy(() => import('./CartItem'));

// Cart page: lists the items, shows the total and links to checkout
export default function Cart() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  if (!items.length) return <p>Your cart is empty. <Link to="/">Browse products</Link></p>;

  return (
    <>
      <h1>Your cart</h1>
      <ul className="list">
        {items.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onChange={(id, amount) => dispatch(changeQuantity({ id, amount }))}
            onRemove={(id) => dispatch(removeFromCart(id))}
          />
        ))}
      </ul>
      <h2>Total: {formatPrice(total)}</h2>
      <Link to="/checkout" className="button">Proceed to Checkout</Link>
    </>
  );
}
