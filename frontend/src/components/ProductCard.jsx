import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white/90 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100 flex flex-col h-full">
      <Link to={`/product/${product._id}`}>
        <div className="h-56 w-full overflow-hidden bg-white flex items-center justify-center p-4">
          <img
            src={product.image.startsWith('http') ? product.image : `http://localhost:5000${product.image}`}
            alt={product.name}
            className="h-full object-contain group-hover:scale-105 transition-transform duration-300"
            onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=Product+Image' }}
          />
        </div>
        <div className="p-5">
          <div className="text-xs uppercase tracking-wide text-orange-500 font-semibold mb-1">
            {product.category}
          </div>
          <h3 className="text-lg font-semibold text-gray-800 truncate mb-2">
            {product.name}
          </h3>
          <p className="text-gray-500 text-sm line-clamp-2 mb-4 h-10">
            {product.description}
          </p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
            {product.countInStock > 0 ? (
              <span className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold py-1.5 px-4 rounded-lg transition-colors shadow-sm">
                Shop Now
              </span>
            ) : (
              <span className="text-sm font-medium text-red-500">Out of Stock</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
