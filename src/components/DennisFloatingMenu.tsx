import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface DennisFloatingMenuProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
  onOpenPalette: () => void;
}

export function DennisFloatingMenu({
  onOpenResume,
  onOpenContact,
  onOpenPalette,
}: DennisFloatingMenuProps) {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <AnimatePresence>
        {(visible || open) && (
          <motion.button
            key="float-btn"
            type="button"
            aria-label={open ? 'Close menu' : 'Open navigation menu'}
            aria-expanded={open}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setOpen((v) => !v)}
            className={`fixed right-5 top-5 z-50 flex h-[56px] w-[56px] cursor-pointer items-center justify-center rounded-full shadow-xl transition-colors duration-200 sm:right-7 sm:top-7 sm:h-[64px] sm:w-[64px] ${
              open ? 'bg-[#455ce9] text-white' : 'bg-[#1c1d20] text-white hover:bg-[#455ce9]'
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-40 flex justify-end" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-[#111111]/45 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-[440px] flex-col justify-between bg-[#1c1d20] px-10 pb-10 pt-24 text-white shadow-2xl sm:px-14"
            >
              <div>
                <p className="border-b border-white/15 pb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                  Navigation
                </p>
                <nav className="mt-6 flex flex-col gap-3">
                  <a
                    href="#top"
                    onClick={() => setOpen(false)}
                    className="font-display text-[38px] font-medium tracking-[-0.03em] text-white transition hover:translate-x-2 hover:text-[#455ce9] sm:text-[44px]"
                  >
                    Home
                  </a>
                  <a
                    href="#work"
                    onClick={() => setOpen(false)}
                    className="font-display text-[38px] font-medium tracking-[-0.03em] text-white transition hover:translate-x-2 hover:text-[#455ce9] sm:text-[44px]"
                  >
                    Work
                  </a>
                  <a
                    href="#about"
                    onClick={() => setOpen(false)}
                    className="font-display text-[38px] font-medium tracking-[-0.03em] text-white transition hover:translate-x-2 hover:text-[#455ce9] sm:text-[44px]"
                  >
                    About
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onOpenResume();
                    }}
                    className="cursor-pointer text-left font-display text-[38px] font-medium tracking-[-0.03em] text-white transition hover:translate-x-2 hover:text-[#455ce9] sm:text-[44px]"
                  >
                    Resume
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onOpenContact();
                    }}
                    className="cursor-pointer text-left font-display text-[38px] font-medium tracking-[-0.03em] text-white transition hover:translate-x-2 hover:text-[#455ce9] sm:text-[44px]"
                  >
                    Contact
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onOpenPalette();
                    }}
                    className="mt-2 cursor-pointer text-left font-mono text-[12px] uppercase tracking-wider text-white/55 transition hover:text-white"
                  >
                    Quick Search (Ctrl+K) →
                  </button>
                </nav>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                  Socials
                </p>
                <div className="mt-3 flex flex-wrap gap-6 text-[14px] text-white/90">
                  <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    GitHub
                  </a>
                  <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    LinkedIn
                  </a>
                  <button type="button" onClick={() => { setOpen(false); onOpenResume(); }} className="cursor-pointer hover:underline">
                    PDF Resume
                  </button>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
