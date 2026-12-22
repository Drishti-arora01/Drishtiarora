import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { HERO_CTA, HERO_STICKERS, PLACEHOLDER_SLOTS, VISUAL_ASSETS } from '../../data/homepage';
import { soundEngine } from '../../utils/soundEngine';
import { PlaceholderFrame } from './PlaceholderFrame';
import { StickerLayer } from './StickerLayer';

interface HeroProps {
  onOpenTerms: () => void;
}

export function Hero({ onOpenTerms }: HeroProps) {
  const stageRef = useRef<HTMLElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24 });

  // Subtle spatial depth shift on hero objects (never overwhelming the headline)
  const keycapX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const keycapY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const bottleX = useTransform(smoothX, [-1, 1], [10, -10]);
  const bottleY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const chairRotate = useTransform(smoothX, [-1, 1], [-4, 4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const bounceSound = (sound: 'pop' | 'mechanical' | 'flick' | 'shutter') => {
    soundEngine.unlock();
    soundEngine.play(sound);
  };

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    bounceSound('mechanical');
    document.querySelector(HERO_CTA.targetHref)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      ref={stageRef}
      className="hero-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Homepage hero poster"
    >
      {/* Interactive draggable stickers layered across desktop canvas */}
      <StickerLayer stickers={HERO_STICKERS} />

      {/* Top-Left: Prominent Personal Portrait */}
      <motion.div
        className="hero-slot-portrait"
        initial={{ opacity: 0, y: 20, rotate: -2.5 }}
        animate={{ opacity: 1, y: 0, rotate: -2.5 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <PlaceholderFrame
          slot={PLACEHOLDER_SLOTS.mainPortrait}
          rotate={0}
          showTape
          tapeSide="top"
          priority
        />
      </motion.div>

      {/* Center: Oversized Editorial Poster Headline with Integrated Object Cutout */}
      <div className="hero-headline-wrap">
        <h1 className="hero-headline">
          <span className="headline-line line-top">the archive</span>

          <span className="headline-line line-object" aria-hidden="false">
            <span className="headline-paren">(</span>
            <motion.button
              id="hero-chair-object"
              type="button"
              className="headline-inline-object"
              style={{ rotate: chairRotate }}
              whileHover={{ scale: 1.09, y: -4 }}
              whileTap={{ scale: 0.92, rotate: -6 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              onClick={() => bounceSound('shutter')}
              aria-label="Interactive cobalt folding chair with zines and disposable camera"
              data-cursor="PRESS"
            >
              <img
                src={VISUAL_ASSETS.headlineChair}
                alt="Cobalt blue folding chair stacked with colorful zines and a disposable film camera"
                className="headline-object-img"
              />
            </motion.button>
            <span className="headline-paren">)</span>
          </span>

          <span className="headline-line line-mid">
            <span className="headline-serif-word">of</span> all the
          </span>

          <span className="headline-line line-random">
            random sh
            <button
              id="hero-asterisk-btn"
              type="button"
              className="asterisk-trigger headline-asterisk"
              onClick={() => {
                bounceSound('pop');
                onOpenTerms();
              }}
              aria-label="Open Terms and Conditions of Knowing Drishti"
              data-cursor="PRESS"
            >
              *
            </button>
            t
          </span>

          <span className="headline-line line-bottom">i do.</span>
        </h1>

        <p className="hero-micro-caption">
          <span className="micro-dot" aria-hidden="true" />
          an ongoing personal archive by <strong>Drishti Arora</strong>
          <span className="micro-hand"> (click literally anything)</span>
        </p>

        <div className="hero-cta-wrap">
          <motion.a
            id="hero-hiring-cta"
            href={HERO_CTA.targetHref}
            className="hero-hiring-btn"
            whileHover={{ y: -2, scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCtaClick}
            data-cursor="PRESS"
          >
            {HERO_CTA.buttonText}
          </motion.a>
          <span className="hero-cta-support">{HERO_CTA.supportingText}</span>
        </div>
      </div>

      {/* Bottom-Left: Translucent Orange Smiley Keycap Cutout */}
      <motion.div
        className="hero-object-keycap"
        style={{ x: keycapX, y: keycapY }}
        initial={{ opacity: 0, scale: 0.85, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.14 }}
      >
        <motion.button
          id="hero-keycap-btn"
          type="button"
          className="object-cutout-btn keycap-pedestal"
          whileHover={{ scale: 1.09, rotate: -8 }}
          whileTap={{ scale: 0.84, y: 8 }}
          transition={{ type: 'spring', stiffness: 460, damping: 18 }}
          onClick={() => bounceSound('mechanical')}
          aria-label="Interactive translucent orange smiley keycap"
          data-cursor="PRESS"
        >
          <img
            src={VISUAL_ASSETS.keycapOrange}
            alt="Translucent tangerine orange mechanical keycap with etched smiley face"
            className="object-img"
          />
          <span className="keycap-caption">clack clack ↗</span>
        </motion.button>
      </motion.div>

      {/* Top-Right: Bold Editorial Vermilion Bracket + Project Image Placeholder */}
      <motion.div
        className="hero-slot-project"
        initial={{ opacity: 0, y: 24, rotate: 2 }}
        animate={{ opacity: 1, y: 0, rotate: 2 }}
        transition={{ duration: 0.65, delay: 0.1 }}
      >
        <div className="project-frame-wrap">
          <div className="vermilion-accent-block" aria-hidden="true" />
          <PlaceholderFrame
            slot={PLACEHOLDER_SLOTS.heroProject}
            rotate={0}
            className="hero-project-card"
          />
        </div>
        <div className="hero-ticket-float">
          <motion.button
            id="hero-ticket-btn"
            type="button"
            className="object-cutout-btn"
            whileHover={{ rotate: -3, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => bounceSound('flick')}
            aria-label="Archive 01 vintage yellow ticket stub"
            data-cursor="PRESS"
          >
            <img
              src={VISUAL_ASSETS.ticketArchive}
              alt="Marigold yellow perforated ticket stub reading Archive 01"
              className="ticket-img"
            />
          </motion.button>
        </div>
      </motion.div>

      {/* Bottom-Right: Cold Brew Doodle Bottle Cutout */}
      <motion.div
        className="hero-object-bottle"
        style={{ x: bottleX, y: bottleY }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.18 }}
      >
        <motion.button
          id="hero-bottle-btn"
          type="button"
          className="object-cutout-btn bottle-wrap"
          whileHover={{ rotate: 6, scale: 1.05 }}
          whileTap={{ scale: 0.93 }}
          transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          onClick={() => bounceSound('pop')}
          aria-label="Cold brew bottle with cobalt blue marker smiley"
          data-cursor="PRESS"
        >
          <img
            src={VISUAL_ASSETS.coldBrew}
            alt="Cold brew glass bottle with hand-drawn cobalt smiley face label"
            className="bottle-img"
          />
          <span className="hero-hand-note note-bottle" aria-hidden="true">
            fuel for late nights
          </span>
        </motion.button>
      </motion.div>

      {/* Subtle scroll cue arrow drawn with inline SVG stroke */}
      <a
        href="#about"
        className="hero-scroll-cue"
        onClick={(e) => {
          e.preventDefault();
          soundEngine.unlock();
          soundEngine.play('soft');
          document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="scroll-cue-text">keep scrolling</span>
        <svg width="26" height="28" viewBox="0 0 26 28" fill="none" aria-hidden="true">
          <path
            d="M13 2C12.2 9.5 13.8 17 13 25M13 25L6 18.5M13 25L20 18.5"
            stroke="#0D0D0D"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </section>
  );
}
