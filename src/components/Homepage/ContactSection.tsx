import { motion } from 'framer-motion';
import { CONTACT_SECTION, SITE_META } from '../../data/homepage';
import { soundEngine } from '../../utils/soundEngine';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="contact-inner">
        <div className="contact-copy">
          <div className="section-eyebrow">
            <span className="eyebrow-index">04 /</span>
            <span className="eyebrow-text">hire me, fund something, or say hi</span>
          </div>
          <h2 id="contact-heading" className="contact-heading">
            {CONTACT_SECTION.headingLead}{' '}
            <span className="contact-heading-serif">{CONTACT_SECTION.headingSerif}</span>
          </h2>
          <p className="contact-intro">{CONTACT_SECTION.intro}</p>

          <div className="contact-primary-actions">
            <motion.a
              id="contact-cal-btn"
              href={CONTACT_SECTION.calLink}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-primary-btn"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                soundEngine.unlock();
                soundEngine.play('mechanical');
              }}
              data-cursor="PRESS"
            >
              book a call on cal.com ↗
            </motion.a>
            <a
              href={`mailto:${SITE_META.email}`}
              className="contact-email-chip"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.play('soft');
              }}
            >
              {SITE_META.email}
            </a>
          </div>
        </div>

        <div className="contact-links-grid" aria-label="Social and booking links">
          {CONTACT_SECTION.socials.map((item) => (
            <motion.a
              key={item.id}
              id={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-row-link"
              style={{ ['--social-accent' as string]: item.accent }}
              whileHover={{ x: 4 }}
              onClick={() => {
                soundEngine.unlock();
                soundEngine.play('soft');
              }}
            >
              <span className="social-label">{item.label}</span>
              <span className="social-handle">{item.handle} ↗</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
