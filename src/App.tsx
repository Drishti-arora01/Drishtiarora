import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { soundEngine } from './utils/soundEngine';
import { CustomCursor } from './components/Homepage/CustomCursor';
import { Navigation } from './components/Homepage/Navigation';
import { Hero } from './components/Homepage/Hero';
import { Introduction } from './components/Homepage/Introduction';
import { Statistics } from './components/Homepage/Statistics';
import { FunFacts } from './components/Homepage/FunFacts';
import { ArchiveFooter } from './components/Homepage/ArchiveFooter';
import { TermsModal } from './components/Homepage/TermsModal';

export function App() {
  const [termsOpen, setTermsOpen] = useState(false);

  useEffect(() => {
    // Unlock audio engine cleanly on the very first genuine user interaction
    const unlockOnce = () => {
      soundEngine.unlock();
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };

    window.addEventListener('pointerdown', unlockOnce, { passive: true });
    window.addEventListener('keydown', unlockOnce, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
  }, []);

  const openTerms = () => setTermsOpen(true);

  return (
    <MotionConfig reducedMotion="user">
      <div className="page-shell">
        <CustomCursor />
        <Navigation onOpenTerms={openTerms} />
        <main id="main-content" className="page-main">
          <Hero onOpenTerms={openTerms} />
          <Introduction />
          <Statistics />
          <FunFacts />
          <ArchiveFooter onOpenTerms={openTerms} />
        </main>
        <TermsModal open={termsOpen} onClose={() => setTermsOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
