import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">LUXE.</h3>
            <p className="max-w-xs text-slate-400">
              Redefining the standard of online shopping with premium curated collections for the modern lifestyle.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-violet-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-violet-500 transition-colors">Shop Collection</a></li>
              <li><a href="#" className="hover:text-violet-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-violet-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-violet-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-violet-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-violet-500 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-violet-500 transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

        </div>
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500">
          &copy; 2024 LUXE Store. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;