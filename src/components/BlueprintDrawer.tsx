import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  GitBranch,
  FileCode2,
  Lock,
  Zap,
  Clock,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import type { Project } from '../types';
import { SKILL_MAP } from '../data/skills';

interface BlueprintDrawerProps {
  project: Project | null;
  onClose: () => void;
  onLaunchClick?: (project: Project) => void;
}

const ACCENT_CLASSES: Record<string, string> = {
  cyan: 'border-cyan-500/25 bg-cyan-500/8 text-cyan-200',
  emerald: 'border-emerald-500/25 bg-emerald-500/8 text-emerald-200',
  amber: 'border-amber-500/25 bg-amber-500/8 text-amber-200',
  violet: 'border-indigo-500/25 bg-indigo-500/8 text-indigo-200',
};

export function BlueprintDrawer({ project, onClose, onLaunchClick }: BlueprintDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Drawer panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-slate-800 bg-[#090d14] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800/90 bg-[#0b1019] px-5 py-4 sm:px-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span
                    className="rounded px-1.5 py-0.5 font-semibold text-[#07090d]"
                    style={{ backgroundColor: project.accent }}
                  >
                    {project.code}
                  </span>
                  <span className="text-slate-400">{project.category}</span>
                  {project.flagship && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-2 py-0.5 text-[10px] text-cyan-300">
                      <ShieldCheck className="h-3 w-3" /> Flagship
                    </span>
                  )}
                </div>
                <h2 id="drawer-title" className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-100">
                  {project.name}
                </h2>
                <p className="mt-1 text-sm text-slate-400">{project.tagline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close blueprint inspector"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0f1623] text-slate-400 transition hover:border-slate-600 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {/* Screenshot */}
              <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-[#06090f]">
                <img
                  src={project.screenshot}
                  alt={project.screenshotAlt}
                  className="aspect-video w-full object-cover object-top"
                />
                <div className="flex items-center justify-between gap-2 border-t border-slate-800/80 bg-[#0b1019]/95 px-3 py-2 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-mono text-slate-300">
                    {project.launchTier === 'wake-aware' ? (
                      <Clock className="h-3.5 w-3.5 text-amber-400" />
                    ) : (
                      <Zap className="h-3.5 w-3.5 text-emerald-400" />
                    )}
                    {project.launchLabel}
                  </span>
                  <span className="hidden text-slate-500 sm:inline">Verified live capture</span>
                </div>
              </div>

              {/* Wake-aware note */}
              <div
                className={`mt-3 rounded-lg border px-3.5 py-2.5 text-xs ${
                  project.launchTier === 'wake-aware'
                    ? 'border-amber-500/25 bg-amber-500/8 text-amber-200/90'
                    : 'border-emerald-500/25 bg-emerald-500/8 text-emerald-200/90'
                }`}
              >
                {project.launchNote}
              </div>

              {/* Action bar */}
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onLaunchClick?.(project)}
                  className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-[#061018] transition hover:bg-cyan-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {project.launchLabel}
                </a>
                {project.isPrivateRepo ? (
                  <span
                    title="Private production repository — demo runs isolated in browser"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300"
                  >
                    <Lock className="h-3.5 w-3.5 text-slate-400" />
                    Private Production Repo
                  </span>
                ) : (
                  project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0d1420] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-500/50 hover:text-white"
                    >
                      <GitBranch className="h-3.5 w-3.5 text-cyan-400" />
                      GitHub Repo
                    </a>
                  )
                )}
                {project.apiDocsUrl && (
                  <a
                    href={project.apiDocsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0d1420] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-indigo-400/50 hover:text-white"
                  >
                    <FileCode2 className="h-3.5 w-3.5 text-indigo-400" />
                    {project.apiDocsLabel || 'API Docs'}
                  </a>
                )}
              </div>

              {/* Verified Metrics */}
              <div className="mt-6">
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
                  Verified Metrics
                </h3>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className={`rounded-xl border p-3 ${ACCENT_CLASSES[m.accent || 'cyan']}`}
                    >
                      <div className="font-mono text-[10px] uppercase tracking-wider opacity-80">
                        {m.label}
                      </div>
                      <div className="mt-1 font-display text-xl font-bold text-slate-50">
                        {m.value}
                      </div>
                      {m.detail && <div className="mt-0.5 text-[11px] text-slate-300/80">{m.detail}</div>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture Flow */}
              <div className="mt-6">
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
                  Architecture Blueprint
                </h3>
                <div className="mt-2.5 flex flex-col gap-2">
                  {project.architecture.map((step, idx) => (
                    <div key={step.node} className="flex items-center gap-2">
                      <div className="flex flex-1 items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#0c121d] px-3.5 py-2.5">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] text-cyan-400">0{idx + 1}</span>
                            <span className="font-display text-sm font-semibold text-slate-100">
                              {step.node}
                            </span>
                          </div>
                          <div className="mt-0.5 text-xs text-slate-400">{step.sublabel}</div>
                        </div>
                        <span className="rounded border border-slate-700/80 bg-slate-900 px-1.5 py-0.5 font-mono text-[9.5px] uppercase text-slate-400">
                          {step.layer}
                        </span>
                      </div>
                      {idx < project.architecture.length - 1 && (
                        <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 text-slate-600 sm:block" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Decisions */}
              <div className="mt-6">
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
                  Key Engineering Decisions
                </h3>
                <div className="mt-2.5 space-y-2.5">
                  {project.decisions.map((d) => (
                    <div key={d.question} className="rounded-xl border border-slate-800/90 bg-[#0c121d] p-3.5">
                      <div className="font-display text-sm font-semibold text-cyan-200">{d.question}</div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{d.answer}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div className="mt-6">
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
                  System Highlights
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-6">
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
                  Stack &amp; Connected Layers
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.skillIds.map((sid) => {
                    const sk = SKILL_MAP[sid];
                    return sk ? (
                      <span
                        key={sid}
                        className="inline-flex items-center gap-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10.5px] text-cyan-200"
                      >
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: sk.color }} />
                        {sk.shortLabel}
                      </span>
                    ) : null;
                  })}
                  {project.stackTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-800 bg-[#0d131e] px-2 py-0.5 font-mono text-[10.5px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
