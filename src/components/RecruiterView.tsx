import {
  FileText,
  Download,
  ExternalLink,
  Mail,
  Briefcase,
  GraduationCap,
  Award,
  Zap,
  Clock,
  GitBranch,
  Lock,
  ArrowUpRight,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import type { Project } from '../types';

interface RecruiterViewProps {
  onSelectProject: (project: Project) => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export function RecruiterView({ onSelectProject, onOpenResume, onOpenContact }: RecruiterViewProps) {
  return (
    <div className="space-y-8">
      {/* Executive Hero Card */}
      <section className="glass-panel rounded-2xl border border-emerald-500/20 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-emerald-300">
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5">
            60s Recruiter Fast-Track
          </span>
          <span className="text-slate-500">·</span>
          <span className="text-slate-300">{PROFILE.location}</span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
          {PROFILE.name}
        </h1>
        <p className="mt-1.5 font-display text-lg font-medium text-cyan-300">
          {PROFILE.roleTitle}
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {PROFILE.subheadline}
        </p>

        {/* Top Verified Numbers */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-[#0b1019] p-3.5">
            <div className="font-display text-2xl font-bold text-slate-50">8</div>
            <div className="mt-0.5 text-xs text-slate-400">Live deployed systems</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#0b1019] p-3.5">
            <div className="font-display text-2xl font-bold text-emerald-400">86.5%</div>
            <div className="mt-0.5 text-xs text-slate-400">FleetWise JaCoCo coverage</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#0b1019] p-3.5">
            <div className="font-display text-2xl font-bold text-indigo-300">0.9608</div>
            <div className="mt-0.5 text-xs text-slate-400">DermaLens Macro ROC-AUC</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#0b1019] p-3.5">
            <div className="font-display text-2xl font-bold text-cyan-300">90.6%</div>
            <div className="mt-0.5 text-xs text-slate-400">OCR accuracy (from 36.7%)</div>
          </div>
        </div>

        {/* 1-Click CTAs */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          <a
            href={PROFILE.resumePdfUrl}
            download={PROFILE.resumeFilename}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-xs font-semibold text-[#06130e] transition hover:bg-emerald-300"
          >
            <Download className="h-4 w-4" />
            Download 1-Page Resume (PDF)
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0d1420] px-4 py-2.5 text-xs font-medium text-slate-100 transition hover:border-emerald-500/40"
          >
            <FileText className="h-4 w-4 text-emerald-400" />
            Preview Resume
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/35 bg-cyan-500/10 px-4 py-2.5 text-xs font-medium text-cyan-200 transition hover:bg-cyan-500/20"
          >
            <Mail className="h-4 w-4" />
            {PROFILE.email}
          </button>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0c111a] px-3.5 py-2.5 text-xs font-medium text-slate-300 transition hover:border-slate-600 hover:text-white"
          >
            LinkedIn <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0c111a] px-3.5 py-2.5 text-xs font-medium text-slate-300 transition hover:border-slate-600 hover:text-white"
          >
            GitHub <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* Experience & Education */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-cyan-400">
            <Briefcase className="h-3.5 w-3.5" /> Current Experience
          </div>
          <h2 className="mt-2 font-display text-lg font-bold text-slate-100">
            {PROFILE.experience.role}
          </h2>
          <p className="text-sm font-medium text-slate-300">{PROFILE.experience.company}</p>
          <p className="font-mono text-[11px] text-slate-500">
            {PROFILE.experience.period} · {PROFILE.experience.location}
          </p>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300">
            {PROFILE.experience.bullets.map((b) => (
              <li key={b} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-indigo-300">
              <GraduationCap className="h-3.5 w-3.5" /> Education
            </div>
            <h2 className="mt-2 font-display text-lg font-bold text-slate-100">
              {PROFILE.education.degree}
            </h2>
            <p className="text-sm font-medium text-slate-300">{PROFILE.education.institution}</p>
            <p className="font-mono text-[11px] text-slate-400">
              {PROFILE.education.period} · CGPA <span className="text-emerald-300">{PROFILE.education.cgpa}</span>
            </p>
          </div>

          <div className="border-t border-slate-800 pt-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
              <Award className="h-3.5 w-3.5" /> Certifications &amp; Achievements
            </div>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
              {PROFILE.certifications.map((c) => (
                <li key={c.title} className="flex items-baseline justify-between gap-2">
                  <span>
                    <strong className="text-slate-100">{c.title}</strong> — {c.issuer}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-slate-500">{c.period}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* All 8 Live Systems Executive Grid */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-bold text-slate-100">All 8 Live Deployed Systems</h2>
          <span className="font-mono text-[11px] text-slate-400">Click Inspect for full blueprint</span>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="flex items-start justify-between gap-3 p-5 pb-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: project.accent }} />
                    <span className="text-slate-400">{project.category}</span>
                    {project.flagship && (
                      <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 text-cyan-300">FLAGSHIP</span>
                    )}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-slate-100">{project.name}</h3>
                </div>
                <div className="shrink-0 text-right">
                  <div className="font-display text-base font-bold text-cyan-300">
                    {project.headlineMetric.value}
                  </div>
                  <div className="font-mono text-[9.5px] text-slate-500">
                    {project.headlineMetric.label}
                  </div>
                </div>
              </div>

              <p className="px-5 text-xs leading-relaxed text-slate-300">{project.summary}</p>

              <div className="mt-3 flex flex-wrap gap-1.5 px-5">
                {project.stackTags.slice(0, 6).map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-slate-800 bg-[#0b1019] px-2 py-0.5 font-mono text-[10px] text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 bg-[#0a0f17]/70 px-5 py-3 mt-4">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                  {project.launchTier === 'wake-aware' ? (
                    <Clock className="h-3 w-3 text-amber-400" />
                  ) : (
                    <Zap className="h-3 w-3 text-emerald-400" />
                  )}
                  {project.launchTier === 'wake-aware' ? '~20–40s cold wake' : 'Instant load'}
                </span>
                <div className="flex items-center gap-2">
                  {project.isPrivateRepo ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-500">
                      <Lock className="h-3 w-3" /> Private
                    </span>
                  ) : (
                    project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2.5 py-1 text-[11px] text-slate-300 hover:border-cyan-500/40 hover:text-white"
                      >
                        <GitBranch className="h-3 w-3" /> Code
                      </a>
                    )
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2.5 py-1 text-[11px] text-slate-200 hover:border-cyan-500/40"
                  >
                    Inspect <ArrowUpRight className="h-3 w-3" />
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md bg-cyan-400 px-2.5 py-1 text-[11px] font-semibold text-[#061018] hover:bg-cyan-300"
                  >
                    Live <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Core Skills */}
      <section className="glass-panel rounded-2xl p-6">
        <h2 className="font-display text-lg font-bold text-slate-100">Technical Skills</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROFILE.skillGroups.map((g) => (
            <div key={g.label}>
              <h3 className="font-mono text-[10.5px] uppercase tracking-wider text-cyan-400">{g.label}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{g.items.join(' · ')}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
