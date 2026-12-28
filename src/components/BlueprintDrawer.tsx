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
  CheckCircle2,
} from 'lucide-react';
import type { Project } from '../types';

interface BlueprintDrawerProps {
  project: Project | null;
  onClose: () => void;
  onLaunchClick?: (project: Project) => void;
}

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
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#111111]/45 backdrop-blur-[2px]"
          />

          {/* Light Editorial Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-hidden bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#eaeaea] bg-white px-6 py-5 sm:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#757880]">
                  <span>{project.code}</span>
                  <span>·</span>
                  <span>{project.category}</span>
                  {project.flagship && (
                    <span className="rounded-full bg-[#455ce9]/10 px-2 py-0.5 font-medium text-[#455ce9]">
                      Flagship
                    </span>
                  )}
                </div>
                <h2
                  id="drawer-title"
                  className="mt-1.5 font-display text-[28px] font-bold tracking-[-0.03em] text-[#1c1d20]"
                >
                  {project.name}
                </h2>
                <p className="mt-1 text-[14px] text-[#666970]">{project.tagline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#e0e0dc] bg-white text-[#1c1d20] transition hover:border-[#1c1d20] hover:bg-[#1c1d20] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
              {/* Screenshot Frame */}
              <div className="overflow-hidden rounded-[12px] border border-[#e6e6e4] bg-[#f4f5f7] p-2.5">
                <img
                  src={project.screenshot}
                  alt={project.screenshotAlt}
                  className="aspect-video w-full rounded-[6px] border border-black/5 object-cover object-top"
                />
              </div>

              {/* Wake-aware status notice */}
              <div
                className={`mt-4 flex items-center gap-2 rounded-[10px] border px-4 py-2.5 text-[12.5px] ${
                  project.launchTier === 'wake-aware'
                    ? 'border-amber-200 bg-amber-50 text-amber-900'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-900'
                }`}
              >
                {project.launchTier === 'wake-aware' ? (
                  <Clock className="h-4 w-4 shrink-0 text-amber-600" />
                ) : (
                  <Zap className="h-4 w-4 shrink-0 text-emerald-600" />
                )}
                <span>{project.launchNote}</span>
              </div>

              {/* Action buttons */}
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onLaunchClick?.(project)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#455ce9] px-5 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#334bd3]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {project.launchLabel}
                </a>
                {project.isPrivateRepo ? (
                  <span
                    title="Private production repository — demo runs isolated in browser"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#e0e0dc] bg-[#fafafa] px-4 py-2.5 text-[13px] font-medium text-[#666970]"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Private Repo
                  </span>
                ) : (
                  project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#1c1d20]/18 bg-white px-4 py-2.5 text-[13px] font-medium text-[#1c1d20] transition hover:border-[#1c1d20]"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      GitHub Repo
                    </a>
                  )
                )}
                {project.apiDocsUrl && (
                  <a
                    href={project.apiDocsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#1c1d20]/18 bg-white px-4 py-2.5 text-[13px] font-medium text-[#1c1d20] transition hover:border-[#1c1d20]"
                  >
                    <FileCode2 className="h-3.5 w-3.5" />
                    {project.apiDocsLabel || 'API Docs'}
                  </a>
                )}
              </div>

              {/* Verified Metrics */}
              <div className="mt-8">
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#999d9e]">
                  Verified Metrics
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-[10px] border border-[#eaeaea] bg-[#fafafa] p-4"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#757880]">
                        {m.label}
                      </div>
                      <div className="mt-1 font-display text-[22px] font-bold tracking-tight text-[#1c1d20]">
                        {m.value}
                      </div>
                      {m.detail && (
                        <div className="mt-0.5 text-[11.5px] text-[#666970]">{m.detail}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Overview */}
              <div className="mt-8">
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#999d9e]">
                  Overview
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#3a3d42]">
                  {project.summary}
                </p>
              </div>

              {/* Architecture Flow */}
              <div className="mt-8">
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#999d9e]">
                  Architecture Flow
                </h3>
                <div className="hairline-t mt-3">
                  {project.architecture.map((step, idx) => (
                    <div
                      key={step.node}
                      className="hairline-b flex items-center justify-between gap-3 py-3"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 font-mono text-[11px] text-[#455ce9]">0{idx + 1}</span>
                        <div>
                          <div className="font-display text-[15px] font-semibold text-[#1c1d20]">
                            {step.node}
                          </div>
                          <div className="text-[12.5px] text-[#666970]">{step.sublabel}</div>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#f4f5f7] px-2.5 py-0.5 font-mono text-[10px] uppercase text-[#666970]">
                        {step.layer}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Decisions */}
              <div className="mt-8">
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#999d9e]">
                  Key Engineering Decisions
                </h3>
                <div className="mt-3 space-y-3">
                  {project.decisions.map((d) => (
                    <div
                      key={d.question}
                      className="rounded-[10px] border border-[#eaeaea] bg-[#fafafa] p-4"
                    >
                      <div className="font-display text-[15px] font-semibold text-[#1c1d20]">
                        {d.question}
                      </div>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4f5259]">{d.answer}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div className="mt-8">
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#999d9e]">
                  Highlights
                </h3>
                <ul className="mt-3 space-y-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#3a3d42]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack Tags */}
              <div className="mt-8 pb-4">
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#999d9e]">
                  Tech Stack
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stackTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#e6e6e4] bg-white px-3 py-1 font-mono text-[11px] text-[#3a3d42]"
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
