import { motion } from 'framer-motion';
import { PLACEHOLDER_SLOTS, SITE_META, VISUAL_ASSETS } from '../../data/homepage';
import { soundEngine } from '../../utils/soundEngine';
import { ContactSection } from './ContactSection';
import { PlaceholderFrame } from './PlaceholderFrame';

interface ArchiveFooterProps {
  onOpenTerms: () => void;
}

export function ArchiveFooter({ onOpenTerms }: ArchiveFooterProps) {
  const scrollToTop = () => {
    soundEngine.unlock();
    soundEngine.play('mechanical');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Open Archive Scrapbook Gallery (more section) */}
      <section
        id="archive"
        className="archive-strip-section"
        aria-labelledby="archive-heading"
      >
        <div className="archive-strip-head">
          <div className="section-eyebrow">
            <span className="eyebrow-index">03 /</span>
            <span className="eyebrow-text">from the camera roll</span>
          </div>
          <div className="archive-heading-row">
            <h2 id="archive-heading" className="archive-heading">
              more pages coming{' '}
              <span className="archive-heading-serif">as the archive grows.</span>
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
              data-cursor="PRESS"
              loading="lazy"
            />
          </div>
          <p className="archive-strip-sub">
            homepage only for now. the rest of the archive drops stage by stage, and every frame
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

        {/* Cohesive 3-photo collection (UNICEF YuWaah grouped with 2 companion snapshots) */}
        <div className="archive-trio-block" aria-label="Three-photo life and event strip">
          <div className="archive-trio-head">
            <span className="band-eyebrow">03b / rooms, calls & set builds</span>
            <span className="band-hand-note">a three-part snapshot collection</span>
          </div>
          <div className="archive-trio-grid">
            <div className="trio-slot-1">
              <PlaceholderFrame
                slot={PLACEHOLDER_SLOTS.unicefGroup1}
                rotate={-1.8}
                showTape
                tapeSide="top"
              />
            </div>
            <div className="trio-slot-2">
              <PlaceholderFrame
                slot={PLACEHOLDER_SLOTS.unicefGroup2}
                rotate={1.5}
                showTape
                tapeSide="left"
              />
            </div>
            <div className="trio-slot-3">
              <PlaceholderFrame
                slot={PLACEHOLDER_SLOTS.unicefGroup3}
                rotate={-1.1}
                showTape
                tapeSide="right"
              />
            </div>
          </div>
        </div>

        <p className="archive-closing-line">
          <span className="closing-serif">{SITE_META.philosophy}</span>
        </p>
      </section>

      <ContactSection />

      {/* Ultra-minimal editorial edge-to-edge footer */}
      <footer className="site-footer" role="contentinfo">
        <div className="footer-inner">
          <span className="footer-item footer-brand">
            © {SITE_META.year} drishti arora
            <button
              id="footer-asterisk-btn"
              type="button"
              className="asterisk-trigger footer-asterisk"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.play('pop');
                onOpenTerms();
              }}
              aria-label="Open Terms and Conditions of Knowing Drishti"
              data-cursor="PRESS"
            >
              *
            </button>
          </span>
          <a
            href={`mailto:${SITE_META.email}`}
            className="footer-item footer-link"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.play('soft');
            }}
          >
            {SITE_META.email}
          </a>
          <span className="footer-item footer-meta">{SITE_META.location}</span>
          <button
            id="back-to-top-btn"
            type="button"
            className="footer-item footer-top-btn"
            onClick={scrollToTop}
          >
            back to top ↑
          </button>
        </div>
      </footer>
    </>
  );
}
