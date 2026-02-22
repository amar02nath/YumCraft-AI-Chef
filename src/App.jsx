import React from 'react';
import { IngredientSelector } from './components/IngredientSelector';
import { RecipeCard } from './components/RecipeCard';
import { generateRecipes } from './services/recipeService';
import { ChefHat, Sparkles, Loader2, UtensilsCrossed } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [selectedIngredients, setSelectedIngredients] = React.useState([]);
  const [recipes, setRecipes] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  const toggleIngredient = (name) => {
    setSelectedIngredients(prev =>
      prev.includes(name) ? prev.filter(i => i !== name) : [...prev, name]
    );
  };

  const addCustomIngredient = (name) => {
    if (!selectedIngredients.includes(name)) {
      setSelectedIngredients(prev => [...prev, name]);
    }
  };

  const handleGenerate = async () => {
    if (selectedIngredients.length === 0) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateRecipes(selectedIngredients);
      setRecipes(result.recipes);
      // Scroll to results
      setTimeout(() => {
        document.getElementById('recipes-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-stone-900 font-sans selection:bg-stone-200">
      {/* Header */}
      <header className="max-w-5xl mx-auto px-6 pt-12 pb-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-stone-800 text-white mb-6 shadow-xl"
        >
          <ChefHat size={32} />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-6xl font-serif text-stone-800 mb-4 tracking-tight"
        >
          YumCraft
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-stone-500 max-w-lg mx-auto italic"
        >
          "Turn your key ingredients into culinary masterpieces with the power of AI."
        </motion.p>
      </header>

      <main className="max-w-5xl mx-auto px-6 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Selection */}
        <div className="lg:col-span-5 space-y-8">
          <IngredientSelector
            selectedIngredients={selectedIngredients}
            onToggle={toggleIngredient}
            onAddCustom={addCustomIngredient}
          />
          
          <button
            onClick={handleGenerate}
            disabled={isLoading || selectedIngredients.length === 0}
            className="w-full py-4 bg-stone-800 text-white rounded-full font-bold text-lg shadow-xl hover:bg-stone-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 group"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Sparkles className="group-hover:rotate-12 transition-transform" />
            )}
            {isLoading ? 'Crafting Recipes...' : 'Generate Recipes'}
          </button>
        </div>

        {/* Right Column: Results */}
        <div className="lg:col-span-7" id="recipes-section">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center h-64 space-y-4 text-stone-400"
              >
                <div className="relative">
                  <UtensilsCrossed size={48} className="animate-pulse" />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-2 -right-2 text-amber-400"
                  >
                    <Sparkles size={20} />
                  </motion.div>
                </div>
                <p className="font-serif italic text-lg">Thinking about flavors...</p>
              </motion.div>
            ) : error ? (
              <motion.div
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-rose-50 border border-rose-100 p-8 rounded-3xl text-center"
              >
                <p className="text-rose-600 font-medium">{error}</p>
                <button
                  onClick={handleGenerate}
                  className="mt-4 text-sm font-bold uppercase tracking-widest text-rose-700 hover:underline"
                >
                  Try Again
                </button>
              </motion.div>
            ) : recipes.length > 0 ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-serif text-stone-800">Your Menu</h2>
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">
                    {recipes.length} Creations
                  </span>
                </div>
                {recipes.map((recipe, idx) => (
                  <RecipeCard key={idx} recipe={recipe} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-stone-200 rounded-[40px]"
              >
                <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mb-6 text-stone-300">
                  <UtensilsCrossed size={40} />
                </div>
                <h3 className="text-xl font-serif text-stone-400 mb-2">No recipes yet</h3>
                <p className="text-stone-400 text-sm max-w-xs mx-auto">
                  Type some ingredients on the left and let AI cook up something special for you.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-12 border-t border-stone-200 text-center">
        <p className="text-stone-400 text-xs uppercase tracking-[0.2em] font-bold">
          Powered by AI & Culinary Passion
        </p>
      </footer>
    </div>
  );
}
