import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';

export interface SanctuarySpace {
  id: string;
  leftTitle: string;
  rightTitle: string;
  leftSubline: string;
  rightSubline: string;
  leftDesc?: string;
  rightDesc?: string;
  image: string;
}

interface PanelWipesProps {
  spaces?: SanctuarySpace[];
  className?: string;
}

const DEFAULT_SPACES: SanctuarySpace[] = [
  {
    id: 'space-1',
    leftTitle: 'THE TEAK',
    rightTitle: 'LOUNGE',
    leftSubline: '01 · WELCOME & ARRIVAL',
    rightSubline: 'CHILLED HERBAL INFUSION',
    leftDesc: 'Step into serene teak daybeds and soft filtered daylight before your ritual.',
    rightDesc: 'Chilled pandan tea and organic cold towels to gently settle your senses.',
    image: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1672125532/Re%20Day%20Spa%20Website/slider-3_zdptvp.jpg',
  },
  {
    id: 'space-2',
    leftTitle: 'FLORAL FOOT',
    rightTitle: 'RITUAL',
    leftSubline: '02 · PURIFICATION',
    rightSubline: 'SEA SALTS & PETALS',
    leftDesc: 'Warm Balinese foot bath with hand-harvested Kusamba sea salts.',
    rightDesc: 'Fresh rose petals and lemongrass scrub to cleanse travel fatigue.',
    image: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1771991780/Re%20Day%20Spa%20Website/feet-wash_bchl3v.jpg',
  },
  {
    id: 'space-3',
    leftTitle: 'BALINESE',
    rightTitle: 'SUITE',
    leftSubline: '03 · DEEP RESTORATION',
    rightSubline: 'WARM COCONUT OIL',
    leftDesc: 'Private sanctuary acoustic suites crafted with natural limestone.',
    rightDesc: 'Therapeutic pressure tailored by skilled therapists to melt away tension.',
    image: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1771991780/Re%20Day%20Spa%20Website/back-massage_zaazym.jpg',
  },
  {
    id: 'space-4',
    leftTitle: 'ORGANIC',
    rightTitle: 'BOTANICALS',
    leftSubline: '04 · NOURISHMENT',
    rightSubline: 'FRESH SPICE BLENDS',
    leftDesc: 'Locally grown volcanic coffee, clove, and cinnamon skin scrubs.',
    rightDesc: 'Restores skin vitality with virgin cold-pressed coconut oil finish.',
    image: 'https://res.cloudinary.com/dnnrll6sl/image/upload/v1790822211/Re%20Day%20Spa%20Website/hand-applying-scrub_xblexh.jpg',
  },
];

/**
 * Cadence Panel Wipes (https://cadence.rubenstom.com/animations/panel-wipes/)
 * A pinned, scroll-scrubbed project carousel.
 * Every project after the first is a full-screen colour panel carrying its photo;
 * during its transition the panel is revealed from the bottom edge upward (clip-path: inset(var(--reveal) 0 0 0)),
 * while the left and right title columns push up one screen height, so the next title rises with the wipe.
 *
 * Driven by Lenis smooth scrolling with Cadence soft snapping (140ms debounce, 0.7s easeOutCubic).
 */
