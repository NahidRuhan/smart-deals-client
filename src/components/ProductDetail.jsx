import React, { useState, useContext, useEffect } from 'react';
import { useLoaderData, Link } from 'react-router-dom';
import { AuthContext } from '../provider/AuthContext';

const ProductDetail = () => {
  const product = useLoaderData();
  const { user } = useContext(AuthContext);
  // State for the modal and form fields
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bidPrice, setBidPrice] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [existingBid, setExistingBid] = useState(null);
  const [productBids, setProductBids] = useState([]);

  // Destructure for easier access
  const {
    _id,
    title,
    price_min,
    price_max,
    email,
    category,
    created_at,
    image,
    status,
    location,
    seller_image,
    seller_name,
    condition,
    usage,
    description,
    seller_contact
  } = product;

  // Format the date to MM/DD/YYYY
  const formattedDate = new Date(created_at).toLocaleDateString('en-US', {
    month: '2-digit',
    day: '2-digit',
    year: 'numeric'
  });

  // Check if the user has already bid on this product
  useEffect(() => {
    if (user?.email && _id) {
      fetch(`http://localhost:3000/bids?buyer_email=${user.email}&product=${_id}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.length > 0) {
            setExistingBid(data[0]);
            setBidPrice(data[0].bid_price);
            setContactInfo(data[0].buyer_contact);
          }
        })
        .catch(err => console.error("Failed to fetch existing bid", err));
    }
  }, [user, _id]);

  // Fetch all bids placed on this specific product
  useEffect(() => {
    if (_id) {
      fetch(`http://localhost:3000/products/bids/${_id}`)
        .then(res => res.json())
        .then(data => setProductBids(data))
        .catch(err => console.error("Failed to fetch product bids", err));
    }
  }, [_id]);

  const handleBidSubmit = (e) => {
    e.preventDefault();
    
    if (existingBid) {
      // Update existing bid
      fetch(`http://localhost:3000/bids/${existingBid._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bid_price: Number(bidPrice),
          buyer_contact: contactInfo
        })
      })
      .then(res => res.json())
      .then(data => {
        if (data.modifiedCount > 0 || data.matchedCount > 0) {
          alert('Bid updated successfully!');
          setIsModalOpen(false);
          setExistingBid({ ...existingBid, bid_price: Number(bidPrice), buyer_contact: contactInfo });
          // Update the specific bid in the productBids array
          setProductBids(prev => 
            prev.map(bid => 
              bid._id === existingBid._id 
                ? { ...bid, bid_price: Number(bidPrice), buyer_contact: contactInfo } 
                : bid
            )
          );
        }
      })
      .catch(err => console.error("Failed to update bid", err));
    } else {
      // Create new bid
      const bidData = {
        product: _id,
        buyer_image: user?.photoURL || "https://ui-avatars.com/api/?name=User",
        buyer_name: user?.displayName || "Anonymous",
        buyer_contact: contactInfo,
        buyer_email: user?.email || "",
        bid_price: Number(bidPrice),
        status: "pending"
      };

      fetch('http://localhost:3000/bids', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bidData)
      })
      .then(res => res.json())
      .then(data => {
        if(data.insertedId) {
          alert('Bid placed successfully!');
          setIsModalOpen(false);
          setExistingBid({ ...bidData, _id: data.insertedId });
          // Add the newly created bid to the productBids array
          setProductBids(prev => [...prev, { ...bidData, _id: data.insertedId }]);
        }
      })
      .catch(err => console.error("Failed to place bid", err));
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-12 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Image & Description */}
        <div className="lg:col-span-5 space-y-8">
          {/* Product Image */}
          <div className="w-full aspect-square bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-contain"
              onError={(e) => { e.target.src = 'https://via.placeholder.com/600x800?text=No+Image' }}
            />
          </div>

          {/* Product Description Card */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Product Description</h3>
            
            {/* Meta Info (Condition & Usage) */}
            <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-6">
              <div className="text-sm">
                <span className="text-[#8b5cf6] font-medium">Condition : </span>
                <span className="text-slate-900 font-semibold capitalize">{condition}</span>
              </div>
              <div className="text-sm">
                <span className="text-[#8b5cf6] font-medium">Usage Time : </span>
                <span className="text-slate-900 font-semibold capitalize">{usage}</span>
              </div>
            </div>

            {/* Description Text */}
            <p className="text-gray-500 text-sm leading-relaxed whitespace-pre-wrap">
              {description}
            </p>
          </div>

          {/* Buyer Bids List */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Buyer Bids ({productBids.length})</h3>
            {productBids.length > 0 ? (
              <div className="space-y-4">
                {productBids.map(bid => (
                  <div key={bid._id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl">
                    <div className="flex items-center gap-3">
                      <img 
                        src={bid.buyer_image} 
                        alt={bid.buyer_name} 
                        className="w-10 h-10 rounded-full object-cover border border-gray-200"
                        onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=User' }}
                      />
                      <div>
                        <p className="font-semibold text-slate-900 text-sm">{bid.buyer_name}</p>
                        <p className="text-xs text-gray-500">{bid.buyer_email}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[#8b5cf6]">${bid.bid_price}</p>
                      <p className={`text-xs font-medium capitalize ${bid.status === 'pending' ? 'text-yellow-500' : 'text-green-500'}`}>
                        {bid.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No bids have been placed on this product yet. Be the first!</p>
            )}
          </div>
        </div>

        {/* Right Column: Details, Seller Info & Action */}
        <div className="lg:col-span-7 flex flex-col pt-2">
          
          {/* Back Button */}
          <Link to="/all-products" className="flex items-center text-gray-700 hover:text-black mb-6 font-medium transition-colors w-fit">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
            </svg>
            Back To Products
          </Link>

          {/* Title & Category */}
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight">{title}</h1>
          <div className="mb-8">
            <span className="inline-block bg-purple-100 text-[#8b5cf6] px-4 py-1.5 rounded-full text-sm font-medium">
              {category}
            </span>
          </div>

          {/* Price Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
            <div className="text-3xl font-bold text-green-500 mb-1">
              ${price_min} - {price_max}
            </div>
            <div className="text-gray-500 text-sm">Price starts from</div>
          </div>

          {/* Product Details Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Product Details</h3>
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-semibold text-slate-900">Product ID: </span>
                <span className="text-gray-600">{_id}</span>
              </p>
              <p>
                <span className="font-semibold text-slate-900">Posted: </span>
                <span className="text-gray-600">{formattedDate}</span>
              </p>
            </div>
          </div>

          {/* Seller Information Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
            <h3 className="text-lg font-bold text-slate-900 mb-5">Seller Information</h3>
            
            {/* Seller Profile Row */}
            <div className="flex items-center gap-4 mb-5">
              <img 
                src={seller_image} 
                alt={seller_name} 
                className="w-14 h-14 rounded-full object-cover bg-gray-200"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=User' }}
              />
              <div>
                <h4 className="font-bold text-slate-900">{seller_name}</h4>
                <p className="text-gray-500 text-sm">{email}</p>
              </div>
            </div>

            {/* Seller Details */}
            <div className="space-y-3 text-sm">
              <p>
                <span className="font-semibold text-slate-900">Location: </span>
                <span className="text-gray-600">{location}</span>
              </p>
              <p>
                <span className="font-semibold text-slate-900">Contact: </span>
                <span className="text-gray-600">{seller_contact}</span>
              </p>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-900">Status: </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  status.toLowerCase() === 'pending' ? 'bg-yellow-400 text-yellow-900' : 'bg-green-400 text-green-900'
                }`}>
                  {status === 'pending' ? 'On Sale' : status.toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          {/* Buy Button */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full bg-[#8b5cf6] hover:bg-purple-600 text-white font-semibold py-4 rounded-xl transition-colors shadow-sm text-lg mt-auto"
          >
            {existingBid ? 'Update Bid' : 'Bid'}
          </button>

        </div>
      </div>

      {/* Bid Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-slate-900">{existingBid ? 'Update Your Bid' : 'Place Your Bid'}</h2>
            
            <form onSubmit={handleBidSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Buyer Name</label>
                <input 
                  type="text" 
                  value={user?.displayName || ''} 
                  readOnly 
                  className="w-full px-4 py-2 border rounded-md bg-gray-100 text-gray-600 outline-none cursor-not-allowed" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Buyer Email</label>
                <input 
                  type="email" 
                  value={user?.email || ''} 
                  readOnly 
                  className="w-full px-4 py-2 border rounded-md bg-gray-100 text-gray-600 outline-none cursor-not-allowed" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Place your price ($)</label>
                <input 
                  type="number" 
                  required 
                  value={bidPrice} 
                  onChange={(e) => setBidPrice(e.target.value)} 
                  className="w-full px-4 py-2 border focus:ring-[#8b5cf6] focus:border-[#8b5cf6] rounded-md outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Info</label>
                <input 
                  type="text" 
                  required 
                  value={contactInfo} 
                  onChange={(e) => setContactInfo(e.target.value)} 
                  placeholder="Phone number or preferred contact"
                  className="w-full px-4 py-2 border focus:ring-[#8b5cf6] focus:border-[#8b5cf6] rounded-md outline-none" 
                />
              </div>
              
              <div className="flex gap-4 mt-8">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)} 
                  className="flex-1 bg-gray-100 text-gray-800 py-2.5 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-[#8b5cf6] text-white py-2.5 rounded-lg font-semibold hover:bg-purple-600 transition-colors shadow-sm"
                >
                  {existingBid ? 'Update Bid' : 'Submit Bid'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProductDetail;