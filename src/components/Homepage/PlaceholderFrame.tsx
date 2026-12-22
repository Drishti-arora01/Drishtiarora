import { motion } from 'framer-motion';
import type { PlaceholderSlot } from '../../data/homepage';
import { soundEngine } from '../../utils/soundEngine';

interface PlaceholderFrameProps {
  slot: PlaceholderSlot;
  className?: string;
  rotate?: number;
  showTape?: boolean;
  tapeSide?: 'top' | 'left' | 'right';
  priority?: boolean;
  sizeLabel?: string;
}

export function PlaceholderFrame({
  slot,
  className = '',
  rotate = 0,
  showTape = false,
  tapeSide = 'top',
  priority = false,
  sizeLabel,
}: PlaceholderFrameProps) {
  const handleClick = () => {
    soundEngine.unlock();
    soundEngine.play('flick');
  };

  // Once Drishti sets `slot.src` in src/data/homepage.ts, render her real image seamlessly!
  if (slot.src) {
    return (
      <motion.figure
        className={`placeholder-frame is-filled ${slot.cutoutMode ? 'is-cutout' : ''} ${className}`}
        style={{ aspectRatio: slot.cutoutMode ? undefined : slot.aspectRatio, rotate }}
        whileHover={{ scale: 1.025, rotate: rotate + (rotate >= 0 ? 1.2 : -1.2) }}
        transition={{ type: 'spring', stiffness: 360, damping: 24 }}
        onClick={handleClick}
      >
        {showTape && <span className={`tape-strip tape-${tapeSide}`} aria-hidden="true" />}
        <img
          src={slot.src}
          alt={slot.alt}
          loading="eager"
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          className="placeholder-real-img"
        />
        {slot.note && (
          <figcaption
            className={`placeholder-note ${
              slot.noteStyle === 'editorial' ? 'is-editorial-note' : ''
            }`}
          >
            {slot.note}
          </figcaption>
        )}
      </motion.figure>
    );
  }

  return (
    <motion.figure
      className={`placeholder-frame is-empty ${className}`}
      style={{
        aspectRatio: slot.aspectRatio,
        rotate,
        ['--slot-accent' as string]: slot.accent,
      }}
      whileHover={{ y: -4, rotate: rotate + (rotate >= 0 ? 1.4 : -1.4) }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 380, damping: 26 }}
      onClick={handleClick}
      tabIndex={0}
      role="img"
      aria-label={`${slot.label}: ${slot.alt}`}
    >
      {showTape && <span className={`tape-strip tape-${tapeSide}`} aria-hidden="true" />}

      {/* Minimal crop/registration corner marks */}
      <span className="crop-mark tl" aria-hidden="true" />
      <span className="crop-mark tr" aria-hidden="true" />
      <span className="crop-mark bl" aria-hidden="true" />
      <span className="crop-mark br" aria-hidden="true" />

      <div className="placeholder-inner">
        <span className="placeholder-accent-dot" aria-hidden="true" />
        <span className="placeholder-code-label">{slot.label}</span>
        <span className="placeholder-sublabel">{sizeLabel || slot.sublabel}</span>
        <span className="placeholder-hint">{slot.fileHint}</span>
      </div>

      {slot.note && (
        <figcaption className="placeholder-hand-caption">{slot.note}</figcaption>
      )}
    </motion.figure>
  );
}
