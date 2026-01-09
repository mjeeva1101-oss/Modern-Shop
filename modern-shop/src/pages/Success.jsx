import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Success = () => (
  <div className="flex flex-col items-center justify-center h-[80vh] text-center px-4">
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="text-green-500 mb-6"
    >
      <CheckCircle size={100} />
    </motion.div>
    <h1 className="text-4xl font-bold mb-4">Order Placed!</h1>
    <p className="text-gray-500 mb-8 text-lg">Thank you for your purchase. We are processing your order.</p>
    <Link to="/" className="bg-gray-900 text-white px-8 py-3 rounded-full font-medium hover:bg-gray-700 transition-colors">
      Back to Home
    </Link>
  </div>
);
export default Success;