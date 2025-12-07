import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800 mt-auto">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-serif text-amber-500 mb-4">Meher Traders</h3>
            <p className="text-sm text-stone-400 leading-relaxed">
              Wholesale supplier of the finest nuts, berries, spices, and millets. 
              Certified organic and hand-picked for perfection.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-amber-500 cursor-pointer">Shop Collections</li>
              <li className="hover:text-amber-500 cursor-pointer">Gift Boxes</li>
              <li className="hover:text-amber-500 cursor-pointer">Bulk Orders</li>
              <li className="hover:text-amber-500 cursor-pointer">Health Blog</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Connect</h4>
            <div className="flex space-x-4">
              <Instagram className="w-5 h-5 hover:text-amber-500 cursor-pointer" />
              <Facebook className="w-5 h-5 hover:text-amber-500 cursor-pointer" />
              <Twitter className="w-5 h-5 hover:text-amber-500 cursor-pointer" />
            </div>
            <div className="mt-4">
               <p className="text-sm">Newsletter</p>
               <div className="mt-2 flex">
                 <input type="email" placeholder="Your email" className="bg-stone-800 border-none rounded-l-md px-3 py-1 text-sm w-full focus:ring-1 focus:ring-amber-500" />
                 <button className="bg-amber-600 text-white px-3 py-1 rounded-r-md text-sm hover:bg-amber-500">Sub</button>
               </div>
            </div>
          </div>
        </div>
        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Meher Traders. Powered by Google Gemini.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:text-amber-500 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-amber-500 cursor-pointer">Shipping & Returns</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;