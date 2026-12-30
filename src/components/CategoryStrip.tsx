import React from 'react';
import { UI_COPY } from '../data/storeData';
import { Category, Language } from '../types/store';
import { ProductArt } from './PharmacyArt';

interface CategoryStripProps {
  categories: Category[];
  lang: Language;
  selectedCategoryId: string | null;
  onSelectCategory: (categoryId: string) => void;
  onViewAll: () => void;
}

export const CategoryStrip: React.FC<CategoryStripProps> = ({
  categories,
  lang,
  selectedCategoryId,
  onSelectCategory,
  onViewAll,
}) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-9 pb-4">
      <div className="flex items-center justify-between gap-4 mb-5">
        <h2 className="text-xl sm:text-2xl font-bold text-[#B54268] tracking-tight">
          {UI_COPY.shopByCategory[lang]}
        </h2>
        <button
          type="button"
          onClick={onViewAll}
          className="px-5 py-2 rounded-full bg-[#331420] text-white text-xs sm:text-sm font-semibold hover:bg-[#B54268] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {UI_COPY.viewAll[lang]}
        </button>
      </div>

      {/* Horizontal scroll carousel on mobile, balanced grid on desktop */}
      <div className="flex lg:grid lg:grid-cols-8 gap-4 sm:gap-5 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory">
        {categories.map((cat) => {
          const isSelected = selectedCategoryId === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className="group flex flex-col items-center shrink-0 w-[112px] sm:w-[132px] lg:w-auto snap-start cursor-pointer focus:outline-none"
            >
              <div
                className={`relative w-[104px] h-[104px] sm:w-[120px] sm:h-[120px] lg:w-[116px] lg:h-[116px] rounded-full bg-[#FAE0E8] p-2.5 shadow-[0_8px_22px_rgba(155,28,44,0.08)] ring-4 transition-all duration-200 overflow-hidden flex items-center justify-center ${
                  isSelected
                    ? 'ring-[#B54268] scale-[1.03]'
                    : 'ring-white group-hover:ring-[#B54268]/35 group-hover:-translate-y-1'
                }`}
              >
                {cat.imageUrl ? (
                  <img
                    src={cat.imageUrl}
                    alt={cat.name[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full"
                  />
                ) : (
                  <ProductArt variant={cat.art} className="w-full h-full" />
                )}
              </div>
              <span
                className={`mt-2.5 text-center text-[11px] sm:text-xs font-semibold leading-snug tracking-wide transition-colors line-clamp-2 ${
                  isSelected ? 'text-[#B54268]' : 'text-neutral-800 group-hover:text-[#B54268]'
                }`}
              >
                {cat.name[lang]}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
