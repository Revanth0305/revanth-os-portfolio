import { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  ExternalLink,
  Terminal as TerminalIcon,
  Briefcase,
  GraduationCap,
  Award,
  Github,
  Linkedin,
  Mail,
  Zap,
  Search,
  ChevronRight,
} from 'lucide-react';
import { PROFILE } from './data/profile';
import { PROJECTS, PROJECT_MAP } from './data/projects';
import { useTelemetry, formatRelativeTime } from './hooks/useTelemetry';
import { playUiTone } from './utils/sfx';
import type { Project, ViewMode } from './types';
import { BootStrip } from './components/BootStrip';
import { Header } from './components/Header';
import { TopologyGraph } from './components/TopologyGraph';
import { ProofLabs } from './components/ProofLabs';
import { ProjectCardGrid } from './components/ProjectCardGrid';
import { TerminalConsole } from './components/TerminalConsole';
import { TelemetryPanel } from './components/TelemetryPanel';
import { RecruiterView } from './components/RecruiterView';
import { BlueprintDrawer } from './components/BlueprintDrawer';
import { CommandPalette } from './components/CommandPalette';
import { ResumeModal } from './components/ResumeModal';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const { telemetry } = useTelemetry();
  const [mode, setMode] = useState<ViewMode>('control');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeSkillId, setActiveSkillId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [externalCommand, setExternalCommand] = useState<{ cmd: string; nonce: number } | null>(null);

  const syncedAgo = formatRelativeTime(telemetry.generatedAt);

  const handleSelectProject = useCallback(
    (project: Project) => {
      playUiTone('open', sfxEnabled);
      setSelectedProject(project);
    },
    [sfxEnabled]
  );

  const handleModeChange = useCallback(
    (next: ViewMode) => {
      playUiTone('click', sfxEnabled);
      setMode(next);
    },
    [sfxEnabled]
  );

  const handleToggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      if (next) playUiTone('success', true);
      return next;
    });
  }, []);

  const handleRunTerminalCommand = useCallback(
    (cmd: string) => {
      playUiTone('command', sfxEnabled);
      setMode('control');
      setExternalCommand({ cmd, nonce: Date.now() });
    },
    [sfxEnabled]
  );

  return (
    <div id="top" className="relative min-h-screen text-[#e6edf5]">
      <BootStrip systemCount={PROJECTS.length} syncedLabel={syncedAgo} />

      <Header
        mode={mode}
        onModeChange={handleModeChange}
        onOpenPalette={() => {
          playUiTone('click', sfxEnabled);
          setPaletteOpen(true);
        }}
        onOpenResume={() => {
          playUiTone('open', sfxEnabled);
          setResumeOpen(true);
        }}
        onOpenContact={() => {
          playUiTone('open', sfxEnabled);
          setContactOpen(true);
        }}
        sfxEnabled={sfxEnabled}
        onToggleSfx={handleToggleSfx}
        syncedAgo={syncedAgo}
      />

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 sm:pt-10">
        <AnimatePresence mode="wait">
          {mode === 'recruiter' ? (
            <motion.div
              key="recruiter-mode"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <RecruiterView
                onSelectProject={handleSelectProject}
                onOpenResume={() => setResumeOpen(true)}
                onOpenContact={() => setContactOpen(true)}
              />
            </motion.div>
          ) : (
            <motion.div
              key="control-mode"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-12 sm:space-y-16"
            >
              {/* Hero Control Header */}
              <section className="space-y-6">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300">
                    <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    8 Live Systems Indexed · $0 Infra
                  </span>
                  <span className="rounded-full border border-slate-800 bg-[#0c111b] px-2.5 py-0.5 text-slate-400">
                    {PROFILE.experience.role} · SixOrbit ERP
                  </span>
                  <span className="hidden rounded-full border border-slate-800 bg-[#0c111b] px-2.5 py-0.5 text-slate-400 sm:inline">
                    {PROFILE.location}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-8">
                    <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-slate-50 sm:text-5xl lg:text-[54px]">
                      Engineering{' '}
                      <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                        production systems
                      </span>{' '}
                      with measurable proof.
                    </h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                      {PROFILE.subheadline}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5 sm:flex-row lg:col-span-4 lg:flex-col">
                    <button
                      type="button"
                      onClick={() => handleSelectProject(PROJECT_MAP.fleetwise)}
                      className="inline-flex items-center justify-between gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/12 px-4 py-3 text-left text-xs font-semibold text-cyan-100 transition hover:bg-cyan-500/20"
                    >
                      <span className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-cyan-300" />
                        Inspect Flagship: FleetWise
                      </span>
                      <ChevronRight className="h-4 w-4 text-cyan-300" />
                    </button>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setResumeOpen(true)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#0c111b] px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-emerald-500/40 hover:text-emerald-200"
                      >
                        <FileText className="h-3.5 w-3.5 text-emerald-400" />
                        Resume PDF
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaletteOpen(true)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#0c111b] px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-cyan-500/40 hover:text-cyan-200"
                      >
                        <Search className="h-3.5 w-3.5 text-cyan-400" />
                        Ctrl + K
                      </button>
                    </div>
                  </div>
                </div>

                {/* Quick Metric Bar */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="glass-panel rounded-xl px-4 py-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">FleetWise Coverage</div>
                    <div className="mt-0.5 font-display text-xl font-bold text-emerald-400">86.5%</div>
                    <div className="font-mono text-[10px] text-slate-400">JaCoCo · 30+1 tests</div>
                  </div>
                  <div className="glass-panel rounded-xl px-4 py-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">DermaLens ROC-AUC</div>
                    <div className="mt-0.5 font-display text-xl font-bold text-indigo-300">0.9608</div>
                    <div className="font-mono text-[10px] text-slate-400">90.70% sensitivity</div>
                  </div>
                  <div className="glass-panel rounded-xl px-4 py-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">DocuVerify OCR</div>
                    <div className="mt-0.5 font-display text-xl font-bold text-cyan-300">36.7 → 90.6%</div>
                    <div className="font-mono text-[10px] text-slate-400">Skewed-scan jump</div>
                  </div>
                  <div className="glass-panel rounded-xl px-4 py-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">PulseGuard PdM</div>
                    <div className="mt-0.5 font-display text-xl font-bold text-purple-300">0.9993</div>
                    <div className="font-mono text-[10px] text-slate-400">ROC-AUC · 94.4% recall</div>
                  </div>
                </div>
              </section>

              {/* Centerpiece 3D/2D Interactive Topology */}
              <TopologyGraph
                onSelectProject={handleSelectProject}
                activeSkillId={activeSkillId}
                onSelectSkill={setActiveSkillId}
              />

              {/* Proof Labs Strip */}
              <ProofLabs onSelectProject={handleSelectProject} />

              {/* Filterable 8 Systems Grid */}
              <ProjectCardGrid
                activeSkillId={activeSkillId}
                onSelectSkill={setActiveSkillId}
                onSelectProject={handleSelectProject}
              />

              {/* Interactive CLI Terminal */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-cyan-400">
                      <TerminalIcon className="h-3.5 w-3.5" /> Developer Console
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-100">
                      Interactive Command Shell
                    </h2>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">
                    Try <code className="text-amber-300">sudo hire revanth</code>
                  </span>
                </div>
                <TerminalConsole
                  externalCommand={externalCommand}
                  onSelectProject={handleSelectProject}
                  onOpenResume={() => setResumeOpen(true)}
                  onOpenContact={() => setContactOpen(true)}
                  onCommandSound={(ok) => playUiTone(ok ? 'success' : 'click', sfxEnabled)}
                />
              </div>

              {/* Automated GitHub Telemetry */}
              <TelemetryPanel telemetry={telemetry} />

              {/* Experience & Education */}
              <section id="background" aria-labelledby="background-heading" className="space-y-4">
                <h2 id="background-heading" className="font-display text-2xl font-bold tracking-tight text-slate-100">
                  Experience, Education &amp; Credentials
                </h2>
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <div className="glass-panel rounded-2xl p-6">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                      <Briefcase className="h-3.5 w-3.5" /> Experience
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-slate-100">
                      {PROFILE.experience.role}
                    </h3>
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
                      <h3 className="mt-2 font-display text-lg font-bold text-slate-100">
                        {PROFILE.education.degree}
                      </h3>
                      <p className="text-sm font-medium text-slate-300">{PROFILE.education.institution}</p>
                      <p className="font-mono text-[11px] text-slate-400">
                        {PROFILE.education.period} · CGPA{' '}
                        <span className="text-emerald-300">{PROFILE.education.cgpa}</span>
                      </p>
                    </div>
                    <div className="border-t border-slate-800/80 pt-4">
                      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                        <Award className="h-3.5 w-3.5" /> Certifications
                      </div>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                        {PROFILE.certifications.map((c) => (
                          <li key={c.title} className="flex items-baseline justify-between gap-2">
                            <span>
                              <strong className="text-slate-100">{c.title}</strong> · {c.issuer}
                            </span>
                            <span className="shrink-0 font-mono text-[10px] text-slate-500">{c.period}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#06090e]/90">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="font-display text-sm font-bold text-slate-100">
              {PROFILE.handle} · {PROFILE.name}
            </div>
            <p className="mt-0.5 font-mono text-[11px] text-slate-500">
              $0 static architecture · React 19 + Three.js + Tailwind + GitHub Actions telemetry cron
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-cyan-300"
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-cyan-300"
            >
              <Linkedin className="h-3.5 w-3.5" /> LinkedIn
            </a>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="inline-flex items-center gap-1.5 hover:text-cyan-300"
            >
              <Mail className="h-3.5 w-3.5" /> Email
            </button>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-1.5 hover:text-emerald-300"
            >
              <FileText className="h-3.5 w-3.5" /> Resume
            </button>
            <a
              href={PROJECT_MAP.fleetwise.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10.5px] text-cyan-200 hover:bg-cyan-500/20"
            >
              FleetWise Demo <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <BlueprintDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        mode={mode}
        onModeChange={handleModeChange}
        onSelectProject={handleSelectProject}
        onSelectSkill={setActiveSkillId}
        onOpenResume={() => setResumeOpen(true)}
        onOpenContact={() => setContactOpen(true)}
        onRunTerminalCommand={handleRunTerminalCommand}
        sfxEnabled={sfxEnabled}
        onToggleSfx={handleToggleSfx}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        onCopied={() => playUiTone('success', sfxEnabled)}
      />
    </div>
  );
}
