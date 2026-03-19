import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const cartItemCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <nav className="bg-orange-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center bg-orange-600">
        <Link to="/" className="text-2xl font-bold tracking-tight text-white hover:text-blue-100 transition-colors">
          SuperMarket Online
        </Link>

        <div className="flex items-center space-x-6">
          <Link to="/products" className="font-semibold hover:text-orange-200 transition-colors">
            Products
          </Link>
          <Link to="/cart" className="flex items-center hover:text-orange-200 transition-colors relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Cart
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center space-x-4">
              <span className="font-medium text-blue-100">Hi, {user.name}</span>
              <button
                onClick={handleLogout}
                className="bg-orange-500 hover:bg-orange-700 text-white font-semibold py-1 px-4 rounded transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="space-x-4">
              <Link to="/login" className="hover:text-orange-200 transition-colors font-medium">
                Login
              </Link>
              <Link to="/register" className="bg-white text-orange-600 hover:bg-orange-100 font-semibold py-1 px-4 rounded transition-colors">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
