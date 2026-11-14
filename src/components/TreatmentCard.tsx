import React from 'react';
import { Treatment } from '../types';

interface TreatmentCardProps {
  treatment: Treatment;
  onSelect: (slug: string) => void;
  onBook?: (treatmentId: string) => void;
  className?: string;
  compact?: boolean;
}

export const TreatmentCard: React.FC<TreatmentCardProps> = ({
  treatment,
  onSelect,
  onBook,
  className = '',
  compact = false,
}) => {
  const heightClass = compact
    ? 'h-52 sm:h-60'
    : 'h-[210px] sm:h-[320px] md:h-[400px]';

  const formattedPrice = treatment.price.toLowerCase().includes('start')
    ? treatment.price
    : `Start from ${treatment.price.replace(/^IDR\s*/i, '')}`;

  return (
    <div
      onClick={() => onSelect(treatment.slug || treatment.id)}
      className={`group relative rounded-xl sm:rounded-2xl overflow-hidden bg-stone-900 border border-stone-200/20 cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col ${heightClass} ${className}`}
    >
      {/* Image Media Container */}
      <div className="relative w-full h-full overflow-hidden">
        <img
          src={treatment.image}
          alt={treatment.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
        />

        {/* Cinematic gradient overlay matching Figma & Reference Design */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/45 to-black/15" />

        {/* Bookmark Favourite Ribbon */}
        {treatment.isFavourite && (
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-[#D66843] text-white text-[7.5px] sm:text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-sm shadow-md flex items-center gap-0.5 sm:gap-1 z-10">
            <span>🔖</span>
            <span>FAVOURITE</span>
          </div>
        )}

        {/* Card Bottom Content */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-4 sm:left-4 sm:right-4 text-white z-10">
          <h3 className="font-serif text-xs sm:text-lg md:text-xl font-normal leading-snug group-hover:text-[#FFD1BA] transition-colors line-clamp-1 sm:line-clamp-2">
            {treatment.title}
          </h3>

          <p className="hidden sm:block text-[11px] sm:text-xs text-white/80 line-clamp-2 mt-1 leading-relaxed font-light">
            {treatment.summary || treatment.description}
          </p>

          <div className="mt-1.5 sm:mt-3 pt-1.5 sm:pt-2.5 border-t border-white/20 flex items-center justify-between gap-1">
            <span className="text-[10px] sm:text-xs md:text-sm font-semibold text-white/95 truncate">
              {formattedPrice}
            </span>

            {onBook && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onBook(treatment.id);
                }}
                className="px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#5E8577] hover:bg-[#4A6E62] text-white text-[9px] sm:text-[11px] font-semibold transition-all hover:scale-105 cursor-pointer shadow shrink-0"
              >
                Book →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
