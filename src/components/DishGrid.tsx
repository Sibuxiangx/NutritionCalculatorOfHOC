import { useMemo } from 'react';
import { recipes, categories } from '../data/recipes';
import { DishCard } from './DishCard';
import type { Recipe } from '../data/recipes';

interface DishGridProps {
  selectedCategory: string;
  searchQuery: string;
  onAddDish: (recipe: Recipe) => void;
  selectedRecipeIds: Set<string>;
}

export function DishGrid({ selectedCategory, searchQuery, onAddDish, selectedRecipeIds }: DishGridProps) {
  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesCategory = selectedCategory === 'all' || recipe.category === selectedCategory;
      const matchesSearch = recipe.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  if (filteredRecipes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <span className="text-6xl mb-4 opacity-50">🥣</span>
        <h3 className="text-xl font-bold text-[#5C504D] mb-2">未找到匹配的菜品</h3>
        <p className="text-[#8C7D7A]">试试换个搜索词或分类吧</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 w-full">
      {filteredRecipes.map((recipe) => {
        const cat = categories.find(c => c.name === recipe.category) || categories[0];
        return (
          <DishCard
            key={recipe.id}
            recipe={recipe}
            onAdd={onAddDish}
            categoryIcon={cat.icon}
            isSelected={selectedRecipeIds.has(recipe.id)}
          />
        );
      })}
    </div>
  );
}
