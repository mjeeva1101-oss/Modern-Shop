import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Truck, ShieldCheck } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const Home = () => {
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-violet-600 font-bold tracking-wider text-sm uppercase mb-4 block">New Collection 2024</span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
                Redefine Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-500">Everyday Style.</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
                Discover a world of premium fashion, curated for the modern individual. Quality meets comfort in every thread.
              </p>
              <div className="flex gap-4">
                <Link to="/shop" className="group bg-violet-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-violet-700 transition-all shadow-lg shadow-violet-200 flex items-center gap-2">
                  Shop Collection <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
                </Link>
                <Link to="/about" className="px-8 py-4 rounded-full font-semibold text-lg text-slate-700 hover:bg-white hover:shadow-md transition-all border border-slate-200">
                  Learn More
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute top-0 right-0 bg-indigo-100 rounded-full w-96 h-96 blur-3xl opacity-50 -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Fashion Model" 
                className="rounded-3xl shadow-2xl w-full object-cover transform rotate-2 hover:rotate-0 transition-all duration-700"
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="bg-white py-12 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center p-4">
                <div className="bg-violet-50 p-4 rounded-full mb-4 text-violet-600"><Truck size={32} /></div>
                <h3 className="font-bold text-lg mb-2">Free Shipping</h3>
                <p className="text-slate-500 text-sm">On all orders over $200</p>
            </div>
            <div className="flex flex-col items-center p-4">
                <div className="bg-violet-50 p-4 rounded-full mb-4 text-violet-600"><ShieldCheck size={32} /></div>
                <h3 className="font-bold text-lg mb-2">Secure Payment</h3>
                <p className="text-slate-500 text-sm">100% secure payment gateway</p>
            </div>
            <div className="flex flex-col items-center p-4">
                <div className="bg-violet-50 p-4 rounded-full mb-4 text-violet-600"><Star size={32} /></div>
                <h3 className="font-bold text-lg mb-2">Top Quality</h3>
                <p className="text-slate-500 text-sm">Premium materials guaranteed</p>
            </div>
        </div>
      </section>
    </PageTransition>
  );
};
export default Home;