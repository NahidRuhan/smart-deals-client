import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../provider/AuthContext';
import Loading from './Loading';
import { Link } from 'react-router-dom';

const MyProducts = () => {
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:3000/products?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => {
          setProducts(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [user]);

  if (loading) return <Loading />;

  const handleDelete = (id) => {
    const proceed = window.confirm("Are you sure you want to delete this product?");
    if (proceed) {
      fetch(`http://localhost:3000/products/${id}`, {
        method: 'DELETE'
      })
      .then(res => res.json())
      .then(data => {
        if (data.deletedCount > 0) {
          alert('Product deleted successfully!');
          const remaining = products.filter(product => product._id !== id);
          setProducts(remaining);
        }
      })
      .catch(err => console.error("Failed to delete product", err));
    }
  };

  return (
    <div className="max-w-7xl mx-auto mt-10 mb-20 px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800">My Products</h2>
      </div>

      {products.length === 0 ? (
        <div className="text-center bg-white p-10 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-gray-500 font-medium">You haven't posted any products yet.</p>
            <Link to="/create-product" className="inline-block mt-4 text-[#8b5cf6] font-semibold hover:underline">Post your first product</Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600">Product</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600">Price Range</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600">Category</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt={product.title} className="w-12 h-12 rounded-lg object-cover border border-gray-200" onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=No+Image' }} />
                        <div>
                            <Link to={`/products/${product._id}`} className="font-semibold text-slate-900 text-sm hover:text-[#8b5cf6] transition-colors">{product.title}</Link>
                            <p className="text-xs text-gray-500 capitalize">{product.condition}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-[#8b5cf6]">${product.price_min} - ${product.price_max}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{product.category}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${product.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                        {product.status === 'pending' ? 'On Sale' : product.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleDelete(product._id)}
                        className="text-red-500 hover:text-red-700 font-medium text-sm transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyProducts;