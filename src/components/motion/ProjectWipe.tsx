import React, { useEffect, useRef, useState, useCallback } from 'react';

export interface TestimonialProject {
  id: string;
  quoteTitle: string;
  sections: Array<{
    label: string;
    body: string;
  }>;
  ctaText?: string;
  image: string;
  guestName: string;
  origin: string;
}

interface ProjectWipeProps {
  projects?: TestimonialProject[];
  onCtaClick?: () => void;
  className?: string;
}

const DEFAULT_TESTIMONIALS: TestimonialProject[] = [
  {
    id: 'test-1',
    quoteTitle: '“The best massage I ever had in my life.”',
    sections: [
      {
        label: 'GUEST · ORIGIN',
        body: 'Sun A. · Seoul, South Korea (5.0 Star Verified Review)',
      },
      {
        label: 'TREATMENT BOOKED',
        body: 'Deep Tissue Therapeutic Massage with Bu Yanti · 90 Mins',
      },
      {
        label: 'VERIFIED EXPERIENCE',
        body: '“Yanti massaged with incredible strength, without sharp pain. The studio is impeccably clean, and the staff are attentive and kind.”',
      },
    ],
    ctaText: 'Reserve This Treatment',
    image: '/assets/aistudio/massage-pressure_29b4f99f.png',
    guestName: 'Sun A.',
    origin: 'Seoul, South Korea',
  },
  {
    id: 'test-2',
    quoteTitle: '“So relaxed I slept through pouring rain.”',
    sections: [
      {
        label: 'GUEST · ORIGIN',
        body: 'Miranda R. · Melbourne, Australia (Group of 5)',
      },
      {
        label: 'TREATMENT BOOKED',
        body: 'Balinese Traditional Massage, Foot Spa & Nail Colour · 90 Mins',
      },
      {
        label: 'VERIFIED EXPERIENCE',
        body: '“Made a WhatsApp booking for five for a celebration. Immediate response from reception, refreshing welcoming drinks, and seamless care.”',
      },
    ],
    ctaText: 'Reserve This Treatment',
    image: '/assets/aistudio/sandal-and-bowl-for-feet-wash_a7acf8fb.png',
    guestName: 'Miranda R.',
    origin: 'Melbourne, Australia',
  },
  {
    id: 'test-3',
    quoteTitle: '“An oasis of absolute calm on Petitenget.”',
    sections: [
      {
        label: 'GUEST · ORIGIN',
        body: 'David & Claire M. · London, United Kingdom',
      },
      {
        label: 'TREATMENT BOOKED',
        body: 'Couple Rejuvenation Ritual & Volcanic Coffee Scrub · 120 Mins',
      },
      {
        label: 'VERIFIED EXPERIENCE',
        body: '“Warm virgin coconut oil massage and volcanic scrub melted away all our travel fatigue. Seamless WhatsApp morning reservation.”',
      },
    ],
    ctaText: 'Reserve This Treatment',
    image: '/assets/aistudio/staff-prepare-lounge_aad61c88.png',
    guestName: 'David & Claire M.',
    origin: 'London, United Kingdom',
  },
  {
    id: 'test-4',
    quoteTitle: '“Attention to detail sets RE apart from generic spas.”',
    sections: [
      {
        label: 'GUEST · ORIGIN',
        body: 'Anya & Liam S. · Singapore',
      },
      {
        label: 'TREATMENT BOOKED',
        body: 'Body Revive & Balinese Herbal Scrub · 90 Mins',
      },
      {
        label: 'VERIFIED EXPERIENCE',
        body: '“Therapists take time to ask about pressure and scent preferences. The private warm shower suite and signature herbal tea are unforgettable.”',
      },
    ],
    ctaText: 'Reserve This Treatment',
    image: '/assets/aistudio/reception-smiling_bba3e2fd.png',
    guestName: 'Anya & Liam S.',
    origin: 'Singapore',
  },
];

const SWITCH_EXPAND_MS = 1200;
const SWITCH_HOLD_MS = 167;
const SWITCH_RETRACT_MS = 1533;
const SWITCH_TEXT_IN_DELAY = 60;
const SWITCH_EXPAND_EASE = 'cubic-bezier(0.6, 0, 0.85, 0)';
const SWITCH_RETRACT_EASE = 'cubic-bezier(0.15, 0.85, 0.25, 1)';

/**
 * Cadence Project Wipe (https://cadence.rubenstom.com/animations/project-wipe/)
 * Scoped with pjw- prefixes, natural dynamic height (no 100vh), and relative standard-flow typography.
 */
