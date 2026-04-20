import React, { use } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from './ProductCard'

const LatestProducts = ({productPromise}) => {
    const products = use(productPromise)
  return (
    <div className="mt-16 mb-20">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800">
          Latest <span className="text-[#8b5cf6]">Products</span>
        </h2>
        <p className="text-gray-500 mt-2 font-medium">Discover the newest deals added by our community</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <Link 
          to="/all-products"
          className="inline-block bg-[#8b5cf6] hover:bg-purple-600 text-white font-medium py-3 px-8 rounded transition-colors shadow-sm"
        >
          Show All Products
        </Link>
      </div>
    </div>
  )
}

export default LatestProducts
