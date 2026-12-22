import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TERMS_MODAL_DATA } from '../../data/homepage';
import { soundEngine } from '../../utils/soundEngine';

interface TermsModalProps {
  open: boolean;
  onClose: () => void;
}

export function TermsModal({ open, onClose }: TermsModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundEngine.play('soft');
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const handleClose = () => {
    soundEngine.unlock();
    soundEngine.play('soft');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="terms-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={handleClose}
          role="presentation"
        >
          <motion.div
            id="terms-modal"
            className="terms-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="terms-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 12, rotate: -1 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="terms-top-bar">
              <span className="terms-badge">FINE PRINT *</span>
              <button
                ref={closeBtnRef}
                id="terms-close-btn"
                type="button"
                className="terms-close-btn"
                onClick={handleClose}
                aria-label="Close Terms and Conditions pop-up"
              >
                close ✕
              </button>
            </div>

            <h2 id="terms-modal-title" className="terms-title">
              {TERMS_MODAL_DATA.title}
            </h2>
            <p className="terms-subtitle">{TERMS_MODAL_DATA.subtitle}</p>

            <ol className="terms-list">
              {TERMS_MODAL_DATA.clauses.map((clause, idx) => (
                <li key={idx} className="terms-clause">
                  <span className="terms-clause-num">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{clause}</span>
                </li>
              ))}
            </ol>

            <div className="terms-footer-note">
              <span>by continuing to scroll, you agree to hype responsibly.</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
