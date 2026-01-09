import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart } from 'lucide-react';
import PageTransition from '../components/PageTransition';

// Reusing same mock data for simplicity, you can expand this
const PRODUCTS = [
  { id: 1, name: 'Minimalist Watch', category: 'Accessories', price: 129, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80' },
  { id: 2, name: 'Leather Bag', category: 'Travel', price: 250, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=500&q=80' },
  { id: 3, name: 'Wireless Headphones', category: 'Tech', price: 199, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80' },
  { id: 4, name: 'Classic Sunglasses', category: 'Accessories', price: 89, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=80' },
  { id: 5, name: 'Running Shoes', category: 'Sport', price: 145, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80' },
  { id: 6, name: 'Denim Jacket', category: 'Fashion', price: 110, image: 'https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?auto=format&fit=crop&w=500&q=80' },
];

const Shop = () => {
  const { addToCart } = useCart();

  return (
    <PageTransition>
      <div className="bg-slate-50 min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex justify-between items-end mb-12">
            <div>
                <h2 className="text-4xl font-bold text-slate-900 mb-4">Curated Picks</h2>
                <p className="text-slate-500">Hand-picked items just for you.</p>
            </div>
            <button className="hidden sm:block text-violet-600 font-semibold hover:underline">View All Collections</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden relative border border-slate-100">
                
                {/* Image Section */}
                <Link to={`/product/${product.id}`} className="block relative h-72 overflow-hidden bg-gray-100">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    {/* Badge */}
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                        {product.category}
                    </span>
                </Link>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-4">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-violet-600 transition-colors mb-1 truncate">{product.name}</h3>
                      <p className="text-slate-500 text-sm">Premium Quality</p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-slate-900">${product.price}</span>
                    
                    <button 
                      onClick={(e) => {
                          e.preventDefault();
                          addToCart(product);
                      }}
                      className="bg-slate-900 text-white p-3 rounded-xl hover:bg-violet-600 transition-colors shadow-lg active:scale-95 flex items-center gap-2"
                    >
                      <ShoppingCart size={18} />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
export default Shop;