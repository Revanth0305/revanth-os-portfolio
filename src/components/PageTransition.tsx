import { motion, AnimatePresence } from 'framer-motion';

interface PageTransitionProps {
  label: string | null;
}

/**
 * Smooth curved-edge transition overlay when navigating between Home / Work / About.
 */
export function PageTransition({ label }: PageTransitionProps) {
  return (
    <AnimatePresence>
      {label && (
        <motion.div
          key={label}
          aria-hidden="true"
          initial={{ y: '110%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-115%' }}
          transition={{ duration: 0.44, ease: [0.76, 0, 0.24, 1] }}
          className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-[#1c1d20] text-white"
        >
          {/* Curved top edge */}
          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            className="absolute -top-[98px] left-0 h-[100px] w-full"
          >
            <path d="M0,100 L1440,100 L1440,80 Q720,-20 0,80 Z" fill="#1c1d20" />
          </svg>

          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-white" />
            <span className="font-display text-[34px] font-medium tracking-[-0.025em] sm:text-[46px]">
              {label}
            </span>
          </div>

          {/* Curved bottom edge */}
          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            className="absolute -bottom-[98px] left-0 h-[100px] w-full"
          >
            <path d="M0,0 L1440,0 L1440,20 Q720,120 0,20 Z" fill="#1c1d20" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
