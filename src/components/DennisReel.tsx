import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROJECTS } from '../data/projects';
import type { Project } from '../types';
import { useReducedMotion } from '../hooks/useMediaPrefs';

interface DennisReelProps {
  onSelectProject: (project: Project) => void;
}

const TILE_TONES = [
  '#e9eaeb',
  '#e0d9d1',
  '#e3e7ee',
  '#efece8',
  '#e6eae6',
  '#e9e6ef',
  '#f0ebe1',
  '#e2eae9',
];

export function DennisReel({ onSelectProject }: DennisReelProps) {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const xRow1 = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-36, 36]);
  const xRow2 = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [36, -36]);

  const row1 = PROJECTS.slice(0, 4);
  const row2 = PROJECTS.slice(4, 8);

  return (
    <section
      ref={containerRef}
      aria-label="Live application screenshot gallery"
      className="overflow-hidden bg-white py-16 sm:py-24"
    >
      <div className="space-y-6 sm:space-y-8">
        {/* Row 1 */}
        <motion.div
          style={{ x: xRow1 }}
          className="grid w-full grid-cols-2 gap-4 px-4 md:w-[114vw] md:-ml-[7vw] md:grid-cols-4 md:gap-7"
        >
          {row1.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              style={{ backgroundColor: TILE_TONES[idx] }}
              className="group relative flex aspect-[4/3] w-full cursor-pointer items-center justify-center overflow-hidden p-4 transition-transform duration-300 hover:scale-[1.015] sm:p-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#455ce9]"
              aria-label={`Inspect ${project.name}`}
            >
              <img
                src={project.screenshot}
                alt={project.screenshotAlt}
                loading="lazy"
                className="h-full w-full rounded-[4px] border border-black/6 object-cover object-top shadow-[0_14px_30px_-14px_rgba(17,17,17,0.22)] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </button>
          ))}
        </motion.div>

        {/* Row 2 */}
        <motion.div
          style={{ x: xRow2 }}
          className="grid w-full grid-cols-2 gap-4 px-4 md:w-[114vw] md:-ml-[7vw] md:grid-cols-4 md:gap-7"
        >
          {row2.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              style={{ backgroundColor: TILE_TONES[idx + 4] }}
              className="group relative flex aspect-[4/3] w-full cursor-pointer items-center justify-center overflow-hidden p-4 transition-transform duration-300 hover:scale-[1.015] sm:p-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#455ce9]"
              aria-label={`Inspect ${project.name}`}
            >
              <img
                src={project.screenshot}
                alt={project.screenshotAlt}
                loading="lazy"
                className="h-full w-full rounded-[4px] border border-black/6 object-cover object-top shadow-[0_14px_30px_-14px_rgba(17,17,17,0.22)] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
