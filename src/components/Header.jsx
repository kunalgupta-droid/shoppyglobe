import { useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';
import { selectCartCount } from '../redux/selectors';

// Navigation menu with a live cart item count
export default function Header() {
  const count = useSelector(selectCartCount);
  return (
    <header className="header">
      <Link to="/" className="logo">ShoppyGlobe</Link>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/checkout">Checkout</NavLink>
        <NavLink to="/cart" aria-label={`Cart, ${count} items`}>🛒 {count}</NavLink>
      </nav>
    </header>
  );
}
