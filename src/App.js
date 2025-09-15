import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { useState } from 'react';
import About from "./components/About/About";
import Features from "./components/Features/Features";
import Footer from "./components/Footer/Footer";
import Homepage from "./components/Home/Home";
import Product from "./components/Product/Product";
import Navbar from "./components/Navbar/Navbar";
import Services from "./components/Services/Services";
import Blogs from "./components/Blogs/Blogs";
import Calculator from './components/Calculator/Calculator';
import AirQualityMonitor from './components/AirModifiers/AirQualityMonitor';
import Signup from './components/Auth/Signup';
import Cart from './components/Cart/Cart';
import { CartProvider } from "./context/CartContext";

function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <>
      <CartProvider>
        <Router>
          <Navbar cartCount={cartCount} />
          <div className="container">
            <Routes>
              <Route path="/" element={
                <>
                  <Homepage />
                  <Features />
                  <About />
                  <Services />
                </>
              } />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<Product cartCount={cartCount} setCartCount={setCartCount} />} />
              <Route path="/calculator" element={<Calculator />} />
              <Route path="/airquality" element={<AirQualityMonitor />} />
              <Route path="/cart" element={<Cart cartCount={cartCount} setCartCount={setCartCount} />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/blogs" element={<Blogs />} />
            </Routes>
          </div>
          <Footer />
        </Router>
      </CartProvider>
    </>
  );
}

export default App;
