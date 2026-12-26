import { useMemo } from 'react';
import { PROJECTS } from '../data/projects';
import { SKILLS } from '../data/skills';
import type { Project, SkillNode } from '../types';

interface Topology2DFallbackProps {
  activeSkillId: string | null;
  hoveredProjectId: string | null;
  onSelectProject: (project: Project) => void;
  onHoverProject: (id: string | null) => void;
  onSelectSkill: (skillId: string | null) => void;
}

const WIDTH = 820;
const HEIGHT = 480;
const CX = WIDTH / 2;
const CY = HEIGHT / 2;

export function Topology2DFallback({
  activeSkillId,
  hoveredProjectId,
  onSelectProject,
  onHoverProject,
  onSelectSkill,
}: Topology2DFallbackProps) {
  const layout = useMemo(() => {
    const projectCoords = PROJECTS.map((p, idx) => {
      const angle = (idx / PROJECTS.length) * Math.PI * 2 - Math.PI / 2;
      return {
        project: p,
        x: CX + Math.cos(angle) * 305,
        y: CY + Math.sin(angle) * 182,
      };
    });

    const skillCoords = SKILLS.map((s, idx) => {
      const angle = (idx / SKILLS.length) * Math.PI * 2 - Math.PI / 2 + 0.18;
      return {
        skill: s,
        x: CX + Math.cos(angle) * 138,
        y: CY + Math.sin(angle) * 86,
      };
    });

    const skillById = Object.fromEntries(skillCoords.map((sc) => [sc.skill.id, sc]));
    const edges: { key: string; from: { x: number; y: number }; to: { x: number; y: number }; projectId: string; skillId: string; color: string }[] = [];

    for (const pc of projectCoords) {
      for (const sid of pc.project.skillIds) {
        const sc = skillById[sid];
        if (sc) {
          edges.push({
            key: `${pc.project.id}-${sid}`,
            from: { x: pc.x, y: pc.y },
            to: { x: sc.x, y: sc.y },
            projectId: pc.project.id,
            skillId: sid,
            color: sc.skill.color,
          });
        }
      }
    }

    return { projectCoords, skillCoords, edges };
  }, []);

  const isEdgeHighlighted = (projectId: string, skillId: string) => {
    if (hoveredProjectId) return projectId === hoveredProjectId;
    if (activeSkillId) return skillId === activeSkillId;
    return true;
  };

  const isProjectHighlighted = (p: Project) => {
    if (hoveredProjectId) return p.id === hoveredProjectId;
    if (activeSkillId) return p.skillIds.includes(activeSkillId);
    return true;
  };

  const isSkillHighlighted = (s: SkillNode) => {
    if (hoveredProjectId) {
      const proj = PROJECTS.find((p) => p.id === hoveredProjectId);
      return proj ? proj.skillIds.includes(s.id) : true;
    }
    if (activeSkillId) return s.id === activeSkillId;
    return true;
  };

  return (
    <div className="relative w-full">
      {/* Desktop/Tablet Crisp Interactive SVG Topology */}
      <div className="hidden sm:block">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="h-[440px] w-full select-none"
          role="img"
          aria-label="Interactive 2D system topology connecting 8 deployed projects and 9 engineering layers"
        >
          <defs>
            <radialGradient id="coreGlow2d" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Orbit ellipses */}
          <ellipse cx={CX} cy={CY} rx="305" ry="182" fill="none" stroke="rgba(148,163,184,0.12)" strokeDasharray="4 6" />
          <ellipse cx={CX} cy={CY} rx="138" ry="86" fill="none" stroke="rgba(34,211,238,0.16)" strokeDasharray="2 5" />
          <circle cx={CX} cy={CY} r="64" fill="url(#coreGlow2d)" />

          {/* Edges */}
          {layout.edges.map((e) => {
            const active = isEdgeHighlighted(e.projectId, e.skillId);
            const focused = Boolean(hoveredProjectId || activeSkillId) && active;
            return (
              <line
                key={e.key}
                x1={e.from.x}
                y1={e.from.y}
                x2={e.to.x}
                y2={e.to.y}
                stroke={focused ? e.color : 'rgba(148,163,184,0.22)'}
                strokeWidth={focused ? 2 : 1}
                strokeOpacity={active ? (focused ? 0.92 : 0.35) : 0.08}
                style={{ transition: 'all 180ms ease' }}
              />
            );
          })}

          {/* Core hub */}
          <g transform={`translate(${CX}, ${CY})`}>
            <circle r="30" fill="#0b111b" stroke="#22d3ee" strokeWidth="1.5" strokeOpacity="0.7" />
            <text y="-2" textAnchor="middle" fill="#e6edf5" fontSize="9.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
              REVANTH
            </text>
            <text y="10" textAnchor="middle" fill="#22d3ee" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              .OS
            </text>
          </g>

          {/* Skill Nodes */}
          {layout.skillCoords.map(({ skill, x, y }) => {
            const active = isSkillHighlighted(skill);
            const selected = activeSkillId === skill.id;
            return (
              <g
                key={skill.id}
                transform={`translate(${x}, ${y})`}
                onClick={() => onSelectSkill(selected ? null : skill.id)}
                onMouseEnter={() => onSelectSkill(skill.id)}
                onMouseLeave={() => {
                  if (!selected) onSelectSkill(null);
                }}
                style={{ cursor: 'pointer', opacity: active ? 1 : 0.25, transition: 'opacity 180ms ease' }}
              >
                <rect
                  x="-42"
                  y="-12"
                  width="84"
                  height="24"
                  rx="12"
                  fill={selected ? 'rgba(34,211,238,0.18)' : '#0d1420'}
                  stroke={skill.color}
                  strokeWidth={selected ? 1.6 : 1}
                  strokeOpacity={active ? 0.75 : 0.3}
                />
                <text
                  y="3.5"
                  textAnchor="middle"
                  fill={selected ? '#f8fafc' : '#cbd5e1'}
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {skill.shortLabel}
                </text>
              </g>
            );
          })}

          {/* Project Nodes */}
          {layout.projectCoords.map(({ project, x, y }) => {
            const active = isProjectHighlighted(project);
            const hovered = hoveredProjectId === project.id;
            return (
              <g
                key={project.id}
                transform={`translate(${x}, ${y})`}
                onClick={() => onSelectProject(project)}
                onMouseEnter={() => onHoverProject(project.id)}
                onMouseLeave={() => onHoverProject(null)}
                style={{ cursor: 'pointer', opacity: active ? 1 : 0.22, transition: 'opacity 180ms ease' }}
              >
                <rect
                  x="-68"
                  y="-24"
                  width="136"
                  height="48"
                  rx="10"
                  fill={hovered ? '#131d2e' : '#0b1018'}
                  stroke={project.accent}
                  strokeWidth={hovered || project.flagship ? 1.8 : 1.1}
                  strokeOpacity={hovered ? 1 : 0.65}
                />
                <circle cx="-54" cy="-7" r="3.5" fill={project.accent} />
                <text
                  x="-44"
                  y="-4"
                  fill="#94a3b8"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {project.code}
                  {project.flagship ? ' · FLAGSHIP' : ''}
                </text>
                <text
                  x="-56"
                  y="13"
                  fill="#f1f5f9"
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="Space Grotesk, sans-serif"
                >
                  {project.shortName}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile Touch-Friendly Topology Matrix (390px clean) */}
      <div className="grid grid-cols-2 gap-2.5 p-3 sm:hidden">
        {PROJECTS.map((project) => {
          const active = isProjectHighlighted(project);
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className={`group flex flex-col rounded-xl border p-3 text-left transition ${
                active
                  ? 'border-slate-700/90 bg-[#0d1420] hover:border-cyan-400/50'
                  : 'border-slate-800/60 bg-[#090d14] opacity-40'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10px] text-slate-500">{project.code}</span>
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: project.accent }} />
              </div>
              <span className="mt-1.5 font-display text-sm font-semibold leading-tight text-slate-100">
                {project.shortName}
              </span>
              <span className="mt-1 font-mono text-[10px] text-cyan-300/90">
                {project.headlineMetric.value}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
