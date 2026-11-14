import React, { useEffect, useRef, useState } from 'react';

interface FadeUpGridProps {
  children: React.ReactNode[];
  className?: string;
  columns?: number;
}

/**
 * Fade-Up Grid animation from Cadence (https://cadence.rubenstom.com/animations/fade-up-grid/)
 * Each card fades and rises in (24px upward drift, 0.7s duration on cubic-bezier(0.22, 1, 0.36, 1))
 * as it enters viewport with a 0.1s stagger per column to walk each row left-to-right.
 */
export const FadeUpGrid: React.FC<FadeUpGridProps> = ({
  children,
  className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6',
  columns = 3,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleIndices, setVisibleIndices] = useState<Set<number>>(new Set());

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const cards = el.querySelectorAll('[data-fade-card]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            setVisibleIndices((prev) => {
              const updated = new Set(prev);
              updated.add(index);
              return updated;
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [children.length]);

  return (
    <div ref={containerRef} className={className}>
      {children.map((child, index) => {
        const isVisible = visibleIndices.has(index);
        const colIndex = index % columns;
        const delayMs = colIndex * 100; // 0.1s stagger per column from Cadence

        return (
          <div
            key={index}
            data-fade-card
            data-index={index}
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0px)' : 'translateY(24px)',
              transition: `opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 700ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
            }}
          >
            {child}
          </div>
        );
      })}
    </div>
  );
};
