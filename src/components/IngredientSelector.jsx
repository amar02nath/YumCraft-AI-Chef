import React from 'react';
import { COMMON_INGREDIENTS } from '../constants';
import { Plus, X, Search } from 'lucide-react';

export const IngredientSelector = ({ selectedIngredients, onToggle, onAddCustom }) => {
  const [inputValue, setInputValue] = React.useState('');
  const [suggestions, setSuggestions] = React.useState([]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    
    if (value.trim().length > 0) {
      const filtered = COMMON_INGREDIENTS.filter(item => 
        item.toLowerCase().includes(value.toLowerCase()) && 
        !selectedIngredients.includes(item)
      ).slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  const handleAdd = (name) => {
    onAddCustom(name);
    setInputValue('');
    setSuggestions([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      handleAdd(inputValue.trim());
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-100 relative">
        <h2 className="text-2xl font-serif mb-4 text-stone-800">What's in your kitchen?</h2>
        
        <form onSubmit={handleSubmit} className="relative">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
              <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                placeholder="Type an ingredient (e.g. Chicken, Garlic)..."
                className="w-full pl-11 pr-4 py-3 rounded-full border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-500/10 focus:border-stone-500 transition-all"
              />
            </div>
            <button
              type="submit"
              className="bg-stone-800 text-white px-6 rounded-full hover:bg-stone-700 transition-colors flex items-center gap-2 font-medium"
            >
              <Plus size={20} />
              <span>Add</span>
            </button>
          </div>

          {/* Suggestions Dropdown */}
          {suggestions.length > 0 && (
            <div className="absolute z-10 w-full mt-2 bg-white border border-stone-100 rounded-2xl shadow-xl overflow-hidden">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleAdd(suggestion)}
                  className="w-full text-left px-6 py-3 hover:bg-stone-50 text-stone-700 transition-colors border-b border-stone-50 last:border-0"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </form>

        <p className="mt-4 text-xs text-stone-400 italic">
          Tip: You only need to add the main ingredients. We'll handle the basics!
        </p>
      </div>

      {selectedIngredients.length > 0 && (
        <div className="bg-stone-100 p-6 rounded-3xl">
          <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-4">Your Key Ingredients</h3>
          <div className="flex flex-wrap gap-2">
            {selectedIngredients.map(name => (
              <span
                key={name}
                className="flex items-center gap-1 bg-white px-4 py-2 rounded-full text-sm text-stone-700 border border-stone-200 shadow-sm font-medium"
              >
                {name}
                <button 
                  onClick={() => onToggle(name)} 
                  className="ml-1 text-stone-400 hover:text-rose-500 transition-colors"
                >
                  <X size={16} />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
