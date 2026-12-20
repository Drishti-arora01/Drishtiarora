import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { soundEngine } from './utils/soundEngine';
import { CustomCursor } from './components/Homepage/CustomCursor';
import { Navigation } from './components/Homepage/Navigation';
import { Hero } from './components/Homepage/Hero';
import { Introduction } from './components/Homepage/Introduction';
import { Statistics } from './components/Homepage/Statistics';
import { ArchiveFooter } from './components/Homepage/ArchiveFooter';

export function App() {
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="page-shell">
        <CustomCursor />
        <Navigation />
        <main id="main-content" className="page-main">
          <Hero />
          <Introduction />
          <Statistics />
          <ArchiveFooter />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
