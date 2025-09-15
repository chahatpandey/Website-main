import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { FaShoppingCart, FaUserCircle } from "react-icons/fa";

const Navbar = ({ cartCount }) => {
  const [name, setName] = useState(localStorage.getItem("userName") || "Guest");
  const [email, setEmail] = useState(localStorage.getItem("userEmail") || "");
  const [isSignedUp, setIsSignedUp] = useState(!!localStorage.getItem("userName"));
  const [showCartNotification, setShowCartNotification] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  useEffect(() => {
    fetch("http://localhost:8066/details")
      .then((response) => response.json())
      .then((data) => {
        if (data.name && data.email) {
          setName(data.name);
          setEmail(data.email);
          setIsSignedUp(true);
          localStorage.setItem("userName", data.name);
          localStorage.setItem("userEmail", data.email);
        }
      })
      .catch((error) => console.error("Error fetching user details:", error));
  }, []);

  useEffect(() => {
    if (cartCount > 0) {
      setShowCartNotification(true);
      setTimeout(() => setShowCartNotification(false), 3000);
    }
  }, [cartCount]);

  const handleSignOut = () => {

    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    setName("Guest");
    setEmail("");
    setIsSignedUp(false);
    setShowProfileDropdown(false);
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="text-2xl font-bold text-blue-500">
            <Link to="/">OXYIOT</Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/about" className="text-gray-700 hover:text-blue-500">About</Link>
            <Link to="/products" className="text-gray-700 hover:text-blue-500">Products</Link>
            <Link to="/airquality" className="text-gray-700 hover:text-blue-500">Air Modifiers</Link>
            <Link to="/blogs" className="text-gray-700 hover:text-blue-500">Blog</Link>
            <Link to="/calculator" className="text-gray-700 hover:text-blue-500">Calculator</Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-500">Contact</Link>

            {/* Cart with Notification */}
            <Link to="/cart" className="relative text-gray-700 hover:text-blue-500">
              <FaShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full px-2 py-1">
                  {cartCount}
                </span>
              )}
              {showCartNotification && (
                <div className="absolute top-8 right-0 bg-green-500 text-white px-3 py-1 text-sm rounded shadow-md">
                  Item added!
                </div>
              )}
            </Link>

            {/* Profile Button with Persistent Hover */}
            {isSignedUp ? (
              <div 
                className="relative"
                onMouseEnter={() => setShowProfileDropdown(true)}
                onMouseLeave={() => setShowProfileDropdown(true)}
              >
                <button className="flex items-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                  <FaUserCircle size={20} className="mr-2" />
                  {name}
                </button>

                {/* Profile Dropdown (Stays Open on Hover) */}
                {showProfileDropdown && (
                  <div 
  className="absolute right-0 mt-2 w-72 bg-white shadow-lg rounded-md p-4"
  onMouseEnter={() => setShowProfileDropdown(true)}
  onMouseLeave={() => setShowProfileDropdown(false)}
>
  <p className="text-gray-800 font-semibold">👤 {name}</p>
  <p className="text-gray-600 text-sm break-words">📧 {email}</p> {/* Word wrapping */}
  <button
    onClick={handleSignOut}
    className="mt-3 w-full bg-red-500 text-white py-1 rounded hover:bg-red-600"
  >
    Sign Out
  </button>
</div>
                )}
              </div>
            ) : (
              <Link to="/signup">
                <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                  Sign Up
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
