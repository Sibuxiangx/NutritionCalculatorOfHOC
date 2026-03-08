import { categories } from '../data/recipes';

interface CategoryTabsProps {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export function CategoryTabs({ selectedCategory, onSelectCategory }: CategoryTabsProps) {
  return (
    <div className="w-full overflow-x-auto pb-4 mb-6 hide-scrollbar">
      <div className="flex gap-2 sm:gap-3 px-1 w-max">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`
                flex-none px-4 py-2.5 rounded-full flex items-center gap-2 text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap
                ${isActive 
                  ? 'bg-[#C41E3A] text-white shadow-md shadow-[#C41E3A]/20 scale-105' 
                  : 'bg-white text-[#5C504D] hover:bg-[#FFF2F0] hover:text-[#C41E3A] border border-[#E8DFD8]'}
              `}
            >
              <span className="text-lg leading-none">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
