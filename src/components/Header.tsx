import { Search, Volume2, VolumeX, FileText, Cpu, Zap, Mail } from 'lucide-react';
import type { ViewMode } from '../types';
import { PROFILE } from '../data/profile';

interface HeaderProps {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
  onOpenPalette: () => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  syncedAgo: string;
}

export function Header({
  mode,
  onModeChange,
  onOpenPalette,
  onOpenResume,
  onOpenContact,
  sfxEnabled,
  onToggleSfx,
  syncedAgo,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#07090d]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
        {/* Brand */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md sm:gap-2.5"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-950/30 font-display text-xs font-bold text-slate-100 sm:h-8 sm:w-8 sm:text-sm">
            R
            <span className="animate-pulse-dot absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-[#07090d] bg-emerald-400" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-xs font-bold tracking-tight text-slate-100 group-hover:text-cyan-300 transition-colors sm:text-sm">
              {PROFILE.handle}
            </span>
            <span className="mt-0.5 hidden font-mono text-[10px] text-slate-500 sm:block">
              synced {syncedAgo}
            </span>
          </div>
        </a>

        {/* Dual Mode Switch */}
        <div
          role="tablist"
          aria-label="Viewing mode"
          className="flex shrink-0 items-center rounded-full border border-slate-800 bg-[#0c1017] p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'control'}
            onClick={() => onModeChange('control')}
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium transition-all sm:gap-1.5 sm:px-3 ${
              mode === 'control'
                ? 'bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">Control Plane</span>
            <span className="sm:hidden">OS</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'recruiter'}
            onClick={() => onModeChange('recruiter')}
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium transition-all sm:gap-1.5 sm:px-3 ${
              mode === 'recruiter'
                ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Zap className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">60s View</span>
            <span className="sm:hidden">60s</span>
          </button>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette (Ctrl+K)"
            className="inline-flex h-8 w-8 items-center justify-center gap-2 rounded-lg border border-slate-800 bg-[#0c1017] text-xs text-slate-300 transition hover:border-cyan-500/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:h-auto sm:w-auto sm:px-2.5 sm:py-1.5"
          >
            <Search className="h-3.5 w-3.5 text-slate-400" />
            <span className="hidden md:inline">Command</span>
            <kbd className="hidden rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0c1017] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald-500/40 hover:text-emerald-300 lg:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-emerald-400" />
            Resume
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            aria-label="Open contact modal"
            className="inline-flex h-8 w-8 items-center justify-center gap-1.5 rounded-lg bg-cyan-500/15 text-xs font-medium text-cyan-200 ring-1 ring-cyan-500/35 transition hover:bg-cyan-500/25 sm:h-auto sm:w-auto sm:px-2.5 sm:py-1.5"
          >
            <Mail className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Hire / Contact</span>
          </button>

          <button
            type="button"
            onClick={onToggleSfx}
            aria-pressed={sfxEnabled}
            title={sfxEnabled ? 'UI sound FX on (click to mute)' : 'UI sound FX off (click to enable)'}
            aria-label={sfxEnabled ? 'Disable UI sound effects' : 'Enable UI sound effects'}
            className="hidden h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-[#0c1017] text-slate-400 transition hover:border-slate-600 hover:text-slate-100 sm:inline-flex"
          >
            {sfxEnabled ? <Volume2 className="h-3.5 w-3.5 text-cyan-400" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
