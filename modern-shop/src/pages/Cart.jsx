import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import PageTransition from '../components/PageTransition';

const Cart = () => {
  const { cart, removeFromCart, updateQty, cartTotal } = useCart();

  if (cart.length === 0) return (
    <PageTransition>
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
            <div className="bg-slate-100 p-6 rounded-full mb-6">
                <ShoppingBag size={48} className="text-slate-400" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Your cart is empty</h2>
            <p className="text-slate-500 mb-8 max-w-sm">Looks like you haven't added anything to your cart yet.</p>
            <Link to="/shop" className="bg-violet-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-violet-700 transition-all shadow-lg shadow-violet-200">
                Start Shopping
            </Link>
        </div>
    </PageTransition>
  );

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-12 text-slate-900">Shopping Cart</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100 gap-6">
                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
                
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
                  <p className="text-slate-500 text-sm mb-2">{item.category}</p>
                  <p className="text-violet-600 font-bold">${item.price}</p>
                </div>

                <div className="flex items-center bg-slate-50 rounded-lg p-1">
                  <button onClick={() => updateQty(item.id, -1)} className="p-2 hover:bg-white rounded-md transition-colors shadow-sm text-slate-600"><Minus size={14} /></button>
                  <span className="font-semibold w-8 text-center text-sm">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)} className="p-2 hover:bg-white rounded-md transition-colors shadow-sm text-slate-600"><Plus size={14} /></button>
                </div>

                <button onClick={() => removeFromCart(item.id)} className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors">
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 sticky top-28">
              <h2 className="text-xl font-bold mb-6 text-slate-900">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span>${cartTotal}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Tax (Estimated)</span>
                  <span>${(cartTotal * 0.08).toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-6 mb-8">
                <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-slate-900">Total</span>
                    <span className="text-3xl font-bold text-violet-600">${(cartTotal * 1.08).toFixed(2)}</span>
                </div>
              </div>

              <Link to="/checkout" className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-violet-600 transition-all shadow-xl flex items-center justify-center gap-2 group">
                Checkout <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </PageTransition>
  );
};
export default Cart;