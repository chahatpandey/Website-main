import React, { useState, useEffect } from "react";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";

const Cart = ({ cartCount, setCartCount }) => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const updateCart = (updatedCart) => {
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCart(updatedCart);
    setCartCount(updatedCart.reduce((acc, item) => acc + item.quantity, 0));
  };

  const increaseQuantity = (productId) => {
    const updatedCart = cart.map((item) =>
      item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
    );
    updateCart(updatedCart);
  };

  const decreaseQuantity = (productId) => {
    const updatedCart = cart
      .map((item) =>
        item.id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);
    updateCart(updatedCart);
  };

  const removeItem = (productId) => {
    const updatedCart = cart.filter((item) => item.id !== productId);
    updateCart(updatedCart);
  };

  const clearCart = () => {
    localStorage.removeItem("cart");
    setCart([]);
    setCartCount(0);
  };
  const handleCheckout = async () => {
    try {
      const response = await fetch("http://localhost:8066/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: cart.reduce((acc, item) => acc + item.quantity * item.price, 0) * 100, // Convert to paise
        }),
      });
  
      const data = await response.json();
      if (!data.order) {
        alert("Order creation failed!");
        return;
      }
  
      const options = {
        key: "your_razorpay_key_id", // Replace with your Razorpay Key ID
        amount: data.order.amount,
        currency: "INR",
        name: "Your Store Name",
        description: "Payment for your order",
        order_id: data.order.id,
        handler: function (response) {
          alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
          localStorage.removeItem("cart"); // Clear cart on successful payment
          setCart([]);
          setCartCount(0);
        },
        prefill: {
          name: "Customer Name",
          email: "customer@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#3399cc",
        },
      };
  
      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error("Payment Error:", error);
      alert("Payment failed. Try again.");
    }
  };
  

  return (
    <div className="container mx-auto p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Shopping Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-600 text-lg">Your cart is empty.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="md:col-span-2 space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center bg-white p-4 shadow-lg rounded-lg">
                <img
                  src={item.image || "https://via.placeholder.com/100"}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg border"
                />
                <div className="ml-4 flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                  <p className="text-gray-500">Price: ${item.price}</p>
                  <div className="flex items-center mt-2">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="bg-gray-200 p-2 rounded-l hover:bg-gray-300"
                    >
                      <FaMinus />
                    </button>
                    <span className="px-4 py-2 border">{item.quantity}</span>
                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="bg-gray-200 p-2 rounded-r hover:bg-gray-300"
                    >
                      <FaPlus />
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="bg-red-500 text-white p-3 rounded hover:bg-red-600 ml-4"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="bg-white p-6 shadow-lg rounded-lg h-fit">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>
            <p className="text-gray-600">Total Items: {cart.reduce((acc, item) => acc + item.quantity, 0)}</p>
            <p className="text-gray-600 font-semibold mt-2">
              Total Price: ${cart.reduce((acc, item) => acc + item.quantity * item.price, 0).toFixed(2)}
            </p>
            <button onClick={handleCheckout} className="w-full mt-4 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
              Proceed to Checkout
            </button>
            <button
              onClick={clearCart}
              className="w-full mt-2 bg-gray-500 text-white py-2 rounded hover:bg-gray-600 transition"
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
