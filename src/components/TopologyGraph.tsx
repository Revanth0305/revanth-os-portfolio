import { useCallback, useState } from 'react';
import { Orbit, Layers, RotateCcw, MousePointerClick } from 'lucide-react';
import { SKILLS } from '../data/skills';
import { PROJECTS } from '../data/projects';
import { detectWebGL, useIsMobile, useReducedMotion } from '../hooks/useMediaPrefs';
import type { Project } from '../types';
import { Topology3DCanvas } from './Topology3DCanvas';
import { Topology2DFallback } from './Topology2DFallback';

interface TopologyGraphProps {
  onSelectProject: (project: Project) => void;
  activeSkillId: string | null;
  onSelectSkill: (skillId: string | null) => void;
}

export function TopologyGraph({ onSelectProject, activeSkillId, onSelectSkill }: TopologyGraphProps) {
  const isMobile = useIsMobile(768);
  const reduced = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);
  const [renderMode, setRenderMode] = useState<'auto' | '3d' | '2d'>('auto');
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  const canUse3D = !isMobile && !reduced && !webglFailed && detectWebGL();
  const show3D = renderMode === '3d' ? !webglFailed && detectWebGL() : renderMode === '2d' ? false : canUse3D;

  const handleWebGLError = useCallback(() => {
    setWebglFailed(true);
  }, []);

  const activeSkill = SKILLS.find((s) => s.id === activeSkillId) || null;
  const matchingCount = activeSkillId
    ? PROJECTS.filter((p) => p.skillIds.includes(activeSkillId)).length
    : PROJECTS.length;

  return (
    <section
      id="topology"
      aria-labelledby="topology-heading"
      className="glass-panel relative overflow-hidden rounded-2xl border border-slate-800/90"
    >
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 bg-[#0a0e16]/80 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
            <Orbit className="h-4 w-4" />
          </span>
          <div>
            <h2 id="topology-heading" className="font-display text-sm font-semibold text-slate-100">
              Interactive System Topology
            </h2>
            <p className="font-mono text-[10.5px] text-slate-400">
              {show3D ? 'Drag to orbit · ' : ''}Hover a layer to highlight · Click any system to inspect blueprint
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {activeSkill && (
            <button
              type="button"
              onClick={() => onSelectSkill(null)}
              className="inline-flex items-center gap-1 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10.5px] text-cyan-200 transition hover:bg-cyan-500/20"
            >
              <RotateCcw className="h-3 w-3" />
              Clear: {activeSkill.shortLabel} ({matchingCount})
            </button>
          )}
          <div className="hidden items-center rounded-lg border border-slate-800 bg-[#070a10] p-0.5 sm:flex">
            <button
              type="button"
              onClick={() => setRenderMode('3d')}
              disabled={webglFailed}
              className={`rounded-md px-2 py-1 font-mono text-[10px] font-medium transition ${
                show3D ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-400 hover:text-slate-200 disabled:opacity-40'
              }`}
            >
              3D
            </button>
            <button
              type="button"
              onClick={() => setRenderMode('2d')}
              className={`rounded-md px-2 py-1 font-mono text-[10px] font-medium transition ${
                !show3D ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              2D
            </button>
          </div>
        </div>
      </div>

      {/* Canvas Stage */}
      <div className="relative bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.08),transparent_68%)]">
        {show3D ? (
          <Topology3DCanvas
            activeSkillId={activeSkillId}
            hoveredProjectId={hoveredProjectId}
            onSelectProject={onSelectProject}
            onHoverProject={setHoveredProjectId}
            onSelectSkill={onSelectSkill}
            onWebGLError={handleWebGLError}
          />
        ) : (
          <Topology2DFallback
            activeSkillId={activeSkillId}
            hoveredProjectId={hoveredProjectId}
            onSelectProject={onSelectProject}
            onHoverProject={setHoveredProjectId}
            onSelectSkill={onSelectSkill}
          />
        )}

        {/* Active Layer Status Pill */}
        {activeSkill && (
          <div className="pointer-events-none mx-3 mb-3 flex items-center gap-2 rounded-xl border border-slate-800 bg-[#080c13]/90 px-3 py-2 text-xs text-slate-300 sm:absolute sm:bottom-3 sm:left-4 sm:mx-0 sm:mb-0 sm:max-w-md backdrop-blur-md">
            <Layers className="h-3.5 w-3.5 shrink-0" style={{ color: activeSkill.color }} />
            <span>
              <strong className="text-slate-100">{activeSkill.label}:</strong> {activeSkill.summary}
            </span>
          </div>
        )}
      </div>

      {/* Skill Filter Chip Rail */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-800/80 bg-[#080b12]/90 px-4 py-2.5 sm:px-5">
        <span className="mr-1 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-slate-500">
          <MousePointerClick className="h-3 w-3" /> Layers
        </span>
        {SKILLS.map((skill) => {
          const selected = activeSkillId === skill.id;
          const count = PROJECTS.filter((p) => p.skillIds.includes(skill.id)).length;
          return (
            <button
              key={skill.id}
              type="button"
              onClick={() => onSelectSkill(selected ? null : skill.id)}
              onMouseEnter={() => {
                if (!isMobile) onSelectSkill(skill.id);
              }}
              onMouseLeave={() => {
                if (!isMobile && !selected) onSelectSkill(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10.5px] transition ${
                selected
                  ? 'border-cyan-400/70 bg-cyan-500/15 text-white'
                  : 'border-slate-800 bg-[#0c111b] text-slate-400 hover:border-slate-600 hover:text-slate-200'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: skill.color }} />
              {skill.shortLabel}
              <span className="text-slate-500">{count}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
