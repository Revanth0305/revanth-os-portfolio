import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, CheckCircle2 } from 'lucide-react';
import { useReducedMotion } from '../hooks/useMediaPrefs';

interface BootStripProps {
  systemCount: number;
  syncedLabel: string;
}

export function BootStrip({ systemCount, syncedLabel }: BootStripProps) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(!reduced);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      return;
    }
    const t1 = window.setTimeout(() => setStage(1), 280);
    const t2 = window.setTimeout(() => setStage(2), 560);
    const t3 = window.setTimeout(() => setVisible(false), 950);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onClick={() => setVisible(false)}
          className="fixed inset-x-0 top-0 z-50 cursor-pointer border-b border-cyan-500/25 bg-[#07090d]/95 backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 font-mono text-[11px] text-slate-300">
            <div className="flex items-center gap-2.5 truncate">
              <Terminal className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
              <span className="font-semibold text-cyan-300">REVANTH.OS</span>
              <span className="text-slate-600">//</span>
              <span className="truncate">
                {stage === 0 && 'Initializing control plane…'}
                {stage === 1 && `${systemCount} deployed systems indexed · topology mounted`}
                {stage >= 2 && (
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" /> Telemetry synced ({syncedLabel})
                  </span>
                )}
              </span>
            </div>
            <span className="hidden shrink-0 text-[10px] uppercase tracking-wider text-slate-500 sm:inline">
              click to skip
            </span>
          </div>
          <div className="h-[2px] w-full bg-slate-800/80">
            <div className="animate-boot-progress h-full w-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
