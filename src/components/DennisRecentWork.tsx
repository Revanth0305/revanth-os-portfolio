import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, X } from 'lucide-react';
import { PROJECT_MAP, PROJECTS } from '../data/projects';
import type { Project } from '../types';
import { useReducedMotion } from '../hooks/useMediaPrefs';
import { Magnetic } from './Magnetic';
import type { RouteKey } from './DennisHero';

interface DennisRecentWorkProps {
  onSelectProject: (project: Project) => void;
  onNavigate: (route: RouteKey) => void;
}

function getPreviewPosition(cursor: { x: number; y: number } | null) {
  if (typeof window === 'undefined') {
    return { width: 340, x: 100, y: 120 };
  }
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const width = vw < 640 ? Math.min(250, vw - 40) : vw < 1024 ? 290 : 360;
  const height = Math.round(width * 0.625) + 32;

  if (!cursor || (cursor.x === 0 && cursor.y === 0) || vw < 640) {
    return {
      width,
      x: Math.round((vw - width) / 2),
      y: Math.round(Math.max(24, (vh - height) / 2)),
    };
  }

  let x = cursor.x + 26;
  if (x + width + 16 > vw) {
    x = Math.max(16, cursor.x - width - 26);
  }
  const y = Math.max(16, Math.min(vh - height - 16, cursor.y - height / 2));
  return { width, x: Math.round(x), y: Math.round(y) };
}

