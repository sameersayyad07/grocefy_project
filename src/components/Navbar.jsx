import React from "react"; 
import { Link } from "react-router-dom";
import { FaShoppingCart, FaHome, FaUser, FaUserPlus, FaShoppingBasket } from "react-icons/fa"; 
const Navbar = ({ cartCount }) => {
  return (
    <nav className="bg-gray-100 text-black shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        
        <Link to="/" className="text-2xl font-bold flex items-center gap-2 hover:text-gray-700">
          <FaShoppingBasket className="text-orange-500 text-2xl" />
          <span>
            Gr<span className="text-orange-500">O</span>cify
          </span>
        </Link> 

        <div className="flex gap-6 text-lg font-medium">
          
          <Link to="/" className="flex items-center gap-2 hover:text-gray-700">
            <FaHome /> Home
          </Link>

          <Link to="/login" className="flex items-center gap-2 hover:text-gray-700">
            <FaUser /> Login
          </Link>

          <Link to="/register" className="flex items-center gap-2 hover:text-gray-700">
            <FaUserPlus /> Register
          </Link>

          <Link to="/cart" className="flex items-center gap-2 hover:text-gray-700 relative">
            <FaShoppingCart /> Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;