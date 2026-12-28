import { useCallback, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SKILLS } from '../data/skills';
import { PROJECTS } from '../data/projects';
import { detectWebGL, useIsMobile, useReducedMotion } from '../hooks/useMediaPrefs';
import type { Project } from '../types';
import { LightTopology3D } from './LightTopology3D';
import { LightTopology2D } from './LightTopology2D';

interface LightTopologyProps {
  onSelectProject: (project: Project) => void;
}

export function LightTopology({ onSelectProject }: LightTopologyProps) {
  const isMobile = useIsMobile(768);
  const reduced = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);
  const [renderMode, setRenderMode] = useState<'auto' | '3d' | '2d'>('auto');
  const [activeSkillId, setActiveSkillId] = useState<string | null>(null);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  const canUse3D = !isMobile && !reduced && !webglFailed && detectWebGL();
  const show3D = renderMode === '3d' ? !webglFailed && detectWebGL() : renderMode === '2d' ? false : canUse3D;

  const handleWebGLError = useCallback(() => setWebglFailed(true), []);
  const activeSkill = SKILLS.find((s) => s.id === activeSkillId) || null;
  const matchingCount = activeSkillId
    ? PROJECTS.filter((p) => p.skillIds.includes(activeSkillId)).length
    : PROJECTS.length;

  return (
    <section
      id="topology"
      aria-labelledby="topology-heading"
      className="border-t border-[#eaeaea] bg-[#fafafa] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#999d9e]">
              Interactive Architecture Map
            </p>
            <h2
              id="topology-heading"
              className="mt-2 font-display text-[28px] font-medium tracking-[-0.03em] text-[#1c1d20] sm:text-[38px]"
            >
              System Topology
            </h2>
            <p className="mt-1.5 text-[14.5px] text-[#666970]">
              {show3D ? 'Drag to orbit · ' : ''}Hover or tap a layer to highlight connected systems · Click any project for its case study.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeSkill && (
              <button
                type="button"
                onClick={() => setActiveSkillId(null)}
                className="inline-flex h-[42px] cursor-pointer items-center gap-1.5 rounded-full border border-[#455ce9] bg-[#455ce9]/8 px-4 text-[12.5px] font-medium text-[#455ce9] transition hover:bg-[#455ce9] hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {activeSkill.shortLabel} ({matchingCount})
              </button>
            )}
            <div className="flex items-center rounded-full border border-[#1c1d20]/16 bg-white p-1">
              <button
                type="button"
                onClick={() => setRenderMode('3d')}
                disabled={webglFailed}
                className={`h-[34px] cursor-pointer rounded-full px-4 font-mono text-[11px] font-medium transition ${
                  show3D ? 'bg-[#1c1d20] text-white' : 'text-[#666970] hover:text-[#1c1d20] disabled:opacity-40'
                }`}
              >
                3D
              </button>
              <button
                type="button"
                onClick={() => setRenderMode('2d')}
                className={`h-[34px] cursor-pointer rounded-full px-4 font-mono text-[11px] font-medium transition ${
                  !show3D ? 'bg-[#1c1d20] text-white' : 'text-[#666970] hover:text-[#1c1d20]'
                }`}
              >
                2D
              </button>
            </div>
          </div>
        </div>

        {/* Pure light architectural canvas */}
        <div className="mt-10 overflow-hidden rounded-[16px] border border-[#e6e6e4] bg-white">
          {show3D ? (
            <LightTopology3D
              activeSkillId={activeSkillId}
              hoveredProjectId={hoveredProjectId}
              onSelectProject={onSelectProject}
              onHoverProject={setHoveredProjectId}
              onSelectSkill={setActiveSkillId}
              onWebGLError={handleWebGLError}
            />
          ) : (
            <LightTopology2D
              activeSkillId={activeSkillId}
              hoveredProjectId={hoveredProjectId}
              onSelectProject={onSelectProject}
              onHoverProject={setHoveredProjectId}
              onSelectSkill={setActiveSkillId}
            />
          )}

          {/* Layer Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-[#eaeaea] bg-[#fafafa] px-4 py-3.5 sm:px-5">
            {SKILLS.map((skill) => {
              const selected = activeSkillId === skill.id;
              const count = PROJECTS.filter((p) => p.skillIds.includes(skill.id)).length;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setActiveSkillId(selected ? null : skill.id)}
                  onMouseEnter={() => {
                    if (!isMobile) setActiveSkillId(skill.id);
                  }}
                  onMouseLeave={() => {
                    if (!isMobile && !selected) setActiveSkillId(null);
                  }}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] transition ${
                    selected
                      ? 'border-[#455ce9] bg-[#455ce9] text-white'
                      : 'border-[#1c1d20]/14 bg-white text-[#4f5259] hover:border-[#1c1d20] hover:text-[#1c1d20]'
                  }`}
                >
                  <span>{skill.shortLabel}</span>
                  <span className={selected ? 'text-white/70' : 'text-[#999d9e]'}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
