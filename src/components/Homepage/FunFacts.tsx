import { motion } from 'framer-motion';
import { FUN_FACTS, PLACEHOLDER_SLOTS } from '../../data/homepage';
import { soundEngine } from '../../utils/soundEngine';
import { PlaceholderFrame } from './PlaceholderFrame';

export function FunFacts() {
  return (
    <section
      id="fun-facts"
      className="fun-facts-section"
      aria-labelledby="fun-facts-heading"
    >
      <div className="fun-facts-header">
        <div className="section-eyebrow">
          <span className="eyebrow-index">02 /</span>
          <span className="eyebrow-text">unsolicited lore</span>
        </div>
        <h2 id="fun-facts-heading" className="fun-facts-heading">
          Fun Facts <span className="fun-facts-heading-serif">About Me</span>
        </h2>
        <p className="fun-facts-sub">
          not motivational quotes. just actual observations from living in my brain.
        </p>
      </div>

      <div className="fun-facts-editorial-grid">
        {FUN_FACTS.slice(0, 3).map((fact) => (
          <motion.article
            key={fact.num}
            className={`fun-fact-card span-${fact.span ?? 'normal'}`}
            style={{
              ['--fact-accent' as string]: fact.accent,
              rotate: fact.rotate,
            }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4, rotate: fact.rotate + (fact.rotate >= 0 ? 0.8 : -0.8) }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            onClick={() => {
              soundEngine.unlock();
              soundEngine.play('soft');
            }}
          >
            <div className="fact-top-row">
              <span className="fact-num">{fact.num}.</span>
              <span className="fact-dot" aria-hidden="true" />
            </div>
            <h3 className="fact-title">{fact.title}</h3>
            <p className="fact-body">{fact.body}</p>
          </motion.article>
        ))}

        {/* Editorial photo break: childhood aviator sunglasses */}
        <div className="fun-fact-photo-slot slot-aviators">
          <PlaceholderFrame
            slot={PLACEHOLDER_SLOTS.funFactAviators}
            rotate={-2.5}
            showTape
            tapeSide="top"
          />
        </div>

        {FUN_FACTS.slice(3, 7).map((fact) => (
          <motion.article
            key={fact.num}
            className={`fun-fact-card span-${fact.span ?? 'normal'}`}
            style={{
              ['--fact-accent' as string]: fact.accent,
              rotate: fact.rotate,
            }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4, rotate: fact.rotate + (fact.rotate >= 0 ? 0.8 : -0.8) }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            onClick={() => {
              soundEngine.unlock();
              soundEngine.play('soft');
            }}
          >
            <div className="fact-top-row">
              <span className="fact-num">{fact.num}.</span>
              <span className="fact-dot" aria-hidden="true" />
            </div>
            <h3 className="fact-title">{fact.title}</h3>
            <p className="fact-body">{fact.body}</p>
          </motion.article>
        ))}

        {/* Editorial photo break: cozy cream knit sweater */}
        <div className="fun-fact-photo-slot slot-sweater">
          <PlaceholderFrame
            slot={PLACEHOLDER_SLOTS.funFactSweater}
            rotate={2.1}
            showTape
            tapeSide="right"
          />
        </div>

        {FUN_FACTS.slice(7).map((fact) => (
          <motion.article
            key={fact.num}
            className={`fun-fact-card span-${fact.span ?? 'normal'}`}
            style={{
              ['--fact-accent' as string]: fact.accent,
              rotate: fact.rotate,
            }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4, rotate: fact.rotate + (fact.rotate >= 0 ? 0.8 : -0.8) }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            onClick={() => {
              soundEngine.unlock();
              soundEngine.play('soft');
            }}
          >
            <div className="fact-top-row">
              <span className="fact-num">{fact.num}.</span>
              <span className="fact-dot" aria-hidden="true" />
            </div>
            <h3 className="fact-title">{fact.title}</h3>
            <p className="fact-body">{fact.body}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
