import { Link } from 'react-router-dom';

const Cancel = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-10 text-center border border-gray-100">
        <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-red-100 mb-6">
          <svg className="h-12 w-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Payment Cancelled</h2>
        <p className="text-lg text-gray-600 mb-8">
          You have cancelled the checkout process. Your cart items are still saved.
        </p>
        
        <div className="space-y-4">
          <Link 
            to="/cart" 
            className="w-full inline-flex justify-center items-center px-6 py-4 border border-transparent text-lg font-medium rounded-lg shadow-lg text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors"
          >
            Return to Cart
          </Link>
          
          <Link 
            to="/" 
            className="w-full inline-flex justify-center items-center px-6 py-4 border border-gray-300 text-lg font-medium rounded-lg text-gray-700 bg-[bisque] hover:bg-orange-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cancel;
