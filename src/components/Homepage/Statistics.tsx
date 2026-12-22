import { motion } from 'framer-motion';
import {
  PLACEHOLDER_SLOTS,
  STAT_GROUPS,
  VISUAL_ASSETS,
  type ProofStat,
} from '../../data/homepage';
import { soundEngine } from '../../utils/soundEngine';
import { PlaceholderFrame } from './PlaceholderFrame';

const SCOPE_LABELS: Record<ProofStat['scopeNote'], string> = {
  personal: 'my direct work',
  network: 'community / network',
  event: 'overall event reach',
  recognition: 'selected',
};

function StatPiece({ stat }: { stat: ProofStat }) {
  return (
    <motion.article
      className={`stat-piece size-${stat.size}`}
      style={{
        ['--stat-accent' as string]: stat.accent,
        rotate: stat.rotation,
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -4, rotate: stat.rotation + (stat.rotation >= 0 ? 0.8 : -0.8) }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      onClick={() => {
        soundEngine.unlock();
        soundEngine.play('soft');
      }}
    >
      <div className="stat-figure-row">
        <span className="stat-figure">{stat.figure}</span>
        <span className={`stat-scope-tag scope-${stat.scopeNote}`}>
          {SCOPE_LABELS[stat.scopeNote]}
        </span>
      </div>
      <p className="stat-label">{stat.label}</p>
      <p className="stat-context">{stat.context}</p>
    </motion.article>
  );
}

export function Statistics() {
  return (
    <section
      id="work"
      className="stats-section"
      aria-labelledby="stats-heading"
    >
      <div className="stats-header">
        <div className="section-eyebrow">
          <span className="eyebrow-index">01 /</span>
          <span className="eyebrow-text">proof I actually do stuff</span>
        </div>
        <h2 id="stats-heading" className="stats-heading">
          receipts, <span className="stats-heading-serif">not vibes.</span>
        </h2>
        <p className="stats-honesty-note">
          quick honesty note: personal results are tagged{' '}
          <span className="inline-tag tag-personal">my direct work</span>, while total
          room/event scale is tagged{' '}
          <span className="inline-tag tag-event">overall event reach</span>. no inflated
          math here.
        </p>
      </div>

      {/* Band 1: Sponsorships & Hackathons + lime floppy disk cutout */}
      <div className="stats-band band-sponsorships">
        <div className="band-label-col">
          <span className="band-eyebrow">{STAT_GROUPS.sponsorships.eyebrow}</span>
          <span className="band-hand-note">{STAT_GROUPS.sponsorships.annotation}</span>
          <motion.button
            type="button"
            className="object-cutout-btn stats-floppy"
            whileHover={{ rotate: 12, scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              soundEngine.unlock();
              soundEngine.play('mechanical');
            }}
            aria-label="Translucent acid-lime floppy disk cutout"
            data-cursor="PRESS"
          >
            <img
              src={VISUAL_ASSETS.floppyLime}
              alt="Y2K translucent acid-lime 3.5-inch floppy disk"
              className="object-img"
            />
          </motion.button>
        </div>

        <div className="band-scatter scatter-sponsorships">
          {STAT_GROUPS.sponsorships.items.map((stat) => (
            <StatPiece key={stat.id} stat={stat} />
          ))}
        </div>
      </div>

      {/* Band 2: Communities & Education + camera cutout */}
      <div className="stats-band band-communities">
        <div className="band-label-col">
          <span className="band-eyebrow">{STAT_GROUPS.communities.eyebrow}</span>
          <span className="band-hand-note">{STAT_GROUPS.communities.annotation}</span>
          <motion.button
            type="button"
            className="object-cutout-btn stats-camera"
            whileHover={{ rotate: -8, scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              soundEngine.unlock();
              soundEngine.play('shutter');
            }}
            aria-label="Vintage 35mm film camera cutout"
            data-cursor="PRESS"
          >
            <img
              src={VISUAL_ASSETS.camera}
              alt="Compact retro silver and black 35mm film camera"
              className="object-img"
            />
          </motion.button>
        </div>

        <div className="band-scatter scatter-communities">
          {STAT_GROUPS.communities.items.map((stat) => (
            <StatPiece key={stat.id} stat={stat} />
          ))}
        </div>
      </div>

      {/* Band 3: Events & Operations (India Innovates + Edge City) */}
      <div className="stats-band band-events">
        <div className="band-label-col">
          <span className="band-eyebrow">{STAT_GROUPS.events.eyebrow}</span>
          <span className="band-hand-note">{STAT_GROUPS.events.annotation}</span>
        </div>

        <div className="band-scatter scatter-events">
          {STAT_GROUPS.events.items.map((stat) => (
            <StatPiece key={stat.id} stat={stat} />
          ))}
          <div className="stats-embedded-photo">
            <PlaceholderFrame
              slot={PLACEHOLDER_SLOTS.eventPhoto}
              rotate={1.6}
              showTape
              tapeSide="top"
            />
          </div>
        </div>
      </div>

      {/* Band 4: Maximally & MFHOP (positioned lower in Experience) */}
      <div className="stats-band band-maximally">
        <div className="band-label-col">
          <span className="band-eyebrow">{STAT_GROUPS.maximally.eyebrow}</span>
          <span className="band-hand-note">{STAT_GROUPS.maximally.annotation}</span>
        </div>

        <div className="band-scatter scatter-maximally">
          {STAT_GROUPS.maximally.items.map((stat) => (
            <StatPiece key={stat.id} stat={stat} />
          ))}
        </div>
      </div>

      {/* Band 5: Achievements & Selected Rooms (includes Taekwondo photo) */}
      <div className="stats-band band-recognition">
        <div className="band-label-col">
          <span className="band-eyebrow">{STAT_GROUPS.recognition.eyebrow}</span>
          <span className="band-hand-note">{STAT_GROUPS.recognition.annotation}</span>
          <div className="recognition-stamp-wrap">
            <motion.img
              src={VISUAL_ASSETS.stampDelhi}
              alt="Archive Delhi 2026 cobalt blue stamp"
              className="recognition-stamp-img"
              whileHover={{ rotate: -14, scale: 1.08 }}
              onClick={() => {
                soundEngine.unlock();
                soundEngine.play('flick');
              }}
              data-cursor="PRESS"
              loading="lazy"
            />
          </div>
        </div>

        <div className="band-scatter scatter-recognition">
          {STAT_GROUPS.recognition.items.map((stat) => (
            <StatPiece key={stat.id} stat={stat} />
          ))}
          <div className="stats-embedded-photo">
            <PlaceholderFrame
              slot={PLACEHOLDER_SLOTS.taekwondoPhoto}
              rotate={-1.8}
              showTape
              tapeSide="left"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
