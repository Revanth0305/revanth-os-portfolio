import { ExternalLink, GitBranch, Lock, Zap, Clock, ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { SKILLS } from '../data/skills';
import type { Project } from '../types';

interface ProjectCardGridProps {
  activeSkillId: string | null;
  onSelectSkill: (skillId: string | null) => void;
  onSelectProject: (project: Project) => void;
}

export function ProjectCardGrid({ activeSkillId, onSelectSkill, onSelectProject }: ProjectCardGridProps) {
  const filtered = activeSkillId ? PROJECTS.filter((p) => p.skillIds.includes(activeSkillId)) : PROJECTS;
  const activeSkill = SKILLS.find((s) => s.id === activeSkillId) || null;

  return (
    <section id="systems" aria-labelledby="systems-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-cyan-400">
            <Layers className="h-3.5 w-3.5" /> Deployed Systems Matrix
          </span>
          <h2 id="systems-heading" className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-100">
            All {PROJECTS.length} Live Production Builds
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {activeSkill && (
            <button
              type="button"
              onClick={() => onSelectSkill(null)}
              className="rounded-full border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10.5px] text-cyan-200 hover:bg-cyan-500/20"
            >
              Showing {filtered.length} with {activeSkill.shortLabel} ×
            </button>
          )}
          <span className="font-mono text-[11px] text-slate-400">Wake-aware launcher enabled</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-2xl"
          >
            {/* Preview image */}
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="relative block aspect-video w-full overflow-hidden border-b border-slate-800/80 bg-[#05080d] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <img
                src={project.screenshot}
                alt={project.screenshotAlt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07090d]/90 via-transparent to-transparent" />
              <div className="absolute left-3 top-3 flex items-center gap-1.5">
                <span
                  className="rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#061018]"
                  style={{ backgroundColor: project.accent }}
                >
                  {project.code}
                </span>
                {project.flagship && (
                  <span className="rounded border border-cyan-400/40 bg-[#07090d]/85 px-1.5 py-0.5 font-mono text-[9.5px] text-cyan-300 backdrop-blur-sm">
                    FLAGSHIP
                  </span>
                )}
              </div>
              <div className="absolute bottom-3 right-3 rounded-lg border border-slate-700/80 bg-[#07090d]/85 px-2.5 py-1 text-right backdrop-blur-md">
                <div className="font-display text-sm font-bold text-slate-50">
                  {project.headlineMetric.value}
                </div>
                <div className="font-mono text-[9px] text-slate-400">{project.headlineMetric.label}</div>
              </div>
            </button>

            {/* Details */}
            <div className="flex flex-1 flex-col p-5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                {project.category}
              </div>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-100">{project.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{project.tagline}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stackTags.slice(0, 5).map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-slate-800 bg-[#0c121c] px-2 py-0.5 font-mono text-[10px] text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3.5 mt-auto">
                <span
                  title={project.launchNote}
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9.5px] ${
                    project.launchTier === 'wake-aware'
                      ? 'border-amber-500/25 bg-amber-500/8 text-amber-300'
                      : 'border-emerald-500/25 bg-emerald-500/8 text-emerald-300'
                  }`}
                >
                  {project.launchTier === 'wake-aware' ? (
                    <Clock className="h-2.5 w-2.5" />
                  ) : (
                    <Zap className="h-2.5 w-2.5" />
                  )}
                  {project.launchTier === 'instant-demo'
                    ? 'Instant Demo'
                    : project.launchTier === 'instant-preview'
                      ? 'Instant Preview'
                      : '~20–40s Wake'}
                </span>

                <div className="flex items-center gap-1.5">
                  {project.isPrivateRepo ? (
                    <span
                      title="Private production repository"
                      className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-slate-900/70 px-2 py-1 text-[10.5px] text-slate-400"
                    >
                      <Lock className="h-3 w-3" /> Private
                    </span>
                  ) : (
                    project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#0d1420] px-2 py-1 text-[10.5px] text-slate-200 hover:border-cyan-500/40"
                      >
                        <GitBranch className="h-3 w-3 text-cyan-400" /> Repo
                      </a>
                    )
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#0d1420] px-2.5 py-1 text-[10.5px] font-medium text-slate-200 hover:border-cyan-500/50 hover:text-white"
                  >
                    Blueprint <ArrowUpRight className="h-3 w-3" />
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md bg-cyan-400 px-2.5 py-1 text-[10.5px] font-semibold text-[#061018] hover:bg-cyan-300"
                  >
                    Launch <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