export const ProjectWipe: React.FC<ProjectWipeProps> = ({
  projects = DEFAULT_TESTIMONIALS,
  onCtaClick,
  className = '',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSwitching, setIsSwitching] = useState(false);
  const [textIn, setTextIn] = useState(true);

  const wipeRef = useRef<HTMLDivElement>(null);
  const isBusyRef = useRef(false);
  const animRef = useRef<Animation | null>(null);

  // Preload images
  useEffect(() => {
    projects.forEach((p) => {
      const img = new Image();
      img.src = p.image;
    });
  }, [projects]);

  const current = projects[currentIndex];

  const switchProject = useCallback(
    (direction: number) => {
      if (isBusyRef.current || !wipeRef.current) return;
      isBusyRef.current = true;
      setIsSwitching(true);

      const wipeEl = wipeRef.current;
      const nextIndex = (currentIndex + direction + projects.length) % projects.length;

      // 1. Instantly trigger text fade-out
      setTextIn(false);

      // Check prefers-reduced-motion
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) {
        setCurrentIndex(nextIndex);
        setTimeout(() => {
          setTextIn(true);
          setIsSwitching(false);
          isBusyRef.current = false;
        }, 50);
        return;
      }

      // 2. Phase A: Card expands / wipe sweeps across the stage over 1200ms
      const origin = direction > 0 ? 'left center' : 'right center';
      wipeEl.style.transformOrigin = origin;

      if (animRef.current) animRef.current.cancel();

      const expandAnim = wipeEl.animate(
        [
          { transform: 'scaleX(0)', opacity: 1 },
          { transform: 'scaleX(1)', opacity: 1 },
        ],
        {
          duration: SWITCH_EXPAND_MS,
          easing: SWITCH_EXPAND_EASE,
          fill: 'forwards',
        }
      );
      animRef.current = expandAnim;

      expandAnim.onfinish = () => {
        // 3. Phase B: Swap project data under full coverage
        setCurrentIndex(nextIndex);

        // 4. Hold at full coverage for 167ms
        setTimeout(() => {
          // 5. Phase C: Retract wipe over 1533ms (reversing direction so it pulls away cleanly)
          const retractOrigin = direction > 0 ? 'right center' : 'left center';
          wipeEl.style.transformOrigin = retractOrigin;

          const retractAnim = wipeEl.animate(
            [
              { transform: 'scaleX(1)', opacity: 1 },
              { transform: 'scaleX(0)', opacity: 1 },
            ],
            {
              duration: SWITCH_RETRACT_MS,
              easing: SWITCH_RETRACT_EASE,
              fill: 'forwards',
            }
          );
          animRef.current = retractAnim;

          // 60ms after retract starts, fade in the new text with Cadence staggered transitions
          setTimeout(() => {
            setTextIn(true);
          }, SWITCH_TEXT_IN_DELAY);

          retractAnim.onfinish = () => {
            setIsSwitching(false);
            isBusyRef.current = false;
            animRef.current = null;
          };
        }, SWITCH_HOLD_MS);
      };
    },
    [currentIndex, projects]
  );

  const handleNext = () => switchProject(1);
  const handlePrev = () => switchProject(-1);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  return (
    <div
      className={`pjw-container w-full bg-[#EFEFEF] py-20 sm:py-28 px-6 sm:px-12 lg:px-20 border-y border-[#DDD5C5] select-none relative ${className}`}
    >
      {/* Top Section Header */}
      <div className="max-w-7xl mx-auto mb-10 pb-6 border-b border-black/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-[0.25em] text-[#5E8577] font-semibold">
            GUEST REFLECTIONS · WHAT THEY SAID
          </span>
        </div>
        <div className="font-mono text-xs text-stone-500 font-medium">
          0{currentIndex + 1} / 0{projects.length}
        </div>
      </div>

      {/* Main Dynamic Stage: natural height governed by content, fully responsive */}
      <div className="pjw-stage relative max-w-7xl mx-auto rounded-3xl overflow-hidden bg-white/80 p-6 sm:p-10 lg:p-12 shadow-sm border border-black/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Column: Editorial Card */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8 relative z-10">
            <div className="space-y-6">
              {/* Large Quote Title: In-flow relative block */}
              <h3
                className={`pjw-title relative font-serif text-2xl sm:text-4xl lg:text-5xl text-[#1F332C] font-normal leading-[1.18] tracking-tight ${
                  textIn ? 'is-in' : 'is-out'
                }`}
              >
                {current.quoteTitle}
              </h3>

              {/* Three Cadence Review Sections */}
              <div className="space-y-4 pt-2">
                {current.sections.map((sec, idx) => (
                  <div
                    key={idx}
                    className={`pjw-section relative pt-3 border-b border-black/10 pb-3 ${
                      textIn ? 'is-in' : 'is-out'
                    }`}
                    style={{
                      transitionDelay: textIn ? `${260 + idx * 120}ms` : '0ms',
                    }}
                  >
                    <span className="pjw-label block text-[11px] font-semibold uppercase text-stone-500 tracking-[0.25em] mb-1">
                      {sec.label}
                    </span>
                    <p className="pjw-body text-sm sm:text-base text-stone-700 leading-relaxed font-light">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Controls: CTA Pill & Prev/Next Navigation */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={onCtaClick}
                className={`pjw-cta relative px-7 py-3.5 rounded-full bg-[#1F332C] hover:bg-[#2D4A3F] text-white text-xs font-semibold tracking-wider uppercase transition-all duration-200 shadow-sm cursor-pointer ${
                  textIn ? 'is-in' : 'is-out'
                }`}
              >
                {current.ctaText || 'Reserve This Treatment'}
              </button>

              <div
                className={`pjw-nav relative flex items-center gap-3 ${
                  textIn ? 'is-in' : 'is-out'
                }`}
              >
                <button
                  onClick={handlePrev}
                  disabled={isSwitching}
                  aria-label="Previous testimonial"
                  className="w-11 h-11 rounded-full bg-white hover:bg-stone-900 text-[#1F332C] hover:text-white border border-stone-300 hover:border-stone-900 flex items-center justify-center text-xl transition-all duration-200 shadow-sm cursor-pointer disabled:opacity-50"
                >
                  ‹
                </button>
                <button
                  onClick={handleNext}
                  disabled={isSwitching}
                  aria-label="Next testimonial"
                  className="w-11 h-11 rounded-full bg-white hover:bg-stone-900 text-[#1F332C] hover:text-white border border-stone-300 hover:border-stone-900 flex items-center justify-center text-xl transition-all duration-200 shadow-sm cursor-pointer disabled:opacity-50"
                >
                  ›
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: 3:4 Portrait Photo */}
          <div className="lg:col-span-5 relative z-10">
            <div className="pjw-image relative rounded-2xl overflow-hidden shadow-xl aspect-[3/4] max-h-[500px] w-full border border-stone-200 bg-stone-100">
              <img
                src={current.image}
                alt={current.guestName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                style={{ objectPosition: '50% 15%' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 text-white pointer-events-none">
                <span className="text-[10px] uppercase tracking-widest text-[#FFD1BA] block mb-1">
                  VERIFIED GUEST REFLECTION
                </span>
                <p className="font-serif text-lg font-light text-white">
                  {current.guestName} · {current.origin}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 
          Cadence Full-Stage Wipe Surface:
          Sweeps across the stage with exact 1200ms expand, 167ms hold, and 1533ms retract
        */}
        <div
          ref={wipeRef}
          className="pjw-wipe absolute inset-0 bg-[#EFEFEF] pointer-events-none z-30"
          style={{
            transform: 'scaleX(0)',
            opacity: 0,
          }}
        />
      </div>

      <style>{`
        /* Staggered text animations matching Cadence constants */
        .pjw-title,
        .pjw-section,
        .pjw-cta,
        .pjw-nav {
          position: relative !important;
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 520ms ease, transform 600ms cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .pjw-title.is-in {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 120ms;
        }

        .pjw-section.is-in {
          opacity: 1;
          transform: translateY(0);
        }

        .pjw-cta.is-in {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 640ms;
        }

        .pjw-nav.is-in {
          opacity: 1;
          transform: translateY(0);
          transition-delay: 760ms;
        }

        /* Fast simultaneous fade-out during switch */
        .pjw-title.is-out,
        .pjw-section.is-out,
        .pjw-cta.is-out,
        .pjw-nav.is-out {
          opacity: 0 !important;
          transform: translateY(10px) !important;
          transition: opacity 240ms ease, transform 280ms cubic-bezier(0.2, 0.7, 0.2, 1) !important;
          transition-delay: 0ms !important;
        }

        @media (prefers-reduced-motion: reduce) {
          .pjw-title,
          .pjw-section,
          .pjw-cta,
          .pjw-nav,
          .pjw-wipe {
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
};
