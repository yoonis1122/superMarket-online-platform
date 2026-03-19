import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Cart = () => {
  const { cartItems, addToCart, removeFromCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const checkoutHandler = () => {
    if (!user) {
      navigate('/login?redirect=checkout');
    } else {
      navigate('/checkout');
    }
  };

  const getSubtotal = () => {
    return cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2);
  };

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col flex-1 justify-center items-center py-20 px-4 mt-10 bg-white rounded-2xl shadow-sm">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-gray-300 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md text-center">Looks like you haven't added any products to your cart yet. Browse our products to find something you like!</p>
        <Link to="/" className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="py-8">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8 border-b pb-4">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-2/3">
          <div className="bg-white shadow-md rounded-xl overflow-hidden">
            <ul className="divide-y divide-gray-200">
              {cartItems.map((item) => (
                <li key={item.product} className="p-6 flex flex-col sm:flex-row items-center hover:bg-gray-50 transition-colors">
                  <div className="flex-shrink-0 w-24 h-24 bg-white rounded-md flex items-center justify-center p-2 border mr-6 mb-4 sm:mb-0">
                    <img 
                      src={item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`} 
                      alt={item.name} 
                      className="w-full h-full object-contain"
                      onError={(e) => { e.target.src = 'https://via.placeholder.com/150x150?text=Image' }}
                    />
                  </div>
                  
                  <div className="flex-1 w-full flex flex-col sm:flex-row justify-between items-center sm:items-start">
                    <div className="mb-4 sm:mb-0 text-center sm:text-left flex-1 pl-2 pr-4 text-ellipses">
                      <Link to={`/product/${item.product}`} className="text-lg font-semibold text-orange-600 hover:text-orange-800 line-clamp-2">
                        {item.name}
                      </Link>
                      <p className="mt-1 text-xl font-bold text-gray-900">${item.price.toFixed(2)}</p>
                    </div>
                    
                    <div className="flex items-center space-x-6">
                      <select
                        value={item.qty}
                        onChange={(e) => addToCart(item, Number(e.target.value))}
                        className="form-select block w-20 rounded-md border-gray-300 shadow-sm focus:border-orange-300 focus:ring focus:ring-orange-200 focus:ring-opacity-50 border py-2 px-3"
                      >
                        {[...Array(item.countInStock).keys()].map((x) => (
                          <option key={x + 1} value={x + 1}>
                            {x + 1}
                          </option>
                        ))}
                      </select>
                      
                      <button 
                        type="button" 
                        onClick={() => removeFromCart(item.product)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full transition-colors"
                        title="Remove item"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:w-1/3">
          <div className="bg-white shadow-md rounded-xl p-6 border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)} items)</span>
                <span className="font-semibold text-gray-900">${getSubtotal()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Taxes & Shipping</span>
                <span className="text-sm italic">Calculated at checkout</span>
              </div>
            </div>
            
            <div className="border-t pt-4 mb-6">
              <div className="flex justify-between text-lg font-bold text-gray-900">
                <span>Estimated Total</span>
                <span>${getSubtotal()}</span>
              </div>
            </div>

            <button
              onClick={checkoutHandler}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-4 rounded-lg shadow-md transition-colors block text-center"
            >
              Proceed to Checkout
            </button>
            
            <div className="mt-4 text-center">
              <Link to="/" className="text-orange-600 hover:text-orange-800 text-sm font-medium">
                or Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
