import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutList, LayoutGrid, ArrowUpRight, Zap, Clock } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import type { Project } from '../types';
import { useReducedMotion } from '../hooks/useMediaPrefs';

interface WorkIndexProps {
  onSelectProject: (project: Project) => void;
}

type FilterGroup = 'all' | 'backend' | 'ai' | 'data-qa' | 'automation';

const FILTERS: { id: FilterGroup; label: string; match: (p: Project) => boolean }[] = [
  { id: 'all', label: 'All', match: () => true },
  {
    id: 'backend',
    label: 'Backend & SaaS',
    match: (p) => ['fleetwise', 'ai-workspace'].includes(p.id),
  },
  {
    id: 'ai',
    label: 'AI & Computer Vision',
    match: (p) => ['dermalens', 'docuverify', 'pulseguard'].includes(p.id),
  },
  {
    id: 'data-qa',
    label: 'Data & QA',
    match: (p) => ['bi-dashboard', 'testpilot'].includes(p.id),
  },
  {
    id: 'automation',
    label: 'Automation',
    match: (p) => ['leadforge'].includes(p.id),
  },
];

function getWorkPreviewPosition(cursor: { x: number; y: number } | null) {
  if (typeof window === 'undefined') {
    return { width: 320, x: 100, y: 120 };
  }
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const width = vw < 640 ? Math.min(240, vw - 40) : vw < 1024 ? 280 : 340;
  const height = Math.round(width * 0.625) + 52;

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

export function WorkIndex({ onSelectProject }: WorkIndexProps) {
  const reduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<FilterGroup>('all');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);
  const previewPos = getWorkPreviewPosition(cursorPos);

  const filtered = useMemo(() => {
    const f = FILTERS.find((x) => x.id === activeFilter) || FILTERS[0];
    return PROJECTS.filter(f.match);
  }, [activeFilter]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative border-t border-[#eaeaea] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Dennis Snellenberg bold editorial heading */}
        <div className="max-w-[820px]">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#999d9e]">
            Selected Work · 2025 – 2026
          </p>
          <h2
            id="work-heading"
            className="font-display text-[38px] font-semibold leading-[1.04] tracking-[-0.04em] text-[#1c1d20] sm:text-[58px] lg:text-[72px]"
          >
            Building real systems
            <br />
            that ship &amp; scale
          </h2>
        </div>

        {/* Filter Pills + Circular List/Grid Toggles */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 sm:mt-14">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects">
            {FILTERS.map((f) => {
              const count = PROJECTS.filter(f.match).length;
              const selected = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(f.id)}
                  className={`inline-flex h-[48px] cursor-pointer items-center gap-1 rounded-full border px-5 text-[14px] font-medium transition-all sm:h-[58px] sm:px-7 sm:text-[15px] ${
                    selected
                      ? 'border-[#1c1d20] bg-[#1c1d20] text-white'
                      : 'border-[#1c1d20]/16 bg-white text-[#1c1d20] hover:border-[#1c1d20] hover:bg-[#455ce9] hover:text-white hover:border-[#455ce9]'
                  }`}
                >
                  <span>{f.label}</span>
                  <sup className={`ml-0.5 font-mono text-[10px] ${selected ? 'text-white/70' : 'text-[#999d9e]'}`}>
                    {count}
                  </sup>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2" aria-label="Work view toggle">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
              className={`flex h-[48px] w-[48px] cursor-pointer items-center justify-center rounded-full border transition sm:h-[58px] sm:w-[58px] ${
                viewMode === 'list'
                  ? 'border-[#1c1d20] bg-[#1c1d20] text-white'
                  : 'border-[#1c1d20]/16 bg-white text-[#1c1d20] hover:border-[#1c1d20]'
              }`}
            >
              <LayoutList className="h-[18px] w-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              className={`flex h-[48px] w-[48px] cursor-pointer items-center justify-center rounded-full border transition sm:h-[58px] sm:w-[58px] ${
                viewMode === 'grid'
                  ? 'border-[#1c1d20] bg-[#1c1d20] text-white'
                  : 'border-[#1c1d20]/16 bg-white text-[#1c1d20] hover:border-[#1c1d20]'
              }`}
            >
              <LayoutGrid className="h-[18px] w-[18px]" />
            </button>
          </div>
        </div>

        {/* LIST VIEW (Default — Dennis Snellenberg signature hairline rows) */}
        <AnimatePresence mode="wait">
          {viewMode === 'list' ? (
            <motion.div
              key="list"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setHoveredProject(null)}
              className="mt-12 sm:mt-14"
            >
              {/* Column headers */}
              <div className="hidden grid-cols-12 px-2 pb-5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#999d9e] md:grid">
                <span className="col-span-5">Project</span>
                <span className="col-span-3">Category</span>
                <span className="col-span-2">Key Proof</span>
                <span className="col-span-2 text-right">Demo</span>
              </div>

              <div className="hairline-t">
                {filtered.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onSelectProject(project)}
                    onMouseEnter={(e) => {
                      setCursorPos({ x: e.clientX, y: e.clientY });
                      setHoveredProject(project);
                    }}
                    onFocus={() => setHoveredProject(project)}
                    onBlur={() => setHoveredProject((cur) => (cur?.id === project.id ? null : cur))}
                    className="group hairline-b grid w-full cursor-pointer grid-cols-1 items-center gap-2 px-2 py-7 text-left transition-colors duration-200 hover:bg-[#fafafa] md:grid-cols-12 md:gap-4 md:py-9 focus:outline-none focus-visible:bg-[#f4f5f7]"
                  >
                    <div className="md:col-span-5">
                      <span className="inline-block font-display text-[26px] font-medium tracking-[-0.03em] text-[#1c1d20] transition-transform duration-300 ease-out group-hover:translate-x-2.5 group-hover:text-[#455ce9] sm:text-[32px] lg:text-[36px]">
                        {project.name}
                      </span>
                      {project.flagship && (
                        <span className="ml-2.5 inline-block rounded-full bg-[#455ce9]/10 px-2.5 py-0.5 align-middle font-mono text-[10px] font-medium text-[#455ce9]">
                          Flagship
                        </span>
                      )}
                    </div>

                    <div className="text-[14px] text-[#666970] transition-transform duration-300 ease-out group-hover:translate-x-1 md:col-span-3 md:text-[15px]">
                      {project.category}
                    </div>

                    <div className="font-mono text-[13px] font-medium text-[#1c1d20] md:col-span-2">
                      {project.headlineMetric.value}
                    </div>

                    <div className="flex items-center justify-between gap-2 md:col-span-2 md:justify-end">
                      <span className="inline-flex items-center gap-1 text-[12px] text-[#757880]">
                        {project.launchTier === 'wake-aware' ? (
                          <Clock className="h-3.5 w-3.5 text-amber-600" />
                        ) : (
                          <Zap className="h-3.5 w-3.5 text-emerald-600" />
                        )}
                        {project.launchTier === 'instant-demo'
                          ? 'Instant Demo'
                          : project.launchTier === 'instant-preview'
                            ? 'Instant'
                            : 'Wake-aware'}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#999d9e] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#455ce9]" />
                    </div>
                  </button>
                ))}
              </div>

              {/* Floating Cursor-Following Screenshot Preview (Desktop, Laptop, Tablet & Mobile) */}
              <AnimatePresence>
                {hoveredProject && (
                  <motion.div
                    key="hover-preview"
                    initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      x: previewPos.x,
                      y: previewPos.y,
                    }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
                    transition={
                      reduced
                        ? { duration: 0.1 }
                        : {
                            opacity: { duration: 0.16 },
                            scale: { duration: 0.2 },
                            x: { type: 'spring', stiffness: 320, damping: 28, mass: 0.4 },
                            y: { type: 'spring', stiffness: 320, damping: 28, mass: 0.4 },
                          }
                    }
                    style={{ width: previewPos.width }}
                    className="pointer-events-none fixed left-0 top-0 z-30 overflow-hidden rounded-[12px] border border-[#e0e0dc] bg-white p-2.5 shadow-[0_28px_60px_-20px_rgba(17,17,17,0.28)]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[7px] bg-[#f4f5f7]">
                      <img
                        src={hoveredProject.screenshot}
                        alt=""
                        className="h-full w-full object-cover object-top"
                      />
                      <span className="absolute left-1/2 top-1/2 flex h-[54px] w-[54px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#455ce9] text-[11px] font-medium text-white shadow-lg sm:h-[64px] sm:w-[64px]">
                        View
                      </span>
                    </div>
                    <div className="flex items-center justify-between px-1 pb-0.5 pt-2.5 text-[12px]">
                      <span className="font-medium text-[#1c1d20]">{hoveredProject.headlineMetric.value}</span>
                      <span className="rounded-full bg-[#455ce9] px-2.5 py-0.5 text-[10.5px] font-medium text-white">
                        View Case Study
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            /* GRID VIEW (Dennis Snellenberg 2-column airy showcase) */
            <motion.div
              key="grid"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2"
            >
              {filtered.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group flex cursor-pointer flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#455ce9] rounded-[12px]"
                >
                  <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[12px] bg-[#f4f5f7] p-6 transition-colors duration-300 group-hover:bg-[#eceef2] sm:p-9">
                    <img
                      src={project.screenshot}
                      alt={project.screenshotAlt}
                      loading="lazy"
                      className="h-full w-full rounded-[6px] border border-black/6 object-cover object-top shadow-[0_16px_38px_-18px_rgba(17,17,17,0.22)] transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                    />
                    <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 scale-75 items-center justify-center rounded-full bg-[#455ce9] text-[12px] font-medium text-white opacity-0 shadow-lg transition-all duration-200 group-hover:scale-100 group-hover:opacity-100">
                      View
                    </span>
                  </div>
                  <div className="pt-6">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-[26px] font-semibold tracking-[-0.03em] text-[#1c1d20] transition-colors group-hover:text-[#455ce9]">
                        {project.name}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#999d9e] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#455ce9]" />
                    </div>
                    <div className="hairline-t mt-4 flex items-center justify-between pt-3 text-[13.5px]">
                      <span className="text-[#666970]">{project.category}</span>
                      <span className="font-mono font-medium text-[#1c1d20]">
                        {project.headlineMetric.value}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
