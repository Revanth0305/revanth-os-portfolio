import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECT_MAP, PROJECTS } from '../data/projects';
import type { Project } from '../types';
import { useReducedMotion } from '../hooks/useMediaPrefs';
import { Magnetic } from './Magnetic';
import type { RouteKey } from './DennisHero';

interface DennisRecentWorkProps {
  onSelectProject: (project: Project) => void;
  onNavigate: (route: RouteKey) => void;
}

export function DennisRecentWork({ onSelectProject, onNavigate }: DennisRecentWorkProps) {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState<Project | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  const recent = [
    PROJECT_MAP.fleetwise,
    PROJECT_MAP.dermalens,
    PROJECT_MAP.docuverify,
    PROJECT_MAP['bi-dashboard'],
  ];

  return (
    <section
      aria-labelledby="recent-work-heading"
      className="bg-white pb-20 sm:pb-28"
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      onMouseLeave={() => setHovered(null)}
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <p
          id="recent-work-heading"
          className="mb-6 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#999d9e] sm:px-4"
        >
          Recent Work
        </p>

        {/* Desktop Oversized Hairline Rows */}
        <div className="hidden md:block">
          <div className="hairline-t">
            {recent.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                onMouseEnter={() => setHovered(project)}
                className="group hairline-b flex w-full cursor-pointer items-center justify-between gap-8 px-4 py-12 text-left transition-opacity duration-300 lg:py-14 focus:outline-none focus-visible:bg-[#fafafa]"
                style={{ opacity: hovered && hovered.id !== project.id ? 0.36 : 1 }}
              >
                <span className="font-display text-[48px] font-medium leading-none tracking-[-0.035em] text-[#1c1d20] transition-transform duration-300 ease-out group-hover:-translate-x-2.5 lg:text-[64px]">
                  {project.name}
                </span>
                <span className="shrink-0 text-right text-[15px] text-[#4f5259] transition-transform duration-300 ease-out group-hover:translate-x-2.5 lg:text-[16px]">
                  {project.category} ·{' '}
                  <span className="font-mono text-[#1c1d20]">{project.headlineMetric.value}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Framed Cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:hidden">
          {recent.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group flex cursor-pointer flex-col text-left"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-[#f1f1f1] p-4">
                <img
                  src={project.screenshot}
                  alt={project.screenshotAlt}
                  className="h-full w-full rounded-[4px] border border-black/5 object-cover object-top shadow-sm"
                />
              </div>
              <div className="pt-4">
                <h3 className="font-display text-[24px] font-medium tracking-[-0.025em] text-[#1c1d20]">
                  {project.name}
                </h3>
                <div className="hairline-t mt-3 flex items-center justify-between pt-2.5 text-[13px] text-[#666970]">
                  <span>{project.category}</span>
                  <span className="font-mono text-[#1c1d20]">{project.headlineMetric.value}</span>
                </div>
              </div>
            </button>
          ))}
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

      {/* Floating Cursor-Following Screenshot Preview */}
      <AnimatePresence>
        {hovered && !reduced && (
          <motion.div
            key="recent-preview"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: cursor.x + 28,
              y: cursor.y - 135,
            }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{
              opacity: { duration: 0.16 },
              scale: { duration: 0.2 },
              x: { type: 'spring', stiffness: 300, damping: 28, mass: 0.4 },
              y: { type: 'spring', stiffness: 300, damping: 28, mass: 0.4 },
            }}
            className="pointer-events-none fixed left-0 top-0 z-30 hidden w-[360px] overflow-hidden rounded-[8px] bg-[#f1f1f1] p-4 shadow-[0_28px_60px_-20px_rgba(17,17,17,0.3)] lg:block"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-white">
              <img
                src={hovered.screenshot}
                alt=""
                className="h-full w-full object-cover object-top"
              />
              <span className="absolute left-1/2 top-1/2 flex h-[74px] w-[74px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#455ce9] text-[12px] font-medium text-white shadow-lg">
                View
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
