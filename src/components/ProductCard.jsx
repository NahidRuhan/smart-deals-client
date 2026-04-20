import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  // Destructuring the required data from the product object
  const { _id, title, price_min, price_max, image } = product;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col h-full">
      
      {/* Product Image */}
      <div className="w-full aspect-4/3 bg-gray-200 rounded-xl overflow-hidden mb-5">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
          // Adding a generic fallback just in case the URL breaks
          onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image' }} 
        />
      </div>
      
      {/* Product Info */}
      <div className="grow flex flex-col justify-between">
        <div>
          {/* Title */}
          <h3 className="text-xl font-semibold text-slate-800 leading-tight mb-2 line-clamp-2">
            {title}
          </h3>
          
          {/* Price */}
          <p className="text-[#8b5cf6] font-medium text-lg mb-6">
            $ {price_min} - {price_max}
          </p>
        </div>
        
        {/* Action Button */}
        <Link 
          to={`/products/${_id}`}
          className="w-full block text-center py-2.5 border border-[#8b5cf6] text-[#8b5cf6] font-medium rounded-md hover:bg-purple-50 transition-colors"
        >
          View Details
        </Link>
      </div>

    </div>
  );
};

export default ProductCard;