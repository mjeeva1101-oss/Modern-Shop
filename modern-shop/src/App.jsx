import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer'; // Import Footer
import { CartProvider } from './context/CartContext';
import { AnimatePresence } from 'framer-motion';

import Home from './pages/Home';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Success from './pages/Success';

// Placeholder pages
const About = () => <div className="text-center py-32 text-2xl font-bold bg-slate-50">About Us Page</div>;
const Contact = () => <div className="text-center py-32 text-2xl font-bold bg-slate-50">Contact Page</div>;
const ProductDetails = () => <div className="text-center py-32 text-2xl font-bold bg-slate-50">Product Details (Coming Soon)</div>;

const App = () => {
  const location = useLocation();

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
        <Navbar />
        <div className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/success" element={<Success />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </AnimatePresence>
        </div>
        <Footer />
      </div>
    </CartProvider>
  );
};

export default App;