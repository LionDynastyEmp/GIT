import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { Product } from '../types';
import { Heart, Activity, Ban, Droplet, Phone, MessageCircle, ChevronDown } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState<'description' | 'benefits'>('description');
  const [selectedWeight, setSelectedWeight] = useState('100 gram');

  useEffect(() => {
    if (id) {
      const found = products.find(p => p.id === parseInt(id));
      if (found) setProduct(found);
    }
  }, [id]);

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  // Generate dynamic description if not explicitly provided
  const generateDescription = () => {
    if (product.description && product.description.length > 100) return product.description;

    return (
        <>
            <p className="text-xs text-gray-600 leading-6 mb-4">
                {product.name} is a premium selection of the finest, largest, and most flavorful {product.category.toLowerCase()}, carefully sourced to deliver an unparalleled snacking experience.
                These premium quality items are a testament to our standards, boasting a rich flavor and a delightful texture that sets them apart from ordinary market varieties.
            </p>
            <p className="text-xs text-gray-600 leading-6 mb-4">
                Ideal for health-conscious individuals, these {product.category.toLowerCase()} make a versatile addition to your diet. Enjoy them as a wholesome snack, incorporate them into your
                meals, or use them to elevate your desserts and baked goods with their exquisite taste and texture. Whether you're looking for a post-workout energy boost,
                a midday pick-me-up, or a luxurious touch to your culinary creations, {product.name} is the perfect choice.
            </p>
            <p className="text-xs text-gray-600 leading-6">
                With their premium quality and natural flavor, these {product.category.toLowerCase()} embody the best that nature has to offer, making every bite a satisfying and nourishing
                experience.
            </p>
        </>
    );
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4 text-xs font-medium text-gray-500">
        <Link to="/" className="hover:text-amber-700">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/" className="hover:text-amber-700">Collections</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-800">Dry Fruits</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 mt-4">
        
        {/* Left Column: Image Area */}
        <div className="bg-[#ffedd5]/30 p-8 rounded-lg relative flex flex-col items-center">
            {/* Branding on Image Card */}
            <div className="text-center mb-6">
                 <h3 className="font-serif font-bold text-2xl text-stone-900 tracking-tight">Meher Traders</h3>
                 <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500">Eat Healthy</p>
                 <div className="w-16 h-4 border-t border-stone-300 rounded-[50%] mx-auto mt-1"></div>
            </div>

            <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white shadow-2xl relative z-10 bg-white">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>

            {/* Thumbnails */}
            <div className="flex gap-4 mt-8">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-16 h-16 border border-stone-200 p-1 rounded hover:border-amber-500 cursor-pointer">
                        <img src={product.image} className="w-full h-full object-cover rounded-sm" />
                    </div>
                ))}
            </div>
        </div>

        {/* Right Column: Details */}
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4 font-sans">{product.name}</h1>
            
            <div className="flex items-center justify-between mb-4">
                 <div className="relative inline-block w-48">
                    <select 
                        value={selectedWeight}
                        onChange={(e) => setSelectedWeight(e.target.value)}
                        className="block appearance-none w-full bg-white border border-gray-300 hover:border-gray-400 px-4 py-2 pr-8 rounded shadow leading-tight focus:outline-none focus:shadow-outline text-sm"
                    >
                        <option>100 gram</option>
                        <option>250 gram</option>
                        <option>500 gram</option>
                        <option>1 kg</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <ChevronDown size={14} />
                    </div>
                 </div>
                 <div className="text-xl font-bold text-[#4a0404]">
                    ₹{product.price.toFixed(2)}
                 </div>
            </div>

            <p className="text-xs text-[#4a0404] mb-6 leading-relaxed">
                <span className="font-bold">Swift Delivery</span> - Shipping Across India. Bringing the goodness of dry fruits to your doorstep, no matter where you are! (<span className="underline cursor-pointer">Chat with us</span>)
            </p>

            {/* Icons Grid */}
            <div className="grid grid-cols-4 gap-4 mb-8 text-center">
                <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center mb-2">
                        <Heart size={20} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] text-gray-600">Healthy Heart</span>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center mb-2">
                        <Activity size={20} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] text-gray-600">High Nutrition</span>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center mb-2">
                        <Ban size={20} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] text-gray-600">Gluten Free</span>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center mb-2">
                        <Droplet size={20} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] text-gray-600">Cholesterol Free</span>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-6">
                <button className="flex-1 bg-[#4a0404] text-white py-2 rounded text-sm font-bold flex items-center justify-center gap-2 hover:bg-amber-900 transition-colors">
                    <MessageCircle size={16} /> WhatsApp Us
                </button>
                <button className="flex-1 bg-[#4a0404] text-white py-2 rounded text-sm font-bold flex items-center justify-center gap-2 hover:bg-amber-900 transition-colors">
                    <Phone size={16} /> Call Us
                </button>
            </div>

            <div className="text-xs font-bold text-gray-800 mb-2">
                SKU: <span className="font-normal text-gray-600">{product.sku || 'DRYF001'}</span>
            </div>
            
            <div className="mb-8">
                <h4 className="text-xs font-bold text-gray-800 mb-1">Description:</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                    {product.name} are rich in Qualities and benifits. Helps in reducing hunger and calorie intake. Can be used in various culinary creations.
                </p>
            </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="max-w-7xl mx-auto px-4 mt-12 border-t border-gray-100 pt-8">
            <div className="flex gap-8 mb-6 border-b border-gray-200">
                <button 
                    className={`pb-2 text-sm font-bold transition-colors border-b-2 ${activeTab === 'description' ? 'text-[#4a0404] border-[#4a0404]' : 'text-gray-400 border-transparent hover:text-gray-600'}`}
                    onClick={() => setActiveTab('description')}
                >
                    Description
                </button>
                <button 
                    className={`pb-2 text-sm font-bold transition-colors border-b-2 ${activeTab === 'benefits' ? 'text-[#4a0404] border-[#4a0404]' : 'text-gray-400 border-transparent hover:text-gray-600'}`}
                    onClick={() => setActiveTab('benefits')}
                >
                    Benefits
                </button>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-sm font-bold text-gray-900 mb-2">{product.name}</h3>
                {activeTab === 'description' ? (
                   <div>{generateDescription()}</div>
                ) : (
                    <ul className="list-disc list-inside text-xs text-gray-600 leading-6">
                        <li>Rich in essential nutrients and antioxidants</li>
                        <li>Supports heart health and healthy cholesterol levels</li>
                        <li>Excellent source of plant-based protein</li>
                        <li>Boosts energy and aids in weight management</li>
                    </ul>
                )}
            </div>
      </div>
    </div>
  );
};

export default ProductDetail;