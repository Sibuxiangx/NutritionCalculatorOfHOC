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
          
          <div className="flex items-center gap-3 flex-1 max-w-xl w-full md:w-auto">
            <div className="flex-1">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>
            <a
              href="https://github.com/Sibuxiangx/NutritionCalculatorOfHOC"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-[#2D2422] text-white hover:bg-[#C41E3A] transition-colors shadow-md"
              title="GitHub"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>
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

      <footer className="border-t border-[#F2EAE5] bg-white/60 py-4 text-center text-sm text-[#8C7D7A]">
        <a
          href="https://beian.miit.gov.cn/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#C41E3A] transition-colors"
        >
          滇ICP备2024034334号
        </a>
      </footer>
    </div>
  );
}
