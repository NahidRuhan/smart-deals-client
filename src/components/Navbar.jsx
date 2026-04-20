import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AuthContext } from '../provider/AuthContext';

const Navbar = () => {
  // Get user and logout function from AuthContext
  const { user, signOutUser } = useContext(AuthContext);

  // Function to apply active color to the current route
  const navLinkStyles = ({ isActive }) =>
    isActive
      ? "text-purple-600 font-medium"
      : "text-gray-800 hover:text-purple-600 font-medium transition-colors";

  return (
    <nav className="bg-white py-4 shadow-sm border-b border-gray-100">
        <div className='w-11/12 mx-auto flex items-center justify-between'>
        {/* Brand Logo */}
        <Link to="/" className="text-3xl font-bold tracking-tight">
            <span className="text-slate-900">Smart</span>
            <span className="text-purple-500">Deals</span>
        </Link>

        {/* Center Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
            <NavLink to="/" className={navLinkStyles}>
            Home
            </NavLink>
            <NavLink to="/all-products" className={navLinkStyles}>
            All Products
            </NavLink>
            <NavLink to="/my-products" className={navLinkStyles}>
            My Products
            </NavLink>
            <NavLink to="/my-bids" className={navLinkStyles}>
            My Bids
            </NavLink>
            <NavLink to="/create-product" className={navLinkStyles}>
            Create Product
            </NavLink>
        </div>

        {/* Right Side Authentication Actions */}
        <div className="flex items-center space-x-6">
            {user ? (
                <div className="flex items-center space-x-4">
                    <div className="flex flex-col items-center">
                        <img 
                            src={user?.photoURL || "https://ui-avatars.com/api/?name=User&background=random"} 
                            alt="User Profile" 
                            className="w-10 h-10 rounded-full border-2 border-purple-500 object-cover"
                        />
                        <span className="text-xs font-medium text-gray-800 mt-1 hidden sm:block text-center">
                            {user?.displayName || "User"}
                        </span>
                    </div>
                    <button 
                        onClick={signOutUser}
                        className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-5 rounded-md transition-colors shadow-sm text-sm"
                    >
                        Logout
                    </button>
                </div>
            ) : (
                <>
                    <Link 
                    to="/login" 
                    className="text-purple-500 font-semibold hover:text-purple-700 transition-colors"
                    >
                    Login
                    </Link>
                    <Link 
                    to="/register" 
                    className="bg-[#8b5cf6] hover:bg-purple-600 text-white font-medium py-2 px-6 rounded-md transition-colors shadow-sm"
                    >
                    Register
                    </Link>
                </>
            )}
        </div>
        </div>
    </nav>

  );
};

export default Navbar;