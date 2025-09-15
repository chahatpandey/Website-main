import React, { useState, useEffect } from "react";

const Product = ({ cartCount, setCartCount }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [notification, setNotification] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const product = {
    id: 1,
    name: "OXYIOT DEVICE",
    description: "A smart device that continuously measures the air quality you breathe, ensuring a healthier environment.",
    price: 29.99,
    availability: "In Stock",
    image: "https://via.placeholder.com/300", // Reduced image size
  };

  useEffect(() => {
    const existingCart = localStorage.getItem("cart");
    if (existingCart) {
      const parsedCart = JSON.parse(existingCart);
      setIsAdded(parsedCart.some((item) => item.id === product.id));
    }
  }, []);

  const addToCart = () => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      let updatedCart;
      if (existingItem) {
        updatedCart = prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        updatedCart = [...prevCart, { ...product, quantity: 1 }];
      }
      localStorage.setItem("cart", JSON.stringify(updatedCart));

      setCartCount(cartCount + 1);
      setNotification(true);
      setIsAdded(true);

      setTimeout(() => setNotification(false), 3000);
      return updatedCart;
    });
  };

  return (
    <div className="bg-gray-50 py-8 flex justify-center items-center min-h-[60vh]">
      <div className="max-w-4xl bg-white shadow-lg rounded-lg overflow-hidden p-6 flex flex-col md:flex-row">
        
        {/* Product Image */}
        <div className="md:w-1/3 flex justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="rounded-lg shadow-md w-64 h-64 object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="md:w-2/3 md:pl-6 mt-4 md:mt-0">
          <h2 className="text-3xl font-bold text-blue-600">{product.name}</h2>
          <p className="text-md text-gray-700 mt-3">{product.description}</p>

          <div className="flex flex-col sm:flex-row sm:items-center mt-4 space-y-3 sm:space-y-0 sm:space-x-4">
            <div className="flex items-center">
              <span className="font-semibold text-gray-800 text-lg">Price: </span>
              <span className="ml-2 text-xl text-blue-500 font-bold">${product.price}</span>
            </div>
            <div className="flex items-center">
              <span className="font-semibold text-gray-800 text-lg">Availability: </span>
              <span className="ml-2 text-green-600 font-bold">{product.availability}</span>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={addToCart}
            disabled={isAdded}
            className={`w-full md:w-auto mt-5 py-2 px-5 rounded-lg shadow-md font-bold text-md transition duration-300
              ${isAdded ? "bg-gray-400 cursor-not-allowed" : "bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:scale-105 hover:shadow-lg"}
            `}
          >
            {isAdded ? "Added to Cart ✅" : "Add to Cart"}
          </button>
        </div>
      </div>

      {/* Notification Popup */}
      {notification && (
        <div className="fixed bottom-5 right-5 bg-green-500 text-white py-2 px-4 rounded-md shadow-lg">
          ✅ Item added to cart!
        </div>
      )}
    </div>
  );
};

export default Product;
