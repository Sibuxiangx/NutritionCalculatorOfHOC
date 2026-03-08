import { useState, useCallback, useMemo } from 'react';
import { SearchBar } from './components/SearchBar';
import { CategoryTabs } from './components/CategoryTabs';
import { DishGrid } from './components/DishGrid';
import { MealTray } from './components/MealTray';
import type { Recipe } from './data/recipes';

interface MealItem {
  recipe: Recipe;
  quantity: number;
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [mealItems, setMealItems] = useState<MealItem[]>([]);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleAddDish = useCallback((recipe: Recipe) => {
    setMealItems(prev => {
      const existing = prev.find(item => item.recipe.id === recipe.id);
      if (existing) {
        return prev.map(item => 
          item.recipe.id === recipe.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { recipe, quantity: 1 }];
    });
  }, []);

  const handleUpdateQuantity = useCallback((recipeId: string, delta: number) => {
    setMealItems(prev => prev.map(item => {
      if (item.recipe.id === recipeId) {
        const newQuantity = item.quantity + delta;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }));
  }, []);

  const handleRemoveDish = useCallback((recipeId: string) => {
    setMealItems(prev => prev.filter(item => item.recipe.id !== recipeId));
  }, []);

  const selectedRecipeIds = useMemo(
    () => new Set(mealItems.map(item => item.recipe.id)),
    [mealItems]
  );

  const toggleMobileTray = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] font-sans text-[#2D2422]">
      <header className="bg-gradient-to-b from-white to-[#FFF8F0] pt-8 pb-6 px-4 sm:px-6 lg:px-8 border-b border-[#F2EAE5] shadow-[0_4px_30px_-10px_rgba(196,30,58,0.08)] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3 md:gap-4 shrink-0">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-[#C41E3A] rounded-2xl flex items-center justify-center shadow-lg shadow-[#C41E3A]/20 transform rotate-3">
              <span className="text-3xl md:text-4xl">🐔</span>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight text-[#C41E3A]">
                老乡鸡 <span className="text-[#2D2422] font-bold">营养计算器</span>
              </h1>
              <p className="text-sm font-medium text-[#7A6B68] mt-1">选好每一餐，吃得更健康</p>
            </div>
          </div>
          
          <div className="w-full md:w-auto flex-1 max-w-xl">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <CategoryTabs 
          selectedCategory={selectedCategory} 
          onSelectCategory={setSelectedCategory} 
        />
        
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 min-w-0 pb-24 lg:pb-0">
            <DishGrid 
              selectedCategory={selectedCategory} 
              searchQuery={searchQuery} 
              onAddDish={handleAddDish}
              selectedRecipeIds={selectedRecipeIds}
            />
          </div>

          <div className="hidden lg:block lg:w-[400px] xl:w-[420px] shrink-0">
            <div className="sticky top-[140px]">
              <MealTray 
                items={mealItems} 
                onUpdateQuantity={handleUpdateQuantity} 
                onRemove={handleRemoveDish}
                isMobileOpen={isMobileOpen}
                toggleMobile={toggleMobileTray}
              />
            </div>
          </div>
        </div>
      </main>

      <div className="lg:hidden">
        <MealTray 
          items={mealItems} 
          onUpdateQuantity={handleUpdateQuantity} 
          onRemove={handleRemoveDish}
          isMobileOpen={isMobileOpen}
          toggleMobile={toggleMobileTray}
        />
      </div>
      
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-[#2D2422]/20 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={toggleMobileTray}
        />
      )}
    </div>
  );
}
