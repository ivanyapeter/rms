import React from 'react';

interface PageHeroHeaderProps {
  title: string;
  subtitle?: string;
  kicker?: string;
  image?: string;
  className?: string;
}

export const PageHeroHeader: React.FC<PageHeroHeaderProps> = ({
  title,
  subtitle,
  kicker,
  image = 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1672125532/Re%20Day%20Spa%20Website/inner-hero_mqo59j.jpg',
  className = '',
}) => {
  return (
    <section
      className={`relative w-full h-[380px] sm:h-[440px] md:h-[480px] overflow-hidden mb-10 md:mb-12 flex items-center justify-center select-none ${className}`}
    >
      {/* Ambient 6s Relaxed Breathing Background Media */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={image}
          alt={title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-102 animate-heroBreathing"
        />
        {/* Layered cinematic gradient fading seamlessly into light background #F8F6F0 */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-[#F8F6F0]" />
        <div className="absolute inset-0 bg-radial-[at_center] from-transparent via-black/10 to-black/50 pointer-events-none" />
      </div>

      {/* Hero Typography: Centered with offset for floating navbar */}
      <div className="relative z-10 text-center text-white px-6 max-w-3xl mx-auto flex flex-col items-center pt-24 sm:pt-28 pb-8">
        {kicker && (
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-[#FFD1BA] font-semibold block mb-2.5 drop-shadow">
            {kicker}
          </span>
        )}
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-white drop-shadow-lg leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-stone-300 text-xs md:text-sm tracking-widest uppercase mt-3 font-light max-w-xl leading-relaxed drop-shadow">
            {subtitle}
          </p>
        )}
      </div>

      <style>{`
        @keyframes heroBreathing {
          0% {
            transform: scale(1.0) translate(0%, 0%);
          }
          45% {
            transform: scale(1.055) translate(-0.4%, -0.3%);
          }
          55% {
            transform: scale(1.055) translate(-0.4%, -0.3%);
          }
          100% {
            transform: scale(1.0) translate(0%, 0%);
          }
        }
        .animate-heroBreathing {
          animation: heroBreathing 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};
