import React, { useEffect, useRef, useState, useCallback } from 'react';

export interface WordPushItem {
  word: string;
  beats: number;
}

interface WordPushProps {
  lead?: string;
  items?: WordPushItem[];
  className?: string;
  subtitle?: string;
}

const DEFAULT_ITEMS_EN: WordPushItem[] = [
  { word: 'quiet', beats: 2 },
  { word: 'rhythm', beats: 2 },
  { word: 'timing', beats: 1 },
  { word: 'light', beats: 1 },
  { word: 'patience', beats: 2 },
  { word: 'serenity', beats: 2 },
  { word: 'restraint', beats: 1 },
  { word: 'breath', beats: 1 },
  { word: 'direction', beats: 2 },
  { word: 'care', beats: 2 },
];

/**
 * Cadence Word Push (https://cadence.rubenstom.com/animations/word-push/)
 * A headline whose last word is pushed down and out as the next drops in, on a steady 120 BPM beat.
 *
 * Rules:
 * - 120 BPM grid (1 beat = 500ms)
 * - Push: 600ms, cubic-bezier(0.22, 1, 0.36, 1), +/-100% of line-height
 * - Slot locked to widest word so the lead phrase NEVER shifts horizontally
 * - Intro: lead drops in, first word drops 70ms later
 * - Outro: last word holds 2.5 beats (1250ms), then lead + word push down and out together
 * - Loop: 900ms empty stage, then restart
 * - Stage click: instant restart with timer cleanup
 */
