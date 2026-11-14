import React, { useEffect, useRef } from 'react';

interface ScrollTextRevealProps {
  paragraphs: string[];
  className?: string;
  litColor?: string;
  dimColor?: string;
}

/**
 * Cadence Scroll Text Reveal (https://cadence.rubenstom.com/animations/scroll-text-reveal/)
 * A passage of text lights up character by character, from light grey to dark in
 * reading order, as it scrolls up the screen. The lit point follows the scroll position,
 * so scrolling back dims the text again.
 *
 * Exact Cadence Values:
 * - START: 2/3 * innerHeight -> reveal begins when text top reaches 2/3 down viewport
 * - END: 1/3 * innerHeight   -> text is fully lit when its bottom reaches 1/3 down viewport
 * - .str-char color: rgb(0 0 0 / 0.16) dim, #1F332C lit; transition 120ms linear
 * - .str padding: 75vh clamp(16px, 2.5vw, 32px) 80vh
 * - Font size: clamp(22px, 2vw + 2px, 30px), line-height 1.7, max-w-[900px]
 */
export const ScrollTextReveal: React.FC<ScrollTextRevealProps> = ({
  paragraphs,
  className = '',
  litColor = '#1F332C',
  dimColor = 'rgb(0 0 0 / 0.16)',
}) => {
  const blockRef = useRef<HTMLDivElement>(null);

  // Normalize paragraphs for consistent character indexing
  const cleanParagraphs = paragraphs.map((p) => p.replace(/\s+/g, ' ').trim());

  useEffect(() => {
    const block = blockRef.current;
    if (!block) return;

    const chars = Array.from(block.querySelectorAll<HTMLElement>('.str-char'));
    if (chars.length === 0) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      chars.forEach((span) => span.classList.add('is-lit'));
      return;
    }

    const START_FACTOR = 2 / 3; // reveal starts when the text top reaches 2/3 down the viewport
    const END_FACTOR = 1 / 3;   // fully revealed when the text bottom reaches 1/3 down the viewport

    let lit = 0;

    const update = () => {
      if (!block) return;
      const startLine = window.innerHeight * START_FACTOR;
      const endLine = window.innerHeight * END_FACTOR;
      const rect = block.getBoundingClientRect();
      const top = rect.top;
      const height = rect.height;
      const bottom = top + height;

      let progress = 0;
      if (top >= startLine) {
        // Block top has not entered the 2/3 viewport line: 0% lit
        progress = 0;
      } else if (bottom <= endLine) {
        // Block bottom has reached or passed above the 1/3 viewport line: 100% lit
        progress = 1;
      } else {
        // In between: linear mapping across the entire passage travel
        const travel = startLine - endLine + height;
        progress = travel > 0 ? (startLine - top) / travel : 0;
        progress = Math.min(Math.max(progress, 0), 1);
      }

      const target = Math.round(progress * chars.length);

      // Only touch the characters that change state
      while (lit < target && lit < chars.length) {
        chars[lit++].classList.add('is-lit');
      }
      while (lit > target && lit > 0) {
        chars[--lit].classList.remove('is-lit');
      }
    };

    let rafId: number;
    let isActive = true;

    const loop = () => {
      if (!isActive) return;
      update();
      rafId = requestAnimationFrame(loop);
    };

    // Immediate initial sync and start continuous rAF loop
    update();
    rafId = requestAnimationFrame(loop);

    return () => {
      isActive = false;
      cancelAnimationFrame(rafId);
    };
  }, [paragraphs]);

  return (
    <section className={`str select-none ${className}`}>
      {/* 
        The .str-text block is measured directly by getBoundingClientRect(), 
        matching Cadence source code exactly.
      */}
      <div ref={blockRef} className="str-text">
        {cleanParagraphs.map((paragraphText, pIdx) => (
          <p key={pIdx} className="str-para">
            {/* Plain copy read by screen readers */}
            <span className="visually-hidden">{paragraphText}</span>

            {/* Character-by-character visual reveal in reading order */}
            <span aria-hidden="true" className="str-visual">
              {Array.from(paragraphText).map((char, cIdx) => (
                <span key={cIdx} className="str-char">
                  {char}
                </span>
              ))}
            </span>
          </p>
        ))}
      </div>

      <style>{`
        .str {
          padding: clamp(2rem, 4vh, 3.5rem) clamp(16px, 2.5vw, 32px) clamp(5rem, 10vh, 8rem);
          width: 100%;
        }

        .str-text {
          max-width: 900px;
          margin: 0 auto;
          font-size: clamp(22px, 2vw + 2px, 30px);
          line-height: 1.7;
          font-weight: 400;
        }

        .str-text p {
          margin: 0;
        }

        .str-text p + p {
          margin-top: 1.1em;
        }

        .str-char {
          color: ${dimColor};
          transition: color 120ms linear;
        }

        .str-char.is-lit {
          color: ${litColor} !important;
        }

        .visually-hidden {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0 0 0 0);
          clip-path: inset(50%);
          white-space: nowrap;
        }

        @media (prefers-reduced-motion: reduce) {
          .str-char {
            transition: none !important;
            color: ${litColor} !important;
          }
        }
      `}</style>
    </section>
  );
};
