import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Navbar() {
  const location = useLocation();
  const { cartItems } = useCart();

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          ElectroStore
        </Link>
        
        <ul className="nav-links">
          <li>
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
            >
              <span>🏠</span>
              <span>Home</span>
            </Link>
          </li>
          
          <li>
            <Link 
              to="/shop" 
              className={`nav-link ${isActive('/shop') ? 'active' : ''}`}
            >
              <span>🛍️</span>
              <span>Shop</span>
            </Link>
          </li>
          
          <li>
            <Link 
              to="/cart" 
              className={`nav-link ${isActive('/cart') ? 'active' : ''}`}
            >
              <span>🛒</span>
              <span>Cart</span>
              {cartItemCount > 0 && (
                <span className="cart-badge">{cartItemCount}</span>
              )}
            </Link>
          </li>
          
          <li>
            <Link 
              to="/history" 
              className={`nav-link ${isActive('/history') ? 'active' : ''}`}
            >
              <span>📋</span>
              <span>History</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;