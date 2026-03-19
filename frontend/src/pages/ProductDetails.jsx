import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, Number(qty));
    navigate('/cart');
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );
  if (error) return <div className="text-red-500 font-bold mt-10">Error: {error}</div>;
  if (!product) return <div className="mt-10">Product not found.</div>;

  return (
    <div className="py-8">
      <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium mb-6 inline-block">
        &larr; Back to Products
      </Link>
      
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row border border-gray-100">
        <div className="md:w-1/2 p-8 flex justify-center items-center bg-gray-50">
          <img 
            src={product.image.startsWith('http') ? product.image : `http://localhost:5000${product.image}`}
            alt={product.name} 
            className="w-full max-w-md object-contain mix-blend-multiply"
            onError={(e) => { e.target.src = 'https://via.placeholder.com/600x600?text=Product+Image' }}
          />
        </div>
        
        <div className="md:w-1/2 p-8 md:p-12">
          <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold mb-2">
            {product.category}
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-4">{product.name}</h1>
          
          <div className="mb-6 pb-6 border-b border-gray-100">
            <span className="text-4xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
            <span className={`ml-4 text-sm font-semibold py-1 px-3 rounded-full ${product.countInStock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {product.countInStock > 0 ? `${product.countInStock} In Stock` : 'Out of Stock'}
            </span>
          </div>
          
          <div className="mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              {product.description}
            </p>
          </div>
          
          {product.countInStock > 0 && (
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-700 font-medium">Quantity</span>
                <select 
                  value={qty} 
                  onChange={(e) => setQty(e.target.value)}
                  className="form-select w-24 block rounded-md border-gray-300 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50 py-2 px-3 border"
                >
                  {[...Array(product.countInStock).keys()].map((x) => (
                    <option key={x + 1} value={x + 1}>
                      {x + 1}
                    </option>
                  ))}
                </select>
              </div>
              
              <button 
                onClick={handleAddToCart}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg shadow-md transition-colors duration-200 flex justify-center items-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Add to Cart
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
