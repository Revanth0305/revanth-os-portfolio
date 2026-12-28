import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../hooks/useMediaPrefs';

const GREETINGS = [
  'Hello',
  'ನಮಸ್ಕಾರ',
  'नमस्ते',
  'Bonjour',
  'Ciao',
  'Hola',
  'Hallo',
];

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(!reduced);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const delay = index === 0 ? 520 : 195;
    if (index < GREETINGS.length - 1) {
      const t = window.setTimeout(() => setIndex((i) => i + 1), delay);
      return () => window.clearTimeout(t);
    }

    const done = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 340);
    return () => window.clearTimeout(done);
  }, [index, reduced, onComplete]);

  useEffect(() => {
    if (!visible) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [visible]);

  const skip = () => {
    setVisible(false);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          onClick={skip}
          initial={{ y: 0 }}
          exit={{ y: '-115%' }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-[#1c1d20] text-white"
        >
          <div className="flex items-center gap-3.5 px-6">
            <span className="h-2.5 w-2.5 rounded-full bg-white" aria-hidden="true" />
            <motion.span
              key={GREETINGS[index]}
              initial={{ opacity: 0.15, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="font-display text-[36px] font-medium tracking-[-0.025em] sm:text-[52px]"
            >
              {GREETINGS[index]}
            </motion.span>
          </div>

          <span className="pointer-events-none absolute bottom-8 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/35">
            Click to skip
          </span>

          {/* Curved bottom curtain edge — Dennis Snellenberg signature */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -bottom-[118px] left-0 h-[120px] w-full"
          >
            <path d="M0,0 L1440,0 L1440,20 Q720,140 0,20 Z" fill="#1c1d20" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
