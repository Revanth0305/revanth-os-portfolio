import { useMemo } from 'react';
import { PROJECTS } from '../data/projects';
import { SKILLS } from '../data/skills';
import type { Project, SkillNode } from '../types';

interface LightTopology2DProps {
  activeSkillId: string | null;
  hoveredProjectId: string | null;
  onSelectProject: (project: Project) => void;
  onHoverProject: (id: string | null) => void;
  onSelectSkill: (skillId: string | null) => void;
}

const WIDTH = 880;
const HEIGHT = 480;
const CX = WIDTH / 2;
const CY = HEIGHT / 2;

const M_WIDTH = 440;
const M_HEIGHT = 480;
const MCX = M_WIDTH / 2;
const MCY = M_HEIGHT / 2;

export function LightTopology2D({
  activeSkillId,
  hoveredProjectId,
  onSelectProject,
  onHoverProject,
  onSelectSkill,
}: LightTopology2DProps) {
  const layout = useMemo(() => {
    const projectCoords = PROJECTS.map((p, idx) => {
      const angle = (idx / PROJECTS.length) * Math.PI * 2 - Math.PI / 2;
      return {
        project: p,
        x: CX + Math.cos(angle) * 320,
        y: CY + Math.sin(angle) * 182,
      };
    });

    const skillCoords = SKILLS.map((s, idx) => {
      const angle = (idx / SKILLS.length) * Math.PI * 2 - Math.PI / 2 + 0.18;
      return {
        skill: s,
        x: CX + Math.cos(angle) * 145,
        y: CY + Math.sin(angle) * 86,
      };
    });

    const skillById = Object.fromEntries(skillCoords.map((sc) => [sc.skill.id, sc]));
    const edges: {
      key: string;
      from: { x: number; y: number };
      to: { x: number; y: number };
      projectId: string;
      skillId: string;
    }[] = [];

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
          });
        }
      }
    }

    return { projectCoords, skillCoords, edges };
  }, []);

  // Portrait-friendly interactive SVG layout for mobile phones (keeps real hub, edges, and nodes!)
  const mobileLayout = useMemo(() => {
    const projectCoords = PROJECTS.map((p, idx) => {
      const angle = (idx / PROJECTS.length) * Math.PI * 2 - Math.PI / 2;
      return {
        project: p,
        x: MCX + Math.cos(angle) * 162,
        y: MCY + Math.sin(angle) * 194,
      };
    });

    const skillCoords = SKILLS.map((s, idx) => {
      const angle = (idx / SKILLS.length) * Math.PI * 2 - Math.PI / 2 + 0.18;
      return {
        skill: s,
        x: MCX + Math.cos(angle) * 70,
        y: MCY + Math.sin(angle) * 102,
      };
    });

    const skillById = Object.fromEntries(skillCoords.map((sc) => [sc.skill.id, sc]));
    const edges: {
      key: string;
      from: { x: number; y: number };
      to: { x: number; y: number };
      projectId: string;
      skillId: string;
    }[] = [];

    for (const pc of projectCoords) {
      for (const sid of pc.project.skillIds) {
        const sc = skillById[sid];
        if (sc) {
          edges.push({
            key: `m-${pc.project.id}-${sid}`,
            from: { x: pc.x, y: pc.y },
            to: { x: sc.x, y: sc.y },
            projectId: pc.project.id,
            skillId: sid,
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
      {/* Crisp Architectural SVG Graph (Tablet/Desktop) */}
      <div className="hidden sm:block">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="h-[460px] w-full select-none"
          role="img"
          aria-label="Interactive 2D system topology connecting 8 deployed projects and 9 shared engineering layers"
        >
          <ellipse cx={CX} cy={CY} rx="320" ry="182" fill="none" stroke="rgba(28,29,32,0.1)" strokeDasharray="3 6" />
          <ellipse cx={CX} cy={CY} rx="145" ry="86" fill="none" stroke="rgba(28,29,32,0.12)" strokeDasharray="2 4" />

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
                stroke={focused ? '#455ce9' : '#1c1d20'}
                strokeWidth={focused ? 1.8 : 0.9}
                strokeOpacity={active ? (focused ? 0.85 : 0.16) : 0.04}
                style={{ transition: 'all 180ms ease' }}
              />
            );
          })}

          {/* Core hub */}
          <g transform={`translate(${CX}, ${CY})`}>
            <circle r="32" fill="#1c1d20" />
            <text y="4" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              RP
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
                style={{ cursor: 'pointer', opacity: active ? 1 : 0.2, transition: 'opacity 180ms ease' }}
              >
                <rect
                  x="-45"
                  y="-13"
                  width="90"
                  height="26"
                  rx="13"
                  fill={selected ? '#455ce9' : '#f4f5f7'}
                  stroke={selected ? '#455ce9' : 'rgba(28,29,32,0.16)'}
                  strokeWidth="1"
                />
                <text
                  y="3.5"
                  textAnchor="middle"
                  fill={selected ? '#ffffff' : '#1c1d20'}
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
                style={{ cursor: 'pointer', opacity: active ? 1 : 0.18, transition: 'opacity 180ms ease' }}
              >
                <rect
                  x="-74"
                  y="-25"
                  width="148"
                  height="50"
                  rx="10"
                  fill={hovered ? '#1c1d20' : '#ffffff'}
                  stroke={hovered ? '#1c1d20' : project.flagship ? '#455ce9' : 'rgba(28,29,32,0.18)'}
                  strokeWidth={hovered || project.flagship ? 1.5 : 1}
                />
                <text
                  x="-60"
                  y="-6"
                  fill={hovered ? 'rgba(255,255,255,0.6)' : '#757880'}
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {project.headlineMetric.value}
                  {project.flagship ? ' · FLAGSHIP' : ''}
                </text>
                <text
                  x="-60"
                  y="13"
                  fill={hovered ? '#ffffff' : '#1c1d20'}
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {project.shortName}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Real Interactive 2D SVG Topology Graph on Mobile (no plain dashboard cards!) */}
      <div className="sm:hidden">
        <svg
          viewBox={`0 0 ${M_WIDTH} ${M_HEIGHT}`}
          className="h-[440px] w-full select-none"
          role="img"
          aria-label="Interactive mobile system topology connecting 8 deployed projects and 9 shared engineering layers"
        >
          <ellipse cx={MCX} cy={MCY} rx="162" ry="194" fill="none" stroke="rgba(28,29,32,0.12)" strokeDasharray="3 6" />
          <ellipse cx={MCX} cy={MCY} rx="70" ry="102" fill="none" stroke="rgba(69,92,233,0.2)" strokeDasharray="2 4" />

          {/* Edges */}
          {mobileLayout.edges.map((e) => {
            const active = isEdgeHighlighted(e.projectId, e.skillId);
            const focused = Boolean(hoveredProjectId || activeSkillId) && active;
            return (
              <line
                key={e.key}
                x1={e.from.x}
                y1={e.from.y}
                x2={e.to.x}
                y2={e.to.y}
                stroke={focused ? '#455ce9' : '#1c1d20'}
                strokeWidth={focused ? 1.8 : 0.8}
                strokeOpacity={active ? (focused ? 0.88 : 0.16) : 0.04}
                style={{ transition: 'all 180ms ease' }}
              />
            );
          })}

          {/* Core hub */}
          <g transform={`translate(${MCX}, ${MCY})`}>
            <circle r="19" fill="#1c1d20" />
            <text y="3.5" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              RP
            </text>
          </g>

          {/* Inner Skill Dots + Compact Labels */}
          {mobileLayout.skillCoords.map(({ skill, x, y }) => {
            const active = isSkillHighlighted(skill);
            const selected = activeSkillId === skill.id;
            const isNearMidY = Math.abs(y - MCY) < 28;
            const labelY = isNearMidY ? 15 : y < MCY ? -10 : 15;
            return (
              <g
                key={`m-${skill.id}`}
                transform={`translate(${x}, ${y})`}
                onClick={() => onSelectSkill(selected ? null : skill.id)}
                onMouseEnter={() => onSelectSkill(skill.id)}
                onMouseLeave={() => {
                  if (!selected) onSelectSkill(null);
                }}
                style={{ cursor: 'pointer', opacity: active ? 1 : 0.2, transition: 'opacity 180ms ease' }}
              >
                <circle
                  r="5"
                  fill={selected ? '#455ce9' : '#666970'}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <text
                  x={0}
                  y={labelY}
                  textAnchor="middle"
                  fill={selected ? '#455ce9' : '#3a3d42'}
                  stroke="#ffffff"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                  fontSize="7.6"
                  fontWeight={selected ? '700' : '600'}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {skill.shortLabel}
                </text>
              </g>
            );
          })}

          {/* Outer Project Pill Nodes */}
          {mobileLayout.projectCoords.map(({ project, x, y }) => {
            const active = isProjectHighlighted(project);
            const hovered = hoveredProjectId === project.id;
            return (
              <g
                key={`m-${project.id}`}
                transform={`translate(${x}, ${y})`}
                onClick={() => onSelectProject(project)}
                onMouseEnter={() => onHoverProject(project.id)}
                onMouseLeave={() => onHoverProject(null)}
                style={{ cursor: 'pointer', opacity: active ? 1 : 0.2, transition: 'opacity 180ms ease' }}
              >
                <rect
                  x="-52"
                  y="-19"
                  width="104"
                  height="38"
                  rx="9"
                  fill={hovered ? '#1c1d20' : '#ffffff'}
                  stroke={hovered ? '#1c1d20' : project.flagship ? '#455ce9' : 'rgba(28,29,32,0.2)'}
                  strokeWidth={hovered || project.flagship ? 1.5 : 1}
                />
                <text
                  x="0"
                  y="-4"
                  textAnchor="middle"
                  fill={hovered ? 'rgba(255,255,255,0.68)' : '#455ce9'}
                  fontSize="8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {project.headlineMetric.value}
                </text>
                <text
                  x="0"
                  y="11"
                  textAnchor="middle"
                  fill={hovered ? '#ffffff' : '#1c1d20'}
                  fontSize="9.8"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {project.shortName}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="border-t border-[#f0f0ee] px-4 py-2 text-center font-mono text-[10px] text-[#757880]">
          Tap any layer dot or pill below to filter · Tap any project to inspect
        </p>
      </div>
    </div>
  );
}
