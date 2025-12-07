import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sprout, Star, ShoppingBag, ChevronDown } from 'lucide-react';
import { products } from '../data/products';

const categories = [
  "Select",
  "Almonds",
  "Cashews",
  "Walnut",
  "Raisins",
  "Pistachio",
  "Mixed Fruits",
  "Prunes",
  "Dried Mango",
  "Dried Kiwi",
  "Pine Nuts Without Shell",
  "Dry Apricots",
  "Apricot Turkel",
  "Makhana",
  "Hazelnuts",
  "Brazil Nuts",
  "Pecan Nuts",
  "Dates",
  "Anjeer",
  "Berries",
  "Seeds",
  "Spices"
];

const Home: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("Select");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const filteredProducts = selectedCategory === "Select" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setIsDropdownOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-stone-50">
      
      {/* Banner / Hero with Background Image */}
      <div 
        className="relative py-28 px-4 sm:px-6 lg:px-8 text-left text-white overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: 'url("https://uploads.onecompiler.io/42untjbcp/446u9wyme/image.png")' }}
      >
        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50 z-0"></div>

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-start justify-center h-full">
           <div className="flex items-center justify-start gap-2 text-amber-300 text-sm font-bold uppercase tracking-widest mb-3">
             <Link to="/" className="hover:text-white transition-colors">Home</Link>
             <span>&gt;</span>
             <span>Dry Fruits</span>
           </div>
           <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 tracking-wide text-white drop-shadow-lg text-left">
             Dry Fruits
           </h1>
        </div>
      </div>

      {/* Filter / Sort Bar with Custom Dropdown */}
      <div className="bg-white border-b border-stone-200 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-4 justify-between items-center">
          
          <div className="flex items-center gap-2 relative z-30">
             <span className="text-stone-500 text-sm font-medium">Product Type :</span>
             
             {/* Custom Clean Dropdown */}
             <div className="relative inline-block text-left">
                <button 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="inline-flex items-center gap-1 text-stone-700 font-bold text-sm hover:text-amber-700 focus:outline-none"
                >
                  {selectedCategory}
                  <ChevronDown size={14} className="mt-0.5" />
                </button>

                {isDropdownOpen && (
                  <div className="absolute left-0 top-full mt-2 w-[220px] bg-white border border-stone-200 shadow-xl rounded-sm max-h-[300px] overflow-y-auto animate-fade-in z-50">
                    <div className="py-1">
                      {categories.map((category) => (
                        <div
                          key={category}
                          onClick={() => handleCategorySelect(category)}
                          className={`block px-4 py-2 text-sm cursor-pointer border-b border-stone-50 last:border-0 ${
                            selectedCategory === category 
                              ? 'bg-amber-50 text-amber-800 font-medium' 
                              : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                          }`}
                        >
                          {category}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
             </div>
          </div>

          <span className="text-stone-400 text-xs italic">[ Premium Quality ]</span>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 text-stone-500">
            <p>No products found in this category.</p>
            <button 
              onClick={() => setSelectedCategory("Select")} 
              className="mt-4 text-[#1e60aa] underline"
            >
              View All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4 md:gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-[#ffedd5]/30 border border-stone-100 rounded-none overflow-hidden hover:shadow-xl transition-shadow duration-300 relative group">
                {/* Card Background Decoration */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                    style={{ 
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` 
                    }}>
                </div>

                {/* Card Header Branding */}
                <div className="text-center pt-6 pb-2 relative z-10">
                  <h3 className="font-serif font-bold text-xl text-stone-900 tracking-tight">Meher Traders</h3>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500">Wholesale Dry Fruits & Spices</p>
                  {/* Curved line effect */}
                  <div className="w-24 h-4 border-t-2 border-stone-300 rounded-full mx-auto mt-1"></div>
                </div>

                {/* Image Circle */}
                <div className="relative px-8 py-4 flex justify-center">
                  <div className="w-32 h-32 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white shadow-lg bg-white relative z-10 group-hover:scale-105 transition-transform duration-500">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Background decorative doodles for nuts */}
                  <div className="absolute top-1/2 left-10 text-stone-300 opacity-50 transform -rotate-12">
                    <Star size={24} />
                  </div>
                  <div className="absolute bottom-10 right-10 text-stone-300 opacity-50 transform rotate-12">
                    <Sprout size={24} />
                  </div>
                </div>

                {/* Details */}
                <div className="px-4 pb-6 text-center relative z-10">
                  <h4 className="text-sm font-bold text-stone-800 mb-4 h-10 flex items-center justify-center">
                    {product.name}
                  </h4>

                  {/* Weight Selector */}
                  <div className="flex justify-center mb-3">
                    <select className="bg-white border border-stone-300 text-xs px-3 py-1 rounded shadow-sm focus:border-amber-500 outline-none">
                      <option>100 gram</option>
                      <option>250 gram</option>
                      <option>500 gram</option>
                      <option>1 kg</option>
                    </select>
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <span className="text-stone-400 text-xs line-through mr-2">₹{(product.price * 1.2).toFixed(2)}</span>
                    <span className="text-[#4a0404] font-bold text-lg">₹{product.price.toFixed(2)}</span>
                  </div>

                  {/* View Details Button */}
                  <button 
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="bg-[#4a0404] text-white text-[10px] md:text-[11px] font-bold uppercase tracking-wider px-4 md:px-6 py-2 rounded shadow hover:bg-amber-900 transition-colors flex items-center gap-2 mx-auto"
                  >
                    <ShoppingBag size={12} className="text-amber-400" /> <span className="hidden md:inline">View Details</span><span className="md:hidden">View</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;