import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  INTRO_HEADING,
  INTRO_PARAGRAPHS,
  PLACEHOLDER_SLOTS,
  VISUAL_ASSETS,
} from '../../data/homepage';
import { soundEngine } from '../../utils/soundEngine';
import { PlaceholderFrame } from './PlaceholderFrame';

const CHAR_DELAY_MS = 22;
const PUNCTUATION_PAUSE_MS = 120;
const PARAGRAPH_PAUSE_MS = 460;

export function Introduction() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInViewRef = useRef(false);
  const [isInView, setIsInView] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [activeParaIdx, setActiveParaIdx] = useState(0);
  const [typedLengths, setTypedLengths] = useState<number[]>(() =>
    INTRO_PARAGRAPHS.map(() => 0)
  );
  const [finished, setFinished] = useState(false);
  const [runId, setRunId] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Detect reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setTypedLengths(INTRO_PARAGRAPHS.map((p) => p.length));
        setActiveParaIdx(INTRO_PARAGRAPHS.length);
        setFinished(true);
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Track live viewport visibility and immediately silence typewriter audio on exit
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const updateVisibility = (visible: boolean) => {
      if (isInViewRef.current === visible) return;
      isInViewRef.current = visible;
      setIsInView(visible);
      if (visible && !reducedMotion) {
        setHasStarted(true);
      } else if (!visible) {
        soundEngine.stopTypewriter();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        updateVisibility(entry.isIntersecting && entry.intersectionRatio > 0.02);
      },
      { threshold: [0, 0.02, 0.25] }
    );
    observer.observe(node);

    // Fast scroll guard so rapid wheel/scrollbar jumps stop audio on the same tick
    const handleScrollCheck = () => {
      const rect = node.getBoundingClientRect();
      const visible = rect.bottom > 0 && rect.top < window.innerHeight;
      if (!visible && isInViewRef.current) {
        updateVisibility(false);
      }
    };
    window.addEventListener('scroll', handleScrollCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollCheck);
      soundEngine.stopTypewriter();
    };
  }, [reducedMotion]);

  // Sequential character-by-character typing loop synchronized with audio (only while in view)
  useEffect(() => {
    if (!hasStarted || !isInView || reducedMotion || finished) return;
    if (activeParaIdx >= INTRO_PARAGRAPHS.length) return;

    const fullText = INTRO_PARAGRAPHS[activeParaIdx];
    const currentLen = typedLengths[activeParaIdx];

    if (currentLen >= fullText.length) {
      // Paragraph completed -> subtle carriage return bell, pause, advance to next
      if (isInViewRef.current) {
        soundEngine.play('typeReturn');
      }
      const timer = window.setTimeout(() => {
        if (!isInViewRef.current) return;
        const nextIdx = activeParaIdx + 1;
        setActiveParaIdx(nextIdx);
        if (nextIdx >= INTRO_PARAGRAPHS.length) {
          setFinished(true);
        }
      }, PARAGRAPH_PAUSE_MS);
      return () => window.clearTimeout(timer);
    }

    const nextChar = fullText[currentLen];
    const delay =
      nextChar === '.' || nextChar === ',' || nextChar === '—' || nextChar === ':'
        ? PUNCTUATION_PAUSE_MS
        : CHAR_DELAY_MS;

    const timer = window.setTimeout(() => {
      if (!isInViewRef.current) return;
      if (nextChar.trim().length > 0) {
        soundEngine.playTypeKey();
      }
      setTypedLengths((prev) => {
        const copy = [...prev];
        copy[activeParaIdx] = currentLen + 1;
        return copy;
      });
    }, delay);

    return () => window.clearTimeout(timer);
  }, [hasStarted, isInView, reducedMotion, finished, activeParaIdx, typedLengths, runId]);

  const handleReplay = () => {
    soundEngine.unlock();
    soundEngine.play('typeReturn');
    setTypedLengths(INTRO_PARAGRAPHS.map(() => 0));
    setActiveParaIdx(0);
    setFinished(false);
    setHasStarted(true);
    setRunId((n) => n + 1);
  };

  const handleSkip = () => {
    soundEngine.unlock();
    soundEngine.play('soft');
    setTypedLengths(INTRO_PARAGRAPHS.map((p) => p.length));
    setActiveParaIdx(INTRO_PARAGRAPHS.length);
    setFinished(true);
    setHasStarted(true);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="intro-section"
      aria-labelledby="intro-heading"
    >
      <div className="intro-grid">
        {/* Left column: Secondary personal photo + red-orange mechanical typewriter cutout */}
        <div className="intro-visual-col">
          <div className="intro-typewriter-wrap">
            <motion.button
              id="typewriter-replay-obj"
              type="button"
              className="object-cutout-btn typewriter-btn"
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleReplay}
              aria-label="Vintage orange typewriter — click to replay introduction typing"
              data-cursor="PRESS"
            >
              <img
                src={VISUAL_ASSETS.typewriter}
                alt="Vintage red-orange portable mechanical typewriter with blank paper sheet"
                className="typewriter-img"
                loading="lazy"
              />
            </motion.button>
            <span className="intro-hand-arrow" aria-hidden="true">
              tap typewriter to re-type ↗
            </span>
          </div>

          <div className="intro-secondary-photo">
            <PlaceholderFrame
              slot={PLACEHOLDER_SLOTS.secondaryPhoto}
              rotate={-3}
              showTape
              tapeSide="left"
            />
          </div>
        </div>

        {/* Right column: Editorial heading + sequential typewriter paragraphs */}
        <div className="intro-copy-col">
          <div className="section-eyebrow">
            <span className="eyebrow-index">00 /</span>
            <span className="eyebrow-text">quick intro (no buzzwords)</span>
          </div>

          <h2 id="intro-heading" className="intro-heading">
            <span className="intro-heading-bold">{INTRO_HEADING.lead}</span>{' '}
            <span className="intro-heading-serif">{INTRO_HEADING.serif}</span>
          </h2>

          {/* Full accessible text preserved for screen readers & SEO */}
          <div className="sr-only">
            {INTRO_PARAGRAPHS.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Live visual typewriter output */}
          <div className="typewriter-sheet" aria-hidden="true">
            {INTRO_PARAGRAPHS.map((paragraph, idx) => {
              const revealed = paragraph.slice(0, typedLengths[idx]);
              const isCurrent = hasStarted && !finished && idx === activeParaIdx;
              const isEmpty = revealed.length === 0 && !isCurrent;

              return (
                <p
                  key={idx}
                  className={`typewriter-para ${isEmpty ? 'is-waiting' : ''} ${
                    idx === 0 ? 'is-lead' : ''
                  }`}
                >
                  {revealed}
                  {isCurrent && <span className="typewriter-caret" />}
                </p>
              );
            })}
          </div>

          <div className="typewriter-controls">
            <button
              id="intro-replay-btn"
              type="button"
              className="editorial-chip-btn"
              onClick={handleReplay}
            >
              ↺ replay typing
            </button>
            {!finished && (
              <button
                id="intro-skip-btn"
                type="button"
                className="editorial-chip-btn is-subtle"
                onClick={handleSkip}
              >
                show all →
              </button>
            )}
            <span className="typewriter-status">
              {finished
                ? 'typed · carriage returned'
                : hasStarted
                ? 'typing live...'
                : 'scroll triggered'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
