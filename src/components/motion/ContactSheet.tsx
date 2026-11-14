import React, { useState } from 'react';

export interface ContactStudy {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
}

interface ContactSheetProps {
  studies: ContactStudy[];
  className?: string;
}

/**
 * Contact Sheet animation from Cadence (https://cadence.rubenstom.com/animations/contact-sheet/)
 * 3D perspective stage with converging cards, interactive selection, and smooth study transitions.
 */
export const ContactSheet: React.FC<ContactSheetProps> = ({ studies, className = '' }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!studies.length) return null;

  const currentStudy = studies[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? studies.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === studies.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className={`relative overflow-hidden rounded-3xl bg-[#24362F] text-white p-6 md:p-12 ${className}`}>
      {/* Subtle Ambient Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none z-10" />

      {/* Header Info */}
      <div className="relative z-20 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#B6C9C1] font-medium block mb-2">
            SANCTUARY ATMOSPHERE · RE STUDIO SEMINYAK
          </span>
          <h3 className="font-serif text-3xl md:text-4xl text-white">
            {currentStudy.name}
          </h3>
          <p className="text-stone-300 text-sm md:text-base mt-2 max-w-xl">
            {currentStudy.description}
          </p>
        </div>

        {/* Counter & Controls */}
        <div className="flex items-center gap-3">
          <span className="text-xs tracking-widest text-stone-300 tabular-nums font-mono mr-2">
            0{activeIndex + 1} / 0{studies.length}
          </span>
          <button
            onClick={handlePrev}
            aria-label="Previous scene"
            className="w-10 h-10 rounded-full border border-white/20 hover:border-white flex items-center justify-center transition-colors bg-white/10 hover:bg-white hover:text-[#1F332C]"
          >
            ←
          </button>
          <button
            onClick={handleNext}
            aria-label="Next scene"
            className="w-10 h-10 rounded-full border border-white/20 hover:border-white flex items-center justify-center transition-colors bg-white/10 hover:bg-white hover:text-[#1F332C]"
          >
            →
          </button>
        </div>
      </div>

      {/* 3D Perspective Stage */}
      <div
        className="relative z-20 h-[360px] md:h-[480px] w-full flex items-center justify-center"
        style={{ perspective: '1800px' }}
      >
        {studies.map((study, idx) => {
          const diff = idx - activeIndex;
          let transform = '';
          let opacity = 0.4;
          let zIndex = 1;
          let pointerEvents = 'pointer-events-none';

          if (diff === 0) {
            transform = 'translateX(0%) scale(1) rotateY(0deg)';
            opacity = 1;
            zIndex = 10;
            pointerEvents = 'pointer-events-auto';
          } else if (diff === -1 || (diff > 0 && activeIndex === 0 && idx === studies.length - 1)) {
            transform = 'translateX(-65%) scale(0.82) rotateY(18deg)';
            opacity = 0.55;
            zIndex = 5;
            pointerEvents = 'pointer-events-auto cursor-pointer';
          } else if (diff === 1 || (diff < 0 && activeIndex === studies.length - 1 && idx === 0)) {
            transform = 'translateX(65%) scale(0.82) rotateY(-18deg)';
            opacity = 0.55;
            zIndex = 5;
            pointerEvents = 'pointer-events-auto cursor-pointer';
          } else {
            transform = diff < 0 ? 'translateX(-120%) scale(0.65)' : 'translateX(120%) scale(0.65)';
            opacity = 0;
            zIndex = 0;
          }

          return (
            <div
              key={study.id}
              onClick={() => setActiveIndex(idx)}
              className={`absolute top-0 w-[72%] md:w-[54%] h-full rounded-2xl overflow-hidden shadow-2xl transition-all duration-700 ${pointerEvents}`}
              style={{
                transform,
                opacity,
                zIndex,
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <img
                src={study.image}
                alt={study.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                <span className="font-serif italic text-base">{study.name}</span>
                <span className="bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] tracking-wider uppercase">
                  {study.category}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Thumbnail Bar */}
      <div className="relative z-20 flex justify-center gap-3 mt-8">
        {studies.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            aria-label={`Jump to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === activeIndex ? 'w-10 bg-white' : 'w-2.5 bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