export const WordPush: React.FC<WordPushProps> = ({
  lead = 'RE is',
  items = DEFAULT_ITEMS_EN,
  className = '',
  subtitle,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const timeoutsRef = useRef<number[]>([]);

  // Layout sizing state
  const [fontSize, setFontSize] = useState<number>(72);
  const [slotWidth, setSlotWidth] = useState<number>(240);

  // Animation state
  // leadState: 'hidden' | 'in' | 'out'
  const [leadState, setLeadState] = useState<'hidden' | 'in' | 'out'>('hidden');
  // Current visible word
  const [currentWord, setCurrentWord] = useState<string>('');
  // Outgoing word during push
  const [outgoingWord, setOutgoingWord] = useState<string | null>(null);
  // Is word dropping into slot
  const [wordIn, setWordIn] = useState<boolean>(false);
  // Screen reader polite announcement
  const [srText, setSrText] = useState<string>('');

  const clearAllTimeouts = useCallback(() => {
    timeoutsRef.current.forEach((t) => window.clearTimeout(t));
    timeoutsRef.current = [];
  }, []);

  const addTimeout = useCallback((fn: () => void, delayMs: number) => {
    const id = window.setTimeout(fn, delayMs);
    timeoutsRef.current.push(id);
    return id;
  }, []);

  // Measure fonts and lock widest word so lead never shifts
  const computeSizing = useCallback(() => {
    if (!stageRef.current) return;
    const availableWidth = stageRef.current.clientWidth || window.innerWidth;

    // Use offscreen canvas to measure exact text widths in real font
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Measure at baseline 100px
    ctx.font = '500 100px "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif';
    const wordsAt100 = items.map((item) => ctx.measureText(item.word).width);
    const maxWordWidthAt100 = Math.max(...wordsAt100, 100);

    ctx.font = '400 100px "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif';
    const leadWidthAt100 = ctx.measureText(lead).width;

    // Gap between lead and slot is 0.24em (24px at 100px font)
    const gapAt100 = 24;
    const widestLineAt100 = leadWidthAt100 + gapAt100 + maxWordWidthAt100;

    // Sizing formula: min(112, 0.78 * availableWidth / widestLineAt100px * 100)
    const computedSize = Math.max(28, Math.min(112, (0.78 * availableWidth / widestLineAt100) * 100));
    const computedSlotWidth = (maxWordWidthAt100 / 100) * computedSize;

    setFontSize(computedSize);
    setSlotWidth(computedSlotWidth);
  }, [items, lead]);

  useEffect(() => {
    computeSizing();
    let resizeTimer: number;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(computeSizing, 100);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, [computeSizing]);

  // Run the Cadence 120 BPM sequence
  const startSequence = useCallback(() => {
    clearAllTimeouts();

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Reset stage
    setLeadState('hidden');
    setCurrentWord('');
    setOutgoingWord(null);
    setWordIn(false);

    if (prefersReducedMotion) {
      // Reduced motion: lead is static, words swap without push
      setLeadState('in');
      let schedule = 0;
      items.forEach((item, index) => {
        addTimeout(() => {
          setCurrentWord(item.word);
          setSrText(`${lead} ${item.word}`);
        }, schedule);
        schedule += item.beats * 500;
      });
      // Outro and loop after 2.5 beats
      schedule += 1250 + 900;
      addTimeout(startSequence, schedule);
      return;
    }

    // Step 1: Intro - lead drops in (translateY(-100%) -> 0)
    addTimeout(() => {
      setLeadState('in');
    }, 50);

    // Step 2: First word drops in 70ms after lead
    addTimeout(() => {
      const firstItem = items[0];
      setCurrentWord(firstItem.word);
      setOutgoingWord(null);
      setWordIn(true);
      setSrText(`${lead} ${firstItem.word}`);
    }, 120);

    // Step 3: Rhythm schedule for changing words
    // Word 0 holds for items[0].beats * 500ms
    let elapsedMs = 120 + items[0].beats * 500;

    for (let i = 1; i < items.length; i++) {
      const prevItem = items[i - 1];
      const nextItem = items[i];
      const fireAt = elapsedMs;

      addTimeout(() => {
        // Trigger 600ms push
        setOutgoingWord(prevItem.word);
        setCurrentWord(nextItem.word);
        setWordIn(true);
        setSrText(`${lead} ${nextItem.word}`);

        // After push completes (600ms), remove outgoing word
        addTimeout(() => {
          setOutgoingWord(null);
        }, 600);
      }, fireAt);

      elapsedMs += nextItem.beats * 500;
    }

    // Step 4: Outro - last word holds 2.5 beats (1250ms)
    const outroStartMs = elapsedMs + 1250;
    addTimeout(() => {
      // Lead + last word push down and out together over 600ms
      setLeadState('out');
      setWordIn(false);
    }, outroStartMs);

    // Step 5: Pause 900ms of empty stage, then loop
    const restartMs = outroStartMs + 600 + 900;
    addTimeout(() => {
      startSequence();
    }, restartMs);
  }, [addTimeout, clearAllTimeouts, items, lead]);

  // Start sequence on mount or item changes
  useEffect(() => {
    // Wait slightly for fonts to stabilize
    const timer = window.setTimeout(startSequence, 150);
    return () => {
      window.clearTimeout(timer);
      clearAllTimeouts();
    };
  }, [startSequence, clearAllTimeouts]);

  // Handle click to restart immediately
  const handleStageClick = () => {
    startSequence();
  };

  return (
    <div
      ref={stageRef}
      onClick={handleStageClick}
      className={`w-full py-24 sm:py-32 px-6 sm:px-12 bg-[#F8F5EE] border-y border-[#E6DFD1] text-center select-none cursor-pointer overflow-hidden ${className}`}
      title="Click stage to restart animation"
    >
      {/* Screen reader polite announcement */}
      <p className="sr-only" aria-live="polite">
        {srText}
      </p>

      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center">
        {/* Subtle Section Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAE3D2] border border-[#DDD5C0] text-[11px] uppercase tracking-[0.25em] text-[#3C5A4F] font-semibold mb-10">
          <span>✦</span>
          <span>THE PHILOSOPHY OF RE · 120 BPM</span>
          <span>✦</span>
        </div>

        {/* The One-Line Headline (display: flex; white-space: nowrap; centered) */}
        <div
          className="flex items-center justify-center whitespace-nowrap"
          aria-hidden="true"
          style={{
            fontSize: `${fontSize}px`,
            lineHeight: 1.25,
            letterSpacing: '-0.02em',
          }}
        >
          {/* Lead Mask: clip-path inset(0 -2em 0 -0.4em) */}
          <span
            className="inline-block relative overflow-hidden"
            style={{
              height: '1.25em',
              clipPath: 'inset(0 -2em 0 -0.4em)',
              verticalAlign: 'middle',
            }}
          >
            <span
              className="inline-block font-normal text-[#1F332C]"
              style={{
                fontWeight: 400,
                transform:
                  leadState === 'in'
                    ? 'translateY(0%)'
                    : leadState === 'out'
                    ? 'translateY(100%)'
                    : 'translateY(-100%)',
                transition:
                  leadState !== 'hidden'
                    ? 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)'
                    : 'none',
              }}
            >
              {lead}
            </span>
          </span>

          {/* Fixed 0.24em Gap between Lead and Slot */}
          <span style={{ width: '0.24em', display: 'inline-block' }} />

          {/* Word Slot Mask: Locked to widest word so lead never moves */}
          <span
            className="inline-block relative overflow-hidden text-left"
            style={{
              height: '1.25em',
              width: `${slotWidth}px`,
              clipPath: 'inset(0 -2em 0 -0.4em)',
              verticalAlign: 'middle',
            }}
          >
            {/* Outgoing Word (pushing down and out over 600ms) */}
            {outgoingWord && (
              <span
                key={`out-${outgoingWord}`}
                className="absolute left-0 top-0 whitespace-nowrap font-medium text-[#3C5A4F]"
                style={{
                  fontWeight: 500,
                  transform: 'translateY(100%)',
                  transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {outgoingWord}
              </span>
            )}

            {/* Current / Incoming Word (dropping in from -100% to 0% over 600ms) */}
            {currentWord && (
              <span
                key={`in-${currentWord}`}
                className="absolute left-0 top-0 whitespace-nowrap font-medium text-[#1F332C]"
                style={{
                  fontWeight: 500,
                  transform: wordIn ? 'translateY(0%)' : 'translateY(-100%)',
                  transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {currentWord}
              </span>
            )}
          </span>
        </div>

        {/* Narrative Subtitle / Philosophy */}
        {subtitle && (
          <p className="max-w-2xl mx-auto text-stone-600 font-light text-sm sm:text-base leading-relaxed pt-12">
            {subtitle}
          </p>
        )}

        {/* Restart prompt hint */}
        <p className="text-[11px] uppercase tracking-widest text-stone-400 font-light mt-8">
          Click anywhere to restart sequence
        </p>
      </div>
    </div>
  );
};
