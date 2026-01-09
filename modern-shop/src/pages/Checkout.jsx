import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import PageTransition from '../components/PageTransition';

const Checkout = () => {
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      clearCart();
      setLoading(false);
      navigate('/success');
    }, 2000);
  };

  return (
    <PageTransition>
      <div className="max-w-xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8">Checkout</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <input required type="text" placeholder="First Name" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
            <input required type="text" placeholder="Last Name" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
          </div>
          <input required type="email" placeholder="Email Address" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
          <input required type="text" placeholder="Address" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
          <div className="grid grid-cols-2 gap-4">
             <input required type="text" placeholder="City" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
             <input required type="text" placeholder="Zip Code" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
          </div>
          <button 
            disabled={loading}
            type="submit" 
            className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-purple-700 transition-colors disabled:bg-purple-300"
          >
            {loading ? 'Processing...' : 'Pay Now'}
          </button>
        </form>
      </div>
    </PageTransition>
  );
};
export default Checkout;