import type { Recipe } from '../data/recipes';
import { calculateRecipeNutrition } from '../utils/calculateNutrition';

const MinusIcon = ({ size = 14, strokeWidth = 2, className = '' }: { size?: number; strokeWidth?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);

const PlusIcon = ({ size = 14, strokeWidth = 2, className = '' }: { size?: number; strokeWidth?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);

const TrashIcon = ({ size = 16, strokeWidth = 2, className = '' }: { size?: number; strokeWidth?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
);

const ChevronUpIcon = ({ size = 24, strokeWidth = 2, className = '' }: { size?: number; strokeWidth?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="18 15 12 9 6 15"></polyline></svg>
);

const ChevronDownIcon = ({ size = 24, strokeWidth = 2, className = '' }: { size?: number; strokeWidth?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="6 9 12 15 18 9"></polyline></svg>
);

interface MealItem {
  recipe: Recipe;
  quantity: number;
}

interface MealTrayProps {
  items: MealItem[];
  onUpdateQuantity: (recipeId: string, delta: number) => void;
  onRemove: (recipeId: string) => void;
  isMobileOpen: boolean;
  toggleMobile: () => void;
}

export function MealTray({ items, onUpdateQuantity, onRemove, isMobileOpen, toggleMobile }: MealTrayProps) {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const totalNutrition = items.reduce((acc, item) => {
    const nutrition = calculateRecipeNutrition(item.recipe).perServing;
    acc.calories += nutrition.calories * item.quantity;
    acc.protein += nutrition.protein * item.quantity;
    acc.fat += nutrition.fat * item.quantity;
    acc.carbs += nutrition.carbs * item.quantity;
    return acc;
  }, { calories: 0, protein: 0, fat: 0, carbs: 0 });

  const isEmpty = items.length === 0;

  return (
    <div className={`
      lg:w-full lg:rounded-3xl lg:shadow-xl lg:flex lg:flex-col lg:border lg:border-[#F2EAE5] lg:bg-white lg:max-h-[calc(100vh-160px)] lg:overflow-hidden
      fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-3xl shadow-[0_-10px_40px_rgba(196,30,58,0.1)] transition-transform duration-300 transform
      lg:static lg:transform-none lg:shadow-xl lg:z-auto
      ${isMobileOpen ? 'translate-y-0' : 'translate-y-[calc(100%-80px)] lg:translate-y-0'}
    `}>
      {/* Mobile Handle */}
      <button 
        onClick={toggleMobile}
        className="w-full flex items-center justify-between p-5 lg:hidden bg-gradient-to-r from-[#C41E3A] to-[#D6354D] rounded-t-3xl text-white shadow-md"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl drop-shadow-sm">🍱</span>
          <div className="flex flex-col items-start">
            <span className="font-bold tracking-wide">我的餐盘 {totalItems > 0 && `(${totalItems})`}</span>
            <span className="text-xs font-medium text-white/80 opacity-90">{Math.round(totalNutrition.calories)} 千卡</span>
          </div>
        </div>
        {isMobileOpen ? <ChevronDownIcon size={24} strokeWidth={2.5} className="opacity-90" /> : <ChevronUpIcon size={24} strokeWidth={2.5} className="opacity-90" />}
      </button>

      {/* Desktop Header */}
      <div className="hidden lg:flex items-center justify-between p-6 border-b border-[#F2EAE5] bg-gradient-to-r from-[#FFF8F0] to-white rounded-t-3xl shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-3xl drop-shadow-sm">🍱</span>
          <h2 className="text-2xl font-black text-[#2D2422] tracking-tight">我的餐盘</h2>
        </div>
        {totalItems > 0 && (
          <span className="bg-[#C41E3A] text-white text-sm font-bold px-3 py-1 rounded-full shadow-sm">
            {totalItems} 份
          </span>
        )}
      </div>

      <div className={`
        flex-1 overflow-y-auto px-5 py-2 lg:p-5 space-y-3 lg:space-y-4 bg-[#FAFAFA]
        ${isMobileOpen ? 'h-[60vh]' : 'h-0 lg:h-auto hidden lg:block'}
      `}>
        {isEmpty ? (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-60 py-12 lg:py-8">
            <span className="text-6xl mb-4 grayscale">🍽️</span>
            <p className="text-lg font-bold text-[#5C504D]">餐盘空空如也</p>
            <p className="text-sm text-[#8C7D7A] mt-1">快去左侧挑选美味的菜品吧</p>
          </div>
        ) : (
          items.map((item) => {
            const nut = calculateRecipeNutrition(item.recipe).perServing;
            return (
              <div key={item.recipe.id} className="bg-white rounded-2xl p-4 shadow-sm border border-[#F2EAE5] flex flex-col gap-3 group hover:border-[#FADCD9] transition-colors">
                <div className="flex justify-between items-start gap-2">
                  <h4 className="font-bold text-[#2D2422] text-base leading-snug line-clamp-2 pr-2">
                    {item.recipe.name}
                  </h4>
                  <button 
                    onClick={() => onRemove(item.recipe.id)}
                    className="text-[#C5B8B6] hover:text-[#C41E3A] transition-colors p-1 -m-1 opacity-0 group-hover:opacity-100 lg:opacity-0"
                    title="移除"
                  >
                    <TrashIcon size={16} strokeWidth={2.5} />
                  </button>
                </div>
                
                <div className="flex items-end justify-between mt-auto">
                  <div className="flex flex-col">
                    <span className="text-lg font-black text-[#C41E3A] tracking-tight">
                      {Math.round(nut.calories * item.quantity)}<span className="text-xs font-medium text-[#7A6B68] ml-1">千卡</span>
                    </span>
                  </div>
                  
                  <div className="flex items-center bg-[#FFF8F0] rounded-full border border-[#F2EAE5] overflow-hidden shadow-inner">
                    <button 
                      onClick={() => onUpdateQuantity(item.recipe.id, -1)}
                      className="p-2 text-[#C41E3A] hover:bg-[#FADCD9] transition-colors active:bg-[#F5C2BC]"
                    >
                      <MinusIcon size={14} strokeWidth={3} />
                    </button>
                    <span className="w-8 text-center font-bold text-[#2D2422] text-sm">
                      {item.quantity}
                    </span>
                    <button 
                      onClick={() => onUpdateQuantity(item.recipe.id, 1)}
                      className="p-2 text-[#C41E3A] hover:bg-[#FADCD9] transition-colors active:bg-[#F5C2BC]"
                    >
                      <PlusIcon size={14} strokeWidth={3} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <NutritionSummary totalNutrition={totalNutrition} isVisible={!isEmpty && (isMobileOpen || true)} />
    </div>
  );
}

interface NutritionSummaryProps {
  totalNutrition: { calories: number; protein: number; fat: number; carbs: number };
  isVisible: boolean;
}

function NutritionSummary({ totalNutrition, isVisible }: NutritionSummaryProps) {
  if (!isVisible) return null;

  const totalMacros = totalNutrition.protein + totalNutrition.fat + totalNutrition.carbs || 1;
  const pPct = (totalNutrition.protein / totalMacros) * 100;
  const fPct = (totalNutrition.fat / totalMacros) * 100;
  const cPct = (totalNutrition.carbs / totalMacros) * 100;

  // Daily target references (rough avg)
  const targetCalories = 2000;
  const calPct = Math.min((totalNutrition.calories / targetCalories) * 100, 100);

  return (
    <div className="p-5 lg:p-5 bg-white border-t border-[#F2EAE5] rounded-b-3xl shrink-0">
      <div className="flex items-baseline justify-between mb-4">
        <span className="text-sm font-bold text-[#5C504D]">总计营养</span>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl lg:text-4xl font-black text-[#C41E3A] tracking-tighter">
            {Math.round(totalNutrition.calories)}
          </span>
          <span className="text-sm font-medium text-[#7A6B68]">/ 2000 千卡</span>
        </div>
      </div>
      
      {/* Calories Progress */}
      <div className="h-2.5 w-full bg-[#FFF8F0] rounded-full overflow-hidden mb-5 shadow-inner">
        <div 
          className={`h-full rounded-full transition-all duration-700 ease-out ${calPct > 100 ? 'bg-[#C41E3A]' : 'bg-gradient-to-r from-[#D4A853] to-[#E5A93D]'}`}
          style={{ width: `${calPct}%` }}
        ></div>
      </div>

      {/* Macros */}
      <div className="grid grid-cols-3 gap-3">
        <MacroCard label="蛋白质" value={totalNutrition.protein} color="bg-[#E5A93D]" />
        <MacroCard label="脂肪" value={totalNutrition.fat} color="bg-[#E06D53]" />
        <MacroCard label="碳水" value={totalNutrition.carbs} color="bg-[#5C8984]" />
      </div>

      {/* Visual Macro Bar */}
      <div className="mt-3 flex h-2 w-full rounded-full overflow-hidden opacity-90 shadow-inner">
        <div style={{ width: `${pPct}%` }} className="bg-[#E5A93D] transition-all duration-500" title={`蛋白 ${pPct.toFixed(1)}%`}></div>
        <div style={{ width: `${fPct}%` }} className="bg-[#E06D53] transition-all duration-500" title={`脂肪 ${fPct.toFixed(1)}%`}></div>
        <div style={{ width: `${cPct}%` }} className="bg-[#5C8984] transition-all duration-500" title={`碳水 ${cPct.toFixed(1)}%`}></div>
      </div>
    </div>
  );
}

function MacroCard({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="bg-[#FAFAFA] rounded-xl p-2.5 flex flex-col items-center justify-center border border-[#F2EAE5]">
      <div className="flex items-center gap-1.5 mb-1">
        <div className={`w-2 h-2 rounded-full ${color}`}></div>
        <span className="text-xs font-bold text-[#7A6B68]">{label}</span>
      </div>
      <span className="text-sm font-black text-[#2D2422]">
        {value.toFixed(1)}<span className="text-[10px] font-medium text-[#A0938F] ml-0.5">g</span>
      </span>
    </div>
  );
}
