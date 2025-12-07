import React, { useState } from 'react';
import { generateCustomMix } from '../services/geminiService';
import { HealthGoal, FlavorProfile, MixRecipe } from '../types';
import { Loader2, Sprout, ShoppingBag, Info, Check } from 'lucide-react';

const Planner: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [mix, setMix] = useState<MixRecipe | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    goal: HealthGoal.Energy,
    flavor: FlavorProfile.Natural,
    allergies: '',
    base: 'Almonds',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMix(null);

    try {
      const result = await generateCustomMix(
        formData.goal,
        formData.flavor,
        formData.allergies,
        formData.base
      );
      setMix(result);
    } catch (err) {
      setError("Failed to generate mix recipe. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-amber-900 mb-4">Custom Mix Studio</h1>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Design your perfect daily snack. Tell us your health goals, and our AI will balance the nutrients, fats, and proteins for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Form Column */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl shadow-xl border border-stone-100 p-8">
              <h2 className="text-xl font-bold text-stone-900 mb-6 flex items-center gap-2">
                <Sprout className="text-amber-600" /> Preferences
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Primary Health Goal</label>
                  <select
                    name="goal"
                    value={formData.goal}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                  >
                    {Object.values(HealthGoal).map((goal) => (
                      <option key={goal} value={goal}>{goal}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Flavor Profile</label>
                  <select
                    name="flavor"
                    value={formData.flavor}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                  >
                    {Object.values(FlavorProfile).map((flavor) => (
                      <option key={flavor} value={flavor}>{flavor}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Preferred Base Nut</label>
                  <input
                    type="text"
                    name="base"
                    value={formData.base}
                    onChange={handleInputChange}
                    placeholder="e.g. Almonds, Cashews, Walnuts"
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Allergies (Optional)</label>
                  <textarea
                    name="allergies"
                    value={formData.allergies}
                    onChange={handleInputChange}
                    placeholder="e.g. Peanuts, Dairy..."
                    rows={2}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-4 px-6 rounded-lg text-white font-bold text-lg flex items-center justify-center gap-2 transition-all ${
                    loading 
                      ? 'bg-amber-400 cursor-not-allowed' 
                      : 'bg-amber-700 hover:bg-amber-800 shadow-lg shadow-amber-900/20'
                  }`}
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} /> Blending...
                    </>
                  ) : (
                    'Generate My Mix'
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-7">
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 flex items-center gap-2 mb-6">
                ⚠️ {error}
              </div>
            )}

            {!mix && !loading && !error && (
              <div className="h-full flex flex-col items-center justify-center text-stone-400 p-12 bg-white rounded-2xl border-2 border-dashed border-stone-200">
                <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mb-4">
                  <Sprout size={32} className="opacity-50" />
                </div>
                <p className="text-lg font-medium">Your custom mix will appear here</p>
              </div>
            )}

            {loading && !mix && (
              <div className="bg-white rounded-2xl p-8 border border-stone-100 shadow-lg h-full flex items-center justify-center">
                <div className="text-center">
                  <Loader2 className="animate-spin w-12 h-12 text-amber-600 mx-auto mb-4" />
                  <h3 className="text-xl font-serif text-stone-800">Our Nutritionist is formulating your recipe...</h3>
                </div>
              </div>
            )}

            {mix && (
              <div className="bg-white rounded-2xl border border-stone-100 shadow-xl overflow-hidden animate-fade-in-up">
                {/* Header */}
                <div className="bg-amber-700 text-white p-8 relative overflow-hidden">
                  <div className="relative z-10">
                    <span className="inline-block px-3 py-1 bg-amber-600/50 backdrop-blur-md text-amber-100 text-xs font-bold uppercase tracking-wide rounded-full mb-3 border border-amber-500/30">
                      {formData.goal}
                    </span>
                    <h2 className="text-3xl font-serif font-bold mb-2">{mix.name}</h2>
                    <p className="text-amber-100/90 text-lg leading-relaxed">{mix.description}</p>
                  </div>
                  <div className="absolute -right-10 -bottom-10 opacity-10">
                    <Sprout size={200} />
                  </div>
                </div>

                <div className="p-8">
                  {/* Ingredients Breakdown */}
                  <div className="mb-8">
                    <h3 className="text-lg font-bold text-stone-800 mb-4 border-b border-stone-100 pb-2">Mix Composition</h3>
                    <div className="space-y-4">
                      {mix.ingredients.map((ing, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-stone-50 rounded-xl">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-amber-700 font-bold text-sm">
                              {ing.percentage}
                            </div>
                            <div>
                              <h4 className="font-bold text-stone-900">{ing.name}</h4>
                              <p className="text-xs text-stone-500">{ing.benefits}</p>
                            </div>
                          </div>
                          <div className="h-2 w-24 bg-stone-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-amber-500" 
                              style={{ width: ing.percentage }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Highlights & Price */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-bold text-stone-800 mb-4">Nutritional Benefits</h3>
                      <ul className="space-y-2">
                        {mix.nutritionalHighlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-stone-600 text-sm">
                            <Check size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="bg-amber-50 p-6 rounded-xl flex flex-col items-center justify-center text-center">
                      <span className="text-stone-500 text-sm uppercase tracking-wide font-bold mb-1">Estimated Cost</span>
                      <span className="text-3xl font-bold text-amber-700 mb-4">{mix.estimatedPrice}</span>
                      <button className="w-full py-2 bg-stone-900 text-white rounded-lg font-bold text-sm hover:bg-stone-800 transition-colors flex items-center justify-center gap-2">
                        <ShoppingBag size={16} /> Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Planner;