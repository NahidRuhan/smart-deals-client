import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../provider/AuthContext';

const CreateProduct = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = new FormData(e.target);
    
    const newProduct = {
      title: form.get('title'),
      price_min: Number(form.get('price_min')),
      price_max: Number(form.get('price_max')),
      email: user?.email || '',
      category: form.get('category'),
      created_at: new Date().toISOString(),
      image: form.get('image'),
      status: 'pending', // Default status when created
      location: form.get('location'),
      seller_image: user?.photoURL || `https://ui-avatars.com/api/?name=${user?.displayName || 'User'}`,
      seller_name: user?.displayName || 'Anonymous',
      condition: form.get('condition'),
      usage: form.get('usage'),
      description: form.get('description'),
      seller_contact: form.get('seller_contact')
    };

    fetch('http://localhost:3000/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct)
    })
    .then(res => res.json())
    .then(data => {
      setIsSubmitting(false);
      if (data.insertedId) {
        alert('Product listed successfully!');
        navigate('/all-products');
      }
    })
    .catch(err => {
      console.error(err);
      setIsSubmitting(false);
      alert('Failed to list product');
    });
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 mb-20 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800">Post a <span className="text-[#8b5cf6]">Product</span></h2>
        <p className="text-gray-500 mt-2 font-medium">Fill in the details to list your item for bidding</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Title</label>
            <input type="text" name="title" required placeholder="e.g., iPhone 13 Pro Max" className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] outline-none transition-all" />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
            <input type="url" name="image" required placeholder="https://example.com/image.jpg" className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] outline-none transition-all" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select name="category" required className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] outline-none transition-all bg-white">
              <option value="" disabled selected>Select a category</option>
              <option value="Electronics">Electronics</option>
              <option value="Fashion">Fashion</option>
              <option value="Home & Living">Home & Living</option>
              <option value="Vehicles">Vehicles</option>
              <option value="Properties">Properties</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Condition</label>
            <select name="condition" required className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] outline-none transition-all bg-white">
              <option value="" disabled selected>Select condition</option>
              <option value="fresh">Fresh / New</option>
              <option value="used">Used</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Price ($)</label>
            <input type="number" name="price_min" required placeholder="e.g., 500" min="0" className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] outline-none transition-all" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Maximum Asking Price ($)</label>
            <input type="number" name="price_max" required placeholder="e.g., 800" min="0" className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] outline-none transition-all" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input type="text" name="location" required placeholder="e.g., Dhaka, Bangladesh" className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] outline-none transition-all" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Usage Time</label>
            <input type="text" name="usage" required placeholder="e.g., 6 months, Brand New" className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] outline-none transition-all" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Contact Information</label>
          <input type="text" name="seller_contact" required placeholder="Phone number or preferred contact method" className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] outline-none transition-all" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Description</label>
          <textarea name="description" required rows="5" placeholder="Provide detailed information about the product..." className="w-full px-4 py-2.5 rounded-md border border-gray-200 focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] outline-none transition-all resize-y"></textarea>
        </div>

        <div className="pt-4">
          <button 
            type="submit" 
            disabled={isSubmitting}
            className={`w-full bg-[#8b5cf6] text-white font-bold py-3.5 rounded-lg transition-colors shadow-sm text-lg ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-purple-600'}`}
          >
            {isSubmitting ? 'Listing Product...' : 'List Product For Bidding'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateProduct;