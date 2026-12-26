import { useEffect } from 'react';
import { Command } from 'cmdk';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Terminal,
  FileText,
  Mail,
  Zap,
  Cpu,
  ExternalLink,
  Layers,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { SKILLS } from '../data/skills';
import type { Project, ViewMode } from '../types';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
  onSelectProject: (project: Project) => void;
  onSelectSkill: (skillId: string | null) => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
  onRunTerminalCommand: (cmd: string) => void;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  mode,
  onModeChange,
  onSelectProject,
  onSelectSkill,
  onOpenResume,
  onOpenContact,
  onRunTerminalCommand,
  sfxEnabled,
  onToggleSfx,
}: CommandPaletteProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  const runAndClose = (fn: () => void) => {
    onOpenChange(false);
    fn();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => onOpenChange(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0b1018]/98 shadow-2xl shadow-cyan-950/30"
          >
            <Command label="REVANTH.OS Command Palette" loop>
              <div className="flex items-center gap-2.5 border-b border-slate-800 px-4 py-3">
                <Search className="h-4 w-4 shrink-0 text-cyan-400" />
                <Command.Input
                  autoFocus
                  placeholder="Jump to a system, filter stack, or run a command…"
                  className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
                />
                <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                  ESC
                </kbd>
              </div>

              <Command.List className="max-h-[380px] overflow-y-auto p-2">
                <Command.Empty className="py-8 text-center font-mono text-xs text-slate-500">
                  No matching systems or commands.
                </Command.Empty>

                <Command.Group heading="Quick Actions">
                  <Command.Item
                    value="toggle recruiter 60s view control plane"
                    onSelect={() => runAndClose(() => onModeChange(mode === 'control' ? 'recruiter' : 'control'))}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs text-slate-200 transition"
                  >
                    <span className="flex items-center gap-2.5">
                      {mode === 'control' ? (
                        <Zap className="cmdk-icon h-4 w-4 text-emerald-400" />
                      ) : (
                        <Cpu className="cmdk-icon h-4 w-4 text-cyan-400" />
                      )}
                      Switch to {mode === 'control' ? '60s Recruiter View' : 'Control Plane Mode'}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">view</span>
                  </Command.Item>

                  <Command.Item
                    value="open resume pdf download overleaf"
                    onSelect={() => runAndClose(onOpenResume)}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs text-slate-200 transition"
                  >
                    <span className="flex items-center gap-2.5">
                      <FileText className="cmdk-icon h-4 w-4 text-emerald-400" />
                      Open Resume PDF (Times New Roman, 1 page)
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">pdf</span>
                  </Command.Item>

                  <Command.Item
                    value="contact hire email mailto"
                    onSelect={() => runAndClose(onOpenContact)}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs text-slate-200 transition"
                  >
                    <span className="flex items-center gap-2.5">
                      <Mail className="cmdk-icon h-4 w-4 text-cyan-400" />
                      Open Contact / Hire Revanth
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">contact</span>
                  </Command.Item>

                  <Command.Item
                    value="sudo hire revanth easter egg terminal"
                    onSelect={() => runAndClose(() => onRunTerminalCommand('sudo hire revanth'))}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs text-slate-200 transition"
                  >
                    <span className="flex items-center gap-2.5">
                      <Sparkles className="cmdk-icon h-4 w-4 text-amber-400" />
                      Run <code className="font-mono text-cyan-300">sudo hire revanth</code>
                    </span>
                    <span className="font-mono text-[10px] text-amber-400/80">cli</span>
                  </Command.Item>

                  <Command.Item
                    value="sound fx audio toggle mute"
                    onSelect={() => runAndClose(onToggleSfx)}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs text-slate-200 transition"
                  >
                    <span className="flex items-center gap-2.5">
                      {sfxEnabled ? (
                        <Volume2 className="cmdk-icon h-4 w-4 text-cyan-400" />
                      ) : (
                        <VolumeX className="cmdk-icon h-4 w-4 text-slate-400" />
                      )}
                      {sfxEnabled ? 'Mute UI Sound FX' : 'Enable Subtle UI Sound FX'}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">{sfxEnabled ? 'on' : 'off'}</span>
                  </Command.Item>
                </Command.Group>

                <Command.Group heading="Inspect Systems (8 Live)">
                  {PROJECTS.map((p) => (
                    <Command.Item
                      key={p.id}
                      value={`inspect ${p.name} ${p.category} ${p.stackTags.join(' ')}`}
                      onSelect={() => runAndClose(() => onSelectProject(p))}
                      className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs text-slate-200 transition"
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: p.accent }} />
                        <span className="font-medium">{p.name}</span>
                        <span className="hidden truncate font-mono text-[10px] text-slate-500 sm:inline">
                          {p.category}
                        </span>
                      </span>
                      <span className="ml-2 shrink-0 font-mono text-[10px] text-cyan-300">
                        {p.headlineMetric.value}
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Filter Topology by Layer">
                  {SKILLS.map((s) => (
                    <Command.Item
                      key={s.id}
                      value={`skill filter ${s.label} ${s.shortLabel}`}
                      onSelect={() =>
                        runAndClose(() => {
                          onModeChange('control');
                          onSelectSkill(s.id);
                          document.getElementById('topology')?.scrollIntoView({ behavior: 'smooth' });
                        })
                      }
                      className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs text-slate-200 transition"
                    >
                      <span className="flex items-center gap-2.5">
                        <Layers className="cmdk-icon h-3.5 w-3.5" style={{ color: s.color }} />
                        {s.label}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">layer</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Terminal Commands">
                  {['whoami', 'ls projects', 'skills --backend', 'cat metrics', 'resume', 'contact'].map((cmd) => (
                    <Command.Item
                      key={cmd}
                      value={`terminal run ${cmd}`}
                      onSelect={() => runAndClose(() => onRunTerminalCommand(cmd))}
                      className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs text-slate-200 transition"
                    >
                      <span className="flex items-center gap-2.5 font-mono">
                        <Terminal className="cmdk-icon h-3.5 w-3.5 text-cyan-400" />
                        {cmd}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">exec</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Direct Live Launch">
                  {PROJECTS.slice(0, 3).map((p) => (
                    <Command.Item
                      key={`launch-${p.id}`}
                      value={`launch open demo ${p.name}`}
                      onSelect={() => runAndClose(() => window.open(p.liveUrl, '_blank', 'noopener,noreferrer'))}
                      className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs text-slate-200 transition"
                    >
                      <span className="flex items-center gap-2.5">
                        <ExternalLink className="cmdk-icon h-3.5 w-3.5 text-emerald-400" />
                        Launch {p.name}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">new tab</span>
                    </Command.Item>
                  ))}
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