export const PanelWipes: React.FC<PanelWipesProps> = ({
  spaces = DEFAULT_SPACES,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<(HTMLDivElement | null)[]>([]);
  const colLRef = useRef<HTMLDivElement>(null);
  const colRRef = useRef<HTMLDivElement>(null);
  const firstImgRef = useRef<HTMLImageElement>(null);

  const [activeDot, setActiveDot] = useState(0);

  const N = spaces.length;
  const VH_PER_UNIT = 180; // vh per project transition from Cadence CONFIG

  useEffect(() => {
    const container = containerRef.current;
    const stage = stageRef.current;
    if (!container || !stage) return;

    // Check prefers-reduced-motion
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Initialize Lenis for smooth scroll
    let lenis: Lenis | null = null;
    let rafId: number | null = null;

    if (!reduceMotion) {
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 1,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const computeLayout = () => {
      const slot = stage.offsetHeight || window.innerHeight;
      stage.style.setProperty('--slot', `${slot}px`);

      const firstImg = firstImgRef.current;
      const w = firstImg ? firstImg.offsetWidth : Math.min(window.innerHeight * 0.495, window.innerWidth * 0.4);
      const h = firstImg ? firstImg.offsetHeight : window.innerHeight * 0.66;
      const cw = window.innerWidth;

      if (cw < 768) {
        // Narrow screens: centred in bands above and below photo
        const y = (h / 2 + slot / 2) / 2;
        stage.style.setProperty('--sx', '0px');
        stage.style.setProperty('--sy-l', `${-y}px`);
        stage.style.setProperty('--sy-r', `${y}px`);
      } else {
        // Desktop: centred in margin between photo edge and viewport edge
        const x = (w / 2 + cw / 2) / 2;
        stage.style.setProperty('--sx', `${x}px`);
        stage.style.setProperty('--sy-l', '0px');
        stage.style.setProperty('--sy-r', '0px');
      }
    };

    computeLayout();

    const updateScroll = () => {
      const rect = container.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;

      if (scrollableDistance <= 0) return;

      // When container top reaches 0, pinning starts
      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / scrollableDistance));
      const projProgress = progress * (N - 1);

      // Update active dot
      const currentDot = Math.min(N - 1, Math.round(projProgress));
      setActiveDot((prev) => (prev !== currentDot ? currentDot : prev));

      const slot = stage.offsetHeight || window.innerHeight;
      const colY = -(projProgress * slot);

      // 1. Title columns continuous vertical push via direct transform
      if (colLRef.current) colLRef.current.style.transform = `translateY(${colY}px)`;
      if (colRRef.current) colRRef.current.style.transform = `translateY(${colY}px)`;

      // 2. Panel wipes: reveal each panel bottom -> top during its transition
      panelsRef.current.forEach((panel, i) => {
        if (!panel) return;
        const transitionProgress = Math.max(0, Math.min(1, projProgress - i));
        const reveal = (1 - transitionProgress) * 100;
        panel.style.setProperty('--reveal', `${reveal}%`);
      });
    };

    let queued = false;
    const onScrollOrRaf = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        updateScroll();
      });
    };

    // Cadence Soft Snap Implementation: settles onto nearest space once scroll stops
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const snapDuration = 0.7; // seconds
    const snapDelay = 140; // ms

    let snapTimer: ReturnType<typeof setTimeout> | null = null;

    const trySnap = () => {
      if (!lenis || !container) return;
      const rect = container.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const currentScroll = -rect.top;
      // Only snap if actively inside the pinned section
      if (currentScroll < -20 || currentScroll > scrollableDistance + 20) return;

      const p = Math.max(0, Math.min(1, currentScroll / scrollableDistance));
      const projectProgresses = spaces.map((_, k) => k / (N - 1));

      let nearest = projectProgresses[0];
      for (const pp of projectProgresses) {
        if (Math.abs(pp - p) < Math.abs(nearest - p)) nearest = pp;
      }

      const targetScrollInContainer = nearest * scrollableDistance;
      const targetWindowScroll = window.scrollY + rect.top + targetScrollInContainer;

      if (Math.abs(targetWindowScroll - window.scrollY) < 2) return; // already aligned

      lenis.scrollTo(targetWindowScroll, {
        duration: snapDuration,
        easing: easeOutCubic,
      });
    };

    const handleScrollWithSnap = () => {
      onScrollOrRaf();
      if (snapTimer) clearTimeout(snapTimer);
      snapTimer = setTimeout(trySnap, snapDelay);
    };

    if (lenis) {
      lenis.on('scroll', handleScrollWithSnap);
    }
    window.addEventListener('scroll', handleScrollWithSnap, { passive: true });
    window.addEventListener('resize', () => {
      computeLayout();
      onScrollOrRaf();
    });

    onScrollOrRaf();

    return () => {
      if (snapTimer) clearTimeout(snapTimer);
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) {
        lenis.destroy();
      }
      window.removeEventListener('scroll', handleScrollWithSnap);
    };
  }, [N, spaces]);

  // Alternating panel backgrounds from Cadence CONFIG: #FFFFFF / #EFEFEF
  const panelColors = ['#FFFFFF', '#EFEFEF', '#FFFFFF', '#EFEFEF'];

  return (
    <div
      ref={containerRef}
      className={`pw select-none ${className}`}
      style={{
        height: `${(N - 1) * VH_PER_UNIT}vh`,
      }}
    >
      <div ref={stageRef} className="pw-stage">
        {/* Project 1 Base Stage */}
        <div className="pw-base">
          <img
            ref={firstImgRef}
            src={spaces[0].image}
            alt={spaces[0].rightTitle}
            className="pw-img"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Panels 2..N: Revealed bottom -> top via clip-path */}
        <div className="pw-panels">
          {spaces.slice(1).map((space, idx) => {
            const panelNum = idx + 1;
            return (
              <div
                key={space.id}
                ref={(el) => {
                  panelsRef.current[idx] = el;
                }}
                className="pw-panel"
                style={{
                  background: panelColors[panelNum % panelColors.length],
                  zIndex: panelNum,
                }}
              >
                <img
                  src={space.image}
                  alt={space.rightTitle}
                  className="pw-img"
                  referrerPolicy="no-referrer"
                />
              </div>
            );
          })}
        </div>

        {/* Title Layer: Left and Right Columns */}
        <div className="pw-title">
          {/* Left Side */}
          <div className="pw-side pw-side--left">
            <div ref={colLRef} className="pw-col">
              {spaces.map((space, i) => (
                <div key={`left-${space.id}`} className="pw-cell" style={{ ['--i' as string]: i }}>
                  <div className="pw-word">{space.leftTitle}</div>
                  <div className="pw-sub">{space.leftSubline}</div>
                  {space.leftDesc && <div className="pw-desc">{space.leftDesc}</div>}
                </div>
              ))}
            </div>
          </div>

          {/* Right Side */}
          <div className="pw-side pw-side--right">
            <div ref={colRRef} className="pw-col">
              {spaces.map((space, i) => (
                <div key={`right-${space.id}`} className="pw-cell" style={{ ['--i' as string]: i }}>
                  <div className="pw-word">{space.rightTitle}</div>
                  <div className="pw-sub">{space.rightSubline}</div>
                  {space.rightDesc && <div className="pw-desc">{space.rightDesc}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Space Indicator Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-30">
          {spaces.map((_, dotIdx) => (
            <div
              key={dotIdx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeDot === dotIdx ? 'w-6 bg-[#3C5A4F]' : 'w-1.5 bg-stone-300'
              }`}
            />
          ))}
        </div>
      </div>

      <style>{`
        .pw {
          position: relative;
          width: 100%;
        }

        .pw .pw-stage {
          --img-w: min(49.5vh, 40vw);
          position: sticky;
          top: 0;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          background: #fff;
        }

        @media (max-width: 767px) {
          .pw .pw-stage {
            --img-w: min(72vw, 42vh);
          }
          .pw .pw-base {
            z-index: 25;
          }
          .pw .pw-panels {
            z-index: 26;
          }
          .pw .pw-title {
            z-index: 10;
          }
        }

        .pw .pw-base {
          position: absolute;
          inset: 0;
          z-index: 2;
        }

        .pw .pw-img {
          position: absolute;
          left: 50%;
          top: 50%;
          width: var(--img-w);
          max-width: none;
          aspect-ratio: 3 / 4;
          height: auto;
          object-fit: cover;
          border-radius: 6px;
          transform: translate(-50%, -50%);
          user-select: none;
          -webkit-user-drag: none;
          box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.15);
        }

        .pw .pw-panels {
          position: absolute;
          inset: 0;
          z-index: 3;
        }

        .pw .pw-panel {
          position: absolute;
          inset: 0;
          clip-path: inset(var(--reveal, 100%) 0 0 0);
          will-change: clip-path;
        }

        .pw .pw-title {
          position: absolute;
          inset: 0;
          z-index: 20;
          pointer-events: none;
        }

        .pw .pw-side {
          position: absolute;
          left: 50%;
          top: 50%;
        }

        .pw .pw-side--left {
          transform: translate(calc(-1 * var(--sx, 0px)), var(--sy-l, 0px));
        }

        .pw .pw-side--right {
          transform: translate(var(--sx, 0px), var(--sy-r, 0px));
        }

        .pw .pw-col {
          position: absolute;
          left: 0;
          top: 0;
          will-change: transform;
        }

        .pw .pw-cell {
          position: absolute;
          left: 0;
          top: 0;
          text-align: center;
          transform: translate(-50%, -50%) translateY(calc(var(--i) * var(--slot, 100vh)));
        }

        .pw .pw-word {
          font-size: clamp(1.1rem, 1.6vw, 1.7rem);
          font-weight: 500;
          line-height: 1.1;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          white-space: nowrap;
          color: #1F332C;
        }

        .pw .pw-sub {
          margin-top: 0.5em;
          font-size: clamp(0.72rem, 0.9vw, 0.9rem);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #5E8577;
          font-weight: 600;
          white-space: nowrap;
        }

        .pw .pw-desc {
          margin-top: 0.75em;
          max-width: 250px;
          font-size: clamp(0.78rem, 0.88vw, 0.92rem);
          line-height: 1.5;
          color: #57534E;
          font-weight: 300;
          margin-left: auto;
          margin-right: auto;
        }

        @media (max-width: 767px) {
          .pw .pw-desc {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};
