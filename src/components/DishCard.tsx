import { useState } from 'react';
import type { Recipe } from '../data/recipes';
import { calculateRecipeNutrition } from '../utils/calculateNutrition';
import { getRecipeImage } from '../utils/recipeImages';

interface DishCardProps {
  recipe: Recipe;
  onAdd: (recipe: Recipe) => void;
  categoryIcon: string;
  isSelected: boolean;
}

export function DishCard({ recipe, onAdd, categoryIcon, isSelected }: DishCardProps) {
  const nutrition = calculateRecipeNutrition(recipe);
  const perServing = nutrition.perServing;
  const imageSrc = getRecipeImage(recipe.name);
  const [imgError, setImgError] = useState(false);

  return (
    <div 
      onClick={() => onAdd(recipe)}
      className={`group relative bg-white rounded-2xl border-2 shadow-[0_4px_20px_-4px_rgba(196,30,58,0.05)] hover:shadow-[0_8px_30px_-4px_rgba(196,30,58,0.15)] hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 cursor-pointer overflow-hidden flex flex-col ${isSelected ? 'border-[#C41E3A] shadow-[0_4px_20px_-4px_rgba(196,30,58,0.15)]' : 'border-[#F2EAE5] hover:border-[#FADCD9]'}`}
    >
      <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-[#FFF8F0] to-[#F2EAE5] overflow-hidden">
        {imageSrc && !imgError ? (
          <img 
            src={imageSrc} 
            alt={recipe.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-5xl opacity-60">{categoryIcon}</span>
          </div>
        )}
        
        {isSelected ? (
          <div className="absolute top-3 right-3 z-10">
            <div className="bg-[#C41E3A] text-white rounded-full p-2 shadow-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
          </div>
        ) : (
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
            <div className="bg-[#C41E3A] text-white rounded-full p-2 shadow-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </div>
          </div>
        )}
        
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-1.5 shadow-sm">
          <span className="text-lg font-black text-[#C41E3A] tracking-tight">
            {Math.round(perServing.calories)}
          </span>
          <span className="text-xs font-medium text-[#7A6B68] ml-1">千卡/份</span>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1">
        <h3 className="font-bold text-[#2D2422] text-base sm:text-lg leading-tight line-clamp-2">
          {recipe.name}
        </h3>
        
        <div className="mt-auto flex items-center gap-3 text-xs sm:text-sm text-[#8C7D7A] bg-[#FFF8F0] px-3 py-2 rounded-xl border border-[#F2EAE5]">
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-[#E5A93D]"></div>
            <span>蛋 {perServing.protein.toFixed(1)}g</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-[#E06D53]"></div>
            <span>脂 {perServing.fat.toFixed(1)}g</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-[#5C8984]"></div>
            <span>碳 {perServing.carbs.toFixed(1)}g</span>
          </div>
        </div>
      </div>
    </div>
  );
}
