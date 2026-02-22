import React from 'react';
import { Clock, ChefHat, Users, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export const RecipeCard = ({ recipe }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <motion.div
      layout
      className="bg-white rounded-3xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-full mb-2 inline-block ${
              recipe.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-700' :
              recipe.difficulty === 'Medium' ? 'bg-amber-50 text-amber-700' :
              'bg-rose-50 text-rose-700'
            }`}>
              {recipe.difficulty}
            </span>
            <h3 className="text-2xl font-serif text-stone-800 leading-tight">{recipe.title}</h3>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 hover:bg-stone-50 rounded-full transition-colors"
          >
            <motion.div animate={{ rotate: isExpanded ? 90 : 0 }}>
              <ChevronRight className="text-stone-400" />
            </motion.div>
          </button>
        </div>

        <p className="text-stone-600 text-sm mb-6 line-clamp-2 italic">
          "{recipe.description}"
        </p>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="flex flex-col items-center p-3 bg-stone-50 rounded-2xl">
            <Clock size={16} className="text-stone-400 mb-1" />
            <span className="text-[10px] text-stone-400 uppercase font-bold">Prep</span>
            <span className="text-xs font-semibold text-stone-700">{recipe.prepTime}</span>
          </div>
          <div className="flex flex-col items-center p-3 bg-stone-50 rounded-2xl">
            <ChefHat size={16} className="text-stone-400 mb-1" />
            <span className="text-[10px] text-stone-400 uppercase font-bold">Cook</span>
            <span className="text-xs font-semibold text-stone-700">{recipe.cookTime}</span>
          </div>
          <div className="flex flex-col items-center p-3 bg-stone-50 rounded-2xl">
            <Users size={16} className="text-stone-400 mb-1" />
            <span className="text-[10px] text-stone-400 uppercase font-bold">Serves</span>
            <span className="text-xs font-semibold text-stone-700">{recipe.servings}</span>
          </div>
        </div>

        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="space-y-6 pt-4 border-t border-stone-100"
          >
            <div>
              <h4 className="text-sm font-bold text-stone-800 uppercase tracking-wider mb-3">Ingredients</h4>
              <ul className="grid grid-cols-1 gap-2">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i} className="text-sm text-stone-600 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-300 mt-1.5 shrink-0" />
                    {ing}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-stone-800 uppercase tracking-wider mb-3">Instructions</h4>
              <ol className="space-y-4">
                {recipe.instructions.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-stone-800 text-white text-[10px] flex items-center justify-center font-bold">
                      {i + 1}
                    </span>
                    <p className="text-sm text-stone-600 leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
