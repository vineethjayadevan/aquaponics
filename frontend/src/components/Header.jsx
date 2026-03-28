import { Link } from 'react-router-dom';
import { ShoppingCart, User, Leaf } from 'lucide-react';

const Header = () => {
  return (
    <header>
      <div className="container nav-container">
        <Link to="/" className="logo">
          <Leaf className="mr-2" color="#2ECC71" />
          AquaShop
        </Link>
        
        <nav>
          <ul className="nav-links">
            <li>
              <Link to="/cart" className="nav-link">
                <ShoppingCart size={20} /> Cart
              </Link>
            </li>
            <li>
              <Link to="/login" className="nav-link">
                <User size={20} /> Sign In
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
