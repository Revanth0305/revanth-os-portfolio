import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Magnetic } from './Magnetic';
import type { RouteKey } from './DennisHero';

interface DennisFloatingMenuProps {
  route: RouteKey;
  onNavigate: (route: RouteKey) => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
  onOpenPalette: () => void;
}

export function DennisFloatingMenu({
  route,
  onNavigate,
  onOpenResume,
  onOpenContact,
  onOpenPalette,
}: DennisFloatingMenuProps) {
  const [visible, setVisible] = useState(route !== 'home');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (route !== 'home') {
      setVisible(true);
      return;
    }
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.68);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [route]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (target: RouteKey) => {
    setOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <AnimatePresence>
        {(visible || open) && (
          <motion.div
            key="float-btn"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-5 top-5 z-50 sm:right-7 sm:top-7"
          >
            <Magnetic strength={0.3}>
              <button
                type="button"
                aria-label={open ? 'Close menu' : 'Open navigation menu'}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className={`flex h-[56px] w-[56px] cursor-pointer items-center justify-center rounded-full shadow-xl transition-colors duration-300 sm:h-[64px] sm:w-[64px] ${
                  open ? 'bg-[#455ce9] text-white' : 'bg-[#1c1d20] text-white hover:bg-[#455ce9]'
                }`}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </Magnetic>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Curved-left-edge slide-in drawer (Dennis Snellenberg signature!) */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-40 flex justify-end" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-[#111111]/45 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ x: '115%' }}
              animate={{ x: '0%' }}
              exit={{ x: '115%' }}
              transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
              className="relative z-10 flex h-full w-full max-w-[480px] flex-col justify-between bg-[#1c1d20] px-10 pb-10 pt-24 text-white shadow-2xl sm:px-14"
            >
              {/* Curved left edge SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 900"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -left-[98px] top-0 hidden h-full w-[100px] sm:block"
              >
                <path d="M100,0 L100,900 Q-40,450 100,0 Z" fill="#1c1d20" />
              </svg>

              <div>
                <p className="border-b border-white/15 pb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                  Navigation
                </p>
                <nav className="mt-8 flex flex-col gap-3">
                  {(['home', 'work', 'about'] as RouteKey[]).map((key) => {
                    const active = route === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => go(key)}
                        className="group flex cursor-pointer items-center gap-4 text-left font-display text-[40px] font-medium capitalize tracking-[-0.03em] text-white transition-transform duration-200 hover:translate-x-2 hover:text-[#455ce9] sm:text-[46px]"
                      >
                        <span
                          className={`h-2.5 w-2.5 rounded-full bg-white transition-transform duration-200 ${
                            active ? 'scale-100' : 'scale-0 group-hover:scale-100 group-hover:bg-[#455ce9]'
                          }`}
                        />
                        {key}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onOpenResume();
                    }}
                    className="group flex cursor-pointer items-center gap-4 text-left font-display text-[40px] font-medium tracking-[-0.03em] text-white transition-transform duration-200 hover:translate-x-2 hover:text-[#455ce9] sm:text-[46px]"
                  >
                    <span className="h-2.5 w-2.5 scale-0 rounded-full bg-[#455ce9] transition-transform duration-200 group-hover:scale-100" />
                    Resume
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onOpenContact();
                    }}
                    className="group flex cursor-pointer items-center gap-4 text-left font-display text-[40px] font-medium tracking-[-0.03em] text-white transition-transform duration-200 hover:translate-x-2 hover:text-[#455ce9] sm:text-[46px]"
                  >
                    <span className="h-2.5 w-2.5 scale-0 rounded-full bg-[#455ce9] transition-transform duration-200 group-hover:scale-100" />
                    Contact
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onOpenPalette();
                    }}
                    className="mt-4 cursor-pointer pl-7 text-left font-mono text-[11.5px] uppercase tracking-wider text-white/50 transition hover:text-white"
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
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onOpenResume();
                    }}
                    className="cursor-pointer hover:underline"
                  >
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
