import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Phone, Mail, ChevronDown, Facebook, Instagram, Twitter, Linkedin, Search, Menu, X } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/" }, // Redirects to Home as requested
    { name: "Shop +", path: "#", hasDropdown: true },
    { name: "Bulk Order", path: "#" },
    { name: "Career", path: "#" },
    { name: "Contact Us", path: "#" },
  ];

  return (
    <div className="font-sans">
      {/* Top Bar */}
      <div className="bg-[#4a0404] text-white py-2 px-4 text-xs sm:text-sm font-medium">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone size={14} className="text-white" /> +91-6309462192
            </span>
            <span className="flex items-center gap-2">
              <Mail size={14} className="text-white" /> meherprem2002@gmail.com
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-amber-400"><Facebook size={14} /></a>
            <a href="#" className="hover:text-amber-400"><Twitter size={14} /></a>
            <a href="#" className="hover:text-amber-400"><Instagram size={14} /></a>
            <a href="#" className="hover:text-amber-400"><Linkedin size={14} /></a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Area */}
            <Link to="/" className="flex flex-col items-center">
               <div className="flex items-center gap-3">
                 <img 
                    src="https://uploads.onecompiler.io/42untjbcp/446u9wyme/Screenshot%202025-12-07%20092812.png" 
                    alt="Meher Traders Logo" 
                    className="w-12 h-12 rounded-full border border-amber-500 object-cover"
                 />
                 <div className="flex flex-col">
                    <span className="text-lg font-serif font-bold text-stone-900 tracking-tight leading-none">
                      Meher Traders
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.05em] text-stone-500 font-bold whitespace-nowrap">
                      Wholesale Dry Fruits & Spices
                    </span>
                 </div>
               </div>
            </Link>

            {/* Desktop & Tablet Menu */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {navLinks.map((link) => (
                <div 
                  key={link.name} 
                  className="relative group h-20 flex items-center"
                  onMouseEnter={() => link.hasDropdown && setIsShopOpen(true)}
                  onMouseLeave={() => link.hasDropdown && setIsShopOpen(false)}
                >
                  <Link
                    to={link.path}
                    className={`text-stone-600 font-medium hover:text-[#4a0404] transition-colors flex items-center gap-1 text-sm lg:text-[15px] uppercase tracking-wide ${
                      location.pathname === link.path && link.path !== '#' ? 'text-[#4a0404]' : ''
                    }`}
                  >
                    {link.name}
                    {link.hasDropdown && <ChevronDown size={14} />}
                  </Link>
                  
                  {/* Shop Dropdown */}
                  {link.hasDropdown && isShopOpen && (
                    <div className="absolute top-full left-0 w-56 bg-white shadow-xl border-t-2 border-[#4a0404] py-2 animate-fade-in z-50">
                      <Link to="/" className="block px-6 py-3 text-sm text-stone-600 hover:bg-stone-50 hover:text-[#4a0404]">
                        All Products
                      </Link>
                      <Link to="/planner" className="block px-6 py-3 text-sm text-stone-600 hover:bg-stone-50 hover:text-[#4a0404]">
                        AI Custom Mix <span className="text-[10px] bg-amber-100 text-amber-800 px-1 rounded ml-2">NEW</span>
                      </Link>
                      <Link to="/assistant" className="block px-6 py-3 text-sm text-stone-600 hover:bg-stone-50 hover:text-[#4a0404]">
                        NutriBot Assistant
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Icons & Mobile Toggle */}
            <div className="flex items-center gap-4">
               <button className="text-stone-600 hover:text-[#4a0404] hidden sm:block">
                 <Search size={20} />
               </button>
               <div className="relative">
                 <ShoppingBag size={20} className="text-stone-600 hover:text-[#4a0404]" />
                 <span className="absolute -top-2 -right-2 bg-[#4a0404] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
               </div>
               {/* Mobile Menu Button */}
               <button 
                 className="md:hidden text-stone-600"
                 onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
               >
                 {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
               </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 absolute w-full shadow-lg z-40">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    to={link.path}
                    className="block px-3 py-2 text-base font-medium text-stone-700 hover:text-[#4a0404] hover:bg-stone-50"
                    onClick={() => !link.hasDropdown && setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                  {link.hasDropdown && (
                    <div className="pl-6 space-y-1 bg-stone-50/50">
                       <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-sm text-stone-600 hover:text-[#4a0404]">All Products</Link>
                       <Link to="/planner" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-sm text-stone-600 hover:text-[#4a0404]">AI Custom Mix</Link>
                       <Link to="/assistant" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-sm text-stone-600 hover:text-[#4a0404]">NutriBot</Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navigation;