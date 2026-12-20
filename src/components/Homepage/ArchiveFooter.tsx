import { motion } from 'framer-motion';
import { PLACEHOLDER_SLOTS, SITE_META, VISUAL_ASSETS } from '../../data/homepage';
import { soundEngine } from '../../utils/soundEngine';
import { PlaceholderFrame } from './PlaceholderFrame';

export function ArchiveFooter() {
  const scrollToTop = () => {
    soundEngine.unlock();
    soundEngine.play('mechanical');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Open Archive Scrapbook Slots (more section) */}
      <section
        id="archive"
        className="archive-strip-section"
        aria-labelledby="archive-heading"
      >
        <div className="archive-strip-head">
          <div className="section-eyebrow">
            <span className="eyebrow-index">02 /</span>
            <span className="eyebrow-text">open scrapbook slots</span>
          </div>
          <div className="archive-heading-row">
            <h2 id="archive-heading" className="archive-heading">
              more pages coming{' '}
              <span className="archive-heading-serif">whenever i pick the photos.</span>
            </h2>
            <motion.img
              src={VISUAL_ASSETS.flowerVermilion}
              alt="Vermilion risograph flower sticker"
              className="archive-flower-sticker"
              whileHover={{ rotate: 45, scale: 1.12 }}
              onClick={() => {
                soundEngine.unlock();
                soundEngine.play('pop');
              }}
              loading="lazy"
            />
          </div>
          <p className="archive-strip-sub">
            homepage only for now — the rest of the archive drops stage by stage. every frame
            below swaps in from one file: <code>src/data/homepage.ts</code>.
          </p>
        </div>

        <div className="archive-collage-row">
          <div className="archive-slot-a">
            <PlaceholderFrame
              slot={PLACEHOLDER_SLOTS.artworkPhoto}
              rotate={-2.2}
              showTape
              tapeSide="top"
            />
          </div>
          <div className="archive-slot-b">
            <PlaceholderFrame
              slot={PLACEHOLDER_SLOTS.travelPhoto}
              rotate={1.8}
              showTape
              tapeSide="right"
            />
          </div>
          <div className="archive-slot-c">
            <PlaceholderFrame
              slot={PLACEHOLDER_SLOTS.projectSnapshot}
              rotate={-1.2}
              showTape
              tapeSide="left"
            />
          </div>
        </div>

        <p className="archive-closing-line">
          <span className="closing-serif">{SITE_META.philosophy}</span>
        </p>
      </section>

      {/* Ultra-minimal editorial edge-to-edge footer (echoing the reference poster) */}
      <footer className="site-footer" role="contentinfo">
        <div className="footer-inner">
          <span className="footer-item footer-brand">
            © {SITE_META.year} drishti arora<span className="footer-asterisk">*</span>
          </span>
          <a
            href={`mailto:${SITE_META.email}`}
            className="footer-item footer-link"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.play('soft');
            }}
            data-cursor="EMAIL"
          >
            {SITE_META.email}
          </a>
          <span className="footer-item footer-meta">{SITE_META.location}</span>
          <button
            id="back-to-top-btn"
            type="button"
            className="footer-item footer-top-btn"
            onClick={scrollToTop}
            data-cursor="TOP ↑"
          >
            back to top ↑
          </button>
        </div>
      </footer>
    </>
  );
}
