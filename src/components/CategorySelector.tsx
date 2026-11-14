import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CategoryDefinition } from '../hooks/useTreatments';

interface CategorySelectorProps {
  categories: CategoryDefinition[];
  selectedCategoryId: string;
  onSelectCategory: (id: string) => void;
  className?: string;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
  className = '',
}) => {
  const { language } = useLanguage();

  return (
    <div className={`w-full mb-8 sm:mb-14 ${className}`}>
      {/* Section Header */}
      <div className="text-center pt-8 pb-3 sm:pt-10 sm:pb-5">
        <p className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#618B7A] font-bold mb-1">
          {language === 'id' ? '✦ KATEGORI PERAWATAN ✦' : '✦ TREATMENT CATEGORIES ✦'}
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#1F332C] font-normal">
          {language === 'id' ? 'Pilih Kategori Perawatan' : 'Browse by Category'}
        </h2>
      </div>

      {/* 7 Illustrated Category Selector Bar */}
      <div className="w-full overflow-x-auto pb-3 pt-2 no-scrollbar px-2 sm:px-4">
        <div className="flex items-center justify-start xl:justify-center min-w-max mx-auto gap-2 sm:gap-3 md:gap-4 lg:gap-6">
          {categories.map((cat) => {
            const isActive = selectedCategoryId === cat.id;
            const label = language === 'id' ? cat.nameId : cat.nameEn;

            if (isActive) {
              // Active State: Vertical Oval Pill matching Figma specs (rounded-[50px], py-6, bg-[#618B7A])
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className="shrink-0 w-[84px] sm:w-[94px] md:w-[102px] py-6 rounded-[50px] bg-[#618B7A] text-white flex flex-col items-center justify-center shadow-lg transition-all duration-300 cursor-pointer focus:outline-none"
                  aria-label={`Selected category ${label}`}
                >
                  <div
                    className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 mb-2 sm:mb-2.5 transition-transform"
                    style={{
                      backgroundColor: '#ffffff',
                      maskImage: `url('${cat.icon}')`,
                      WebkitMaskImage: `url('${cat.icon}')`,
                      maskRepeat: 'no-repeat',
                      WebkitMaskRepeat: 'no-repeat',
                      maskPosition: 'center',
                      WebkitMaskPosition: 'center',
                      maskSize: 'contain',
                      WebkitMaskSize: 'contain',
                    }}
                    aria-hidden="true"
                  />
                  <span className="text-[8.5px] sm:text-[9.5px] md:text-[10px] font-sans font-bold uppercase tracking-wider text-center leading-tight max-w-[76px] sm:max-w-[86px] line-clamp-2 px-1">
                    {label}
                  </span>
                </button>
              );
            }

            // Inactive State: Green SVG Icon with Green Text Below
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className="shrink-0 w-[84px] sm:w-[94px] md:w-[102px] py-6 rounded-[50px] group flex flex-col items-center justify-center transition-all duration-300 cursor-pointer hover:opacity-100 opacity-85 hover:-translate-y-0.5 focus:outline-none"
                aria-label={`Filter by ${label}`}
              >
                <div
                  className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 mb-2 sm:mb-2.5 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: '#618B7A',
                    maskImage: `url('${cat.icon}')`,
                    WebkitMaskImage: `url('${cat.icon}')`,
                    maskRepeat: 'no-repeat',
                    WebkitMaskRepeat: 'no-repeat',
                    maskPosition: 'center',
                    WebkitMaskPosition: 'center',
                    maskSize: 'contain',
                    WebkitMaskSize: 'contain',
                  }}
                  aria-hidden="true"
                />
                <span className="text-[8.5px] sm:text-[9.5px] md:text-[10px] font-sans font-semibold uppercase tracking-wider text-[#618B7A] group-hover:text-[#4A6E62] text-center leading-tight max-w-[76px] sm:max-w-[86px] line-clamp-2 px-1">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Helper Text below illustrations: swipe left and right */}
      <div className="flex items-center justify-center gap-2 mt-2 sm:mt-3 text-stone-500 text-[10.5px] sm:text-xs font-medium tracking-wide">
        <span className="text-[#618B7A] font-bold">←</span>
        <span>
          {language === 'id'
            ? 'Geser ke kiri & kanan untuk melihat semua kategori yang tersedia'
            : 'Swipe left & right to explore all available categories'}
        </span>
        <span className="text-[#618B7A] font-bold">→</span>
      </div>
    </div>
  );
};
