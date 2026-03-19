import { useEffect, useContext, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Success = () => {
  const { clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const [status, setStatus] = useState('processing'); // 'processing', 'success', 'error'
  
  useEffect(() => {
    const markOrderPaid = async () => {
      const orderId = new URLSearchParams(location.search).get('order_id');
      if (orderId && user) {
        try {
          const config = {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${user.token}`,
            },
          };
          
          await axios.put(`/api/orders/${orderId}/pay`, {
            id: `TEST_STUB_${Date.now()}`,
            status: 'COMPLETED',
            update_time: new Date().toISOString(),
            email_address: user.email
          }, config);
          
          clearCart();
          setStatus('success');
        } catch (error) {
          console.error(error);
          setStatus('error');
        }
      } else if(orderId && !user) {
         // User might have logged out or token expired
         setStatus('error');
      } else {
         setStatus('success');
      }
    };
    
    markOrderPaid();
    // eslint-disable-next-line
  }, [location, user]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden text-center p-10 border border-gray-100">
        
        {status === 'processing' && (
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-orange-500 mb-6"></div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Processing Payment...</h2>
            <p className="text-gray-500">Please wait while we confirm your order.</p>
          </div>
        )}
        
        {status === 'success' && (
          <div className="flex flex-col items-center">
            <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-green-100 mb-6">
              <svg className="h-12 w-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Payment Successful!</h2>
            <p className="text-lg text-gray-600 mb-8">
              Thank you for your purchase. Your order has been placed and is being processed.
            </p>
            
            <Link 
              to="/" 
              className="w-full inline-flex justify-center items-center px-6 py-4 border border-transparent text-lg font-medium rounded-lg shadow-sm text-white bg-green-600 hover:bg-green-700 transition"
            >
              Continue Shopping
            </Link>
          </div>
        )}

        {status === 'error' && (
          <div className="flex flex-col items-center">
            <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-red-100 mb-6">
              <svg className="h-12 w-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Verification Error</h2>
            <p className="text-lg text-gray-600 mb-8">
              We couldn't verify your payment structure right now, but your order was recorded. 
            </p>
            
            <Link 
              to="/" 
              className="w-full inline-flex justify-center items-center px-6 py-4 border border-transparent text-lg font-medium rounded-lg shadow-sm text-white bg-orange-600 hover:bg-orange-700 transition"
            >
              Back to Home
            </Link>
          </div>
        )}

      </div>
    </div>
  );
};

export default Success;