export function DennisRecentWork({ onSelectProject, onNavigate }: DennisRecentWorkProps) {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState<Project | null>(null);
  const [pinnedPreview, setPinnedPreview] = useState<Project | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);

  const recent = [
    PROJECT_MAP.fleetwise,
    PROJECT_MAP.dermalens,
    PROJECT_MAP.docuverify,
    PROJECT_MAP['bi-dashboard'],
  ];

  const activePreview = pinnedPreview || hovered;
  const pos = getPreviewPosition(pinnedPreview ? null : cursor);

  useEffect(() => {
    if (!pinnedPreview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPinnedPreview(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pinnedPreview]);

  return (
    <section
      aria-labelledby="recent-work-heading"
      className="bg-white pb-20 sm:pb-28"
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      onMouseLeave={() => setHovered(null)}
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="mb-6 flex items-center justify-between sm:px-4">
          <p
            id="recent-work-heading"
            className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#999d9e]"
          >
            Recent Work
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#999d9e]">
            Hover or tap preview
          </span>
        </div>

        {/* Signature Dennis Snellenberg hairline rows across Desktop, Laptop, Tablet & Mobile */}
        <div className="hairline-t">
          {recent.map((project) => {
            const dimmed = activePreview && activePreview.id !== project.id;
            return (
              <div
                key={project.id}
                onMouseEnter={(e) => {
                  setCursor({ x: e.clientX, y: e.clientY });
                  setHovered(project);
                }}
                onMouseLeave={() => setHovered((cur) => (cur?.id === project.id ? null : cur))}
                className="group hairline-b flex w-full items-center justify-between gap-3 px-2 py-7 transition-opacity duration-300 sm:px-4 sm:py-10 md:py-12 lg:py-14"
                style={{ opacity: dimmed ? 0.36 : 1 }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setPinnedPreview(null);
                    onSelectProject(project);
                  }}
                  onFocus={() => setHovered(project)}
                  onBlur={() => setHovered((cur) => (cur?.id === project.id ? null : cur))}
                  className="flex min-w-0 flex-1 cursor-pointer flex-col items-start gap-2 text-left md:flex-row md:items-center md:justify-between md:gap-8 focus:outline-none focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-[#455ce9]"
                >
                  <span className="font-display text-[26px] font-medium leading-[1.08] tracking-[-0.03em] text-[#1c1d20] transition-transform duration-300 ease-out group-hover:-translate-x-1 md:text-[46px] lg:text-[62px] lg:group-hover:-translate-x-2.5">
                    {project.name}
                  </span>
                  <span className="shrink-0 text-[13.5px] text-[#4f5259] transition-transform duration-300 ease-out md:text-right md:text-[15px] md:group-hover:translate-x-1.5 lg:text-[16px] lg:group-hover:translate-x-2.5">
                    {project.category} ·{' '}
                    <span className="font-mono text-[#1c1d20]">{project.headlineMetric.value}</span>
                  </span>
                </button>

                {/* Touch-friendly preview button on mobile/tablet */}
                <button
                  type="button"
                  aria-label={`Preview ${project.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setPinnedPreview((cur) => (cur?.id === project.id ? null : project));
                  }}
                  className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border transition md:hidden ${
                    pinnedPreview?.id === project.id
                      ? 'border-[#455ce9] bg-[#455ce9] text-white'
                      : 'border-[#1c1d20]/16 bg-white text-[#1c1d20] hover:border-[#455ce9] hover:text-[#455ce9]'
                  }`}
                >
                  <Eye className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Magnetic "More work ⁸" pill → navigates cleanly to #/work (NO duplication on Home!) */}
        <div className="flex justify-center pt-16 sm:pt-20">
          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="inline-flex h-[68px] cursor-pointer items-center justify-center rounded-full border border-[#1c1d20]/18 bg-white px-11 text-[15.5px] font-medium text-[#1c1d20] transition-colors duration-300 ease-out hover:border-[#455ce9] hover:bg-[#455ce9] hover:text-white"
            >
              <span>More work</span>
              <sup className="ml-1 font-mono text-[11px] opacity-60">{PROJECTS.length}</sup>
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Tap-outside dim backdrop only when pinned via mobile/tablet Preview button */}
      <AnimatePresence>
        {pinnedPreview && (
          <motion.div
            key="preview-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPinnedPreview(null)}
            className="fixed inset-0 z-20 bg-[#111111]/30 backdrop-blur-[1px] md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Floating Screenshot Preview across Desktop, Laptop, iPad/Tablet AND Mobile! */}
      <AnimatePresence>
        {activePreview && (
          <motion.div
            key="recent-preview"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: pos.x,
              y: pos.y,
            }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
            transition={
              reduced
                ? { duration: 0.1 }
                : {
                    opacity: { duration: 0.16 },
                    scale: { duration: 0.2 },
                    x: { type: 'spring', stiffness: 320, damping: 30, mass: 0.4 },
                    y: { type: 'spring', stiffness: 320, damping: 30, mass: 0.4 },
                  }
            }
            style={{ width: pos.width }}
            className={`fixed left-0 top-0 z-30 overflow-hidden rounded-[10px] border border-[#e0e0dc] bg-[#f1f1f1] p-3 shadow-[0_28px_60px_-20px_rgba(17,17,17,0.34)] sm:p-3.5 ${
              pinnedPreview ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-white">
              <img
                src={activePreview.screenshot}
                alt={activePreview.screenshotAlt}
                className="h-full w-full object-cover object-top"
              />
              {pinnedPreview ? (
                <>
                  <button
                    type="button"
                    aria-label="Close preview"
                    onClick={() => setPinnedPreview(null)}
                    className="absolute right-2 top-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#1c1d20]/80 text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const p = pinnedPreview;
                      setPinnedPreview(null);
                      onSelectProject(p);
                    }}
                    className="absolute left-1/2 top-1/2 flex h-[64px] w-[64px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#455ce9] text-[12px] font-medium text-white shadow-lg transition hover:scale-105"
                  >
                    View
                  </button>
                </>
              ) : (
                <span className="absolute left-1/2 top-1/2 flex h-[62px] w-[62px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#455ce9] text-[11.5px] font-medium text-white shadow-lg sm:h-[72px] sm:w-[72px] sm:text-[12px]">
                  View
                </span>
              )}
            </div>
            <div className="flex items-center justify-between px-1 pb-0.5 pt-2 text-[11.5px]">
              <span className="truncate pr-2 font-medium text-[#1c1d20]">{activePreview.shortName}</span>
              <span className="shrink-0 font-mono text-[#455ce9]">{activePreview.headlineMetric.value}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
