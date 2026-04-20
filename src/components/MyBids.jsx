import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../provider/AuthContext';
import Loading from './Loading';

const MyBids = () => {
  const { user } = useContext(AuthContext);
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:3000/bids?buyer_email=${user.email}`)
        .then((res) => res.json())
        .then((data) => {
          setBids(data);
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
    const proceed = window.confirm("Are you sure you want to delete this bid?");
    if (proceed) {
      fetch(`http://localhost:3000/bids/${id}`, {
        method: 'DELETE'
      })
      .then(res => res.json())
      .then(data => {
        if (data.deletedCount > 0) {
          alert('Bid deleted successfully!');
          const remaining = bids.filter(bid => bid._id !== id);
          setBids(remaining);
        }
      })
      .catch(err => console.error("Failed to delete bid", err));
    }
  };

  return (
    <div className="mt-10 mb-20">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800">My Bids</h2>
      </div>
      
      {bids.length === 0 ? (
        <div className="text-center bg-white p-10 rounded-2xl border border-gray-100 shadow-sm">
            <p className="text-gray-500 font-medium">You haven't placed any bids yet.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600">Product ID</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600">My Bid</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600">Contact Provided</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {bids.map((bid) => (
                  <tr key={bid._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-800 font-medium">{bid.product}</td>
                    <td className="px-6 py-4 text-sm font-bold text-[#8b5cf6]">${bid.bid_price}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{bid.buyer_contact}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${
                        bid.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {bid.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleDelete(bid._id)}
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

export default MyBids;