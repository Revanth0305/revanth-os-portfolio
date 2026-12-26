import { useEffect, useRef, useState } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import type { Project } from '../types';

interface TerminalLine {
  id: number;
  kind: 'input' | 'output' | 'accent' | 'error';
  text: string;
}

interface TerminalConsoleProps {
  externalCommand: { cmd: string; nonce: number } | null;
  onSelectProject: (project: Project) => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
  onCommandSound?: (ok: boolean) => void;
}

const SUGGESTED_COMMANDS = [
  'whoami',
  'ls projects',
  'inspect fleetwise',
  'inspect dermalens',
  'skills --backend',
  'cat metrics',
  'resume',
  'contact',
  'sudo hire revanth',
];

const INITIAL_LINES: TerminalLine[] = [
  { id: 1, kind: 'accent', text: 'REVANTH.OS Interactive Shell v1.0 · Zero backend · $0 compute' },
  { id: 2, kind: 'output', text: 'Type a command or click any chip below. Try: help, ls projects, sudo hire revanth' },
];

export function TerminalConsole({
  externalCommand,
  onSelectProject,
  onOpenResume,
  onOpenContact,
  onCommandSound,
}: TerminalConsoleProps) {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const nextId = useRef(3);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const lastNonceRef = useRef<number | null>(null);

  const pushLines = (newEntries: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev.slice(-80),
      ...newEntries.map((entry) => ({ ...entry, id: nextId.current++ })),
    ]);
  };

  const execute = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();

    setHistory((prev) => [cmd, ...prev.slice(0, 24)]);
    setHistoryIdx(-1);
    setInput('');

    const out: Omit<TerminalLine, 'id'>[] = [{ kind: 'input', text: `revanth@os:~$ ${cmd}` }];
    let success = true;

    if (lower === 'clear') {
      setLines(INITIAL_LINES);
      onCommandSound?.(true);
      return;
    } else if (lower === 'help') {
      out.push(
        { kind: 'accent', text: 'Available commands:' },
        { kind: 'output', text: '  whoami              → Profile, current role & education' },
        { kind: 'output', text: '  ls projects         → List all 8 deployed systems + headline metric' },
        { kind: 'output', text: '  inspect <slug>      → Open Blueprint Drawer (e.g. inspect fleetwise)' },
        { kind: 'output', text: '  skills --backend    → Backend, data & security engineering stack' },
        { kind: 'output', text: '  skills --ai         → PyTorch, ONNX, OpenCV, OCR & ML stack' },
        { kind: 'output', text: '  cat metrics         → Print verified benchmark highlights' },
        { kind: 'output', text: '  resume              → Open embedded Times New Roman PDF resume' },
        { kind: 'output', text: '  contact             → Open contact modal (copy email / mailto)' },
        { kind: 'output', text: '  sudo hire revanth   → Run recruiter fast-track handshake' },
        { kind: 'output', text: '  clear               → Reset console output' }
      );
    } else if (lower === 'whoami') {
      out.push(
        { kind: 'accent', text: `${PROFILE.name} — ${PROFILE.roleTitle}` },
        { kind: 'output', text: `Current Role : ${PROFILE.experience.role} | ${PROFILE.experience.company} (${PROFILE.experience.period})` },
        { kind: 'output', text: `Education    : ${PROFILE.education.degree}, ${PROFILE.education.institution} (${PROFILE.education.period}) · CGPA ${PROFILE.education.cgpa}` },
        { kind: 'output', text: `Location     : ${PROFILE.location}` },
        { kind: 'output', text: `GitHub       : ${PROFILE.githubUrl}` },
        { kind: 'output', text: `LinkedIn     : ${PROFILE.linkedinUrl}` }
      );
    } else if (lower === 'ls projects' || lower === 'ls') {
      out.push({ kind: 'accent', text: 'INDEX   SYSTEM                           METRIC               LAUNCH TIER' });
      for (const p of PROJECTS) {
        const name = p.shortName.padEnd(32);
        const metric = p.headlineMetric.value.padEnd(20);
        const tier = p.launchTier === 'instant-demo' ? 'instant (?demo=1)' : p.launchTier === 'instant-preview' ? 'instant preview' : 'wake-aware';
        out.push({ kind: 'output', text: `${p.code}  ${name} ${metric} ${tier}` });
      }
      out.push({ kind: 'output', text: 'Tip: run "inspect fleetwise" or "inspect dermalens" to open architecture blueprint.' });
    } else if (lower.startsWith('inspect ')) {
      const target = lower.replace('inspect ', '').trim();
      const match = PROJECTS.find(
        (p) =>
          p.slug === target ||
          p.id === target ||
          p.name.toLowerCase().includes(target) ||
          p.shortName.toLowerCase().includes(target)
      );
      if (match) {
        out.push({
          kind: 'accent',
          text: `Opening Blueprint Inspector → ${match.name} (${match.headlineMetric.value} ${match.headlineMetric.label})`,
        });
        onSelectProject(match);
      } else {
        success = false;
        out.push({
          kind: 'error',
          text: `System "${target}" not found. Try: fleetwise, dermalens, docuverify, bi-dashboard, testpilot, pulseguard, leadforge, ai-workspace`,
        });
      }
    } else if (lower === 'skills --backend' || lower === 'skills') {
      out.push(
        { kind: 'accent', text: 'Backend & Data Engineering Stack:' },
        { kind: 'output', text: '  Java 21 · Spring Boot 4 · Spring Security (JWT/RBAC) · Hibernate/JPA · Flyway' },
        { kind: 'output', text: '  Python · FastAPI · SQLAlchemy · REST/OpenAPI · sqlparse AST validation' },
        { kind: 'output', text: '  PostgreSQL · MySQL · SQLite · H2 · Testcontainers · JaCoCo · Docker' }
      );
    } else if (lower === 'skills --ai') {
      out.push(
        { kind: 'accent', text: 'AI, Computer Vision & ML Stack:' },
        { kind: 'output', text: '  PyTorch · EfficientNet-B0 · ONNX Runtime (dual-output Grad-CAM)' },
        { kind: 'output', text: '  OpenCV (quality gating, deskew, CLAHE, Otsu) · Tesseract 5.5 OCR · RapidFuzz' },
        { kind: 'output', text: '  Scikit-learn (RandomForest + IsolationForest) · Pandas · IQR anomaly detection' }
      );
    } else if (lower === 'cat metrics') {
      out.push(
        { kind: 'accent', text: 'Verified Production Metrics (zero fabricated stats):' },
        { kind: 'output', text: '  FleetWise      : 86.5% JaCoCo · 30+1 JUnit/Testcontainers · V1–V9 Flyway · 9 Vitest suites' },
        { kind: 'output', text: '  DermaLens AI   : 0.9608 Macro ROC-AUC · 90.70% sensitivity · 15.83 MB ONNX (3.10×10⁻⁶ parity)' },
        { kind: 'output', text: '  DocuVerify IDP : 36.7% → 90.6% skewed-scan OCR · Mod-36 GSTIN · 3-layer RapidFuzz dedup' },
        { kind: 'output', text: '  BI Dashboard   : 34/34 Pytest · AST-validated NL-to-SQL · two-sided IQR outliers' },
        { kind: 'output', text: '  PulseGuard PdM : 0.9993 ROC-AUC · 94.4% recall · RandomForest + IsolationForest' }
      );
    } else if (lower === 'resume') {
      out.push({ kind: 'accent', text: `Opening embedded PDF viewer → ${PROFILE.resumeFilename}` });
      onOpenResume();
    } else if (lower === 'contact') {
      out.push({ kind: 'accent', text: `Opening contact terminal → ${PROFILE.email}` });
      onOpenContact();
    } else if (lower === 'sudo hire revanth') {
      out.push(
        { kind: 'accent', text: '[sudo] password for recruiter: ************** (verified via good taste)' },
        { kind: 'accent', text: '✓ Handshake accepted! Preparing interview packet…' },
        { kind: 'output', text: `  Direct Email : ${PROFILE.email}` },
        { kind: 'output', text: `  LinkedIn     : ${PROFILE.linkedinUrl}` },
        { kind: 'output', text: `  Resume PDF   : ${PROFILE.resumeFilename}` },
        { kind: 'output', text: '  Role Focus   : Full-Stack / Backend / AI-Enabled Software Engineering' }
      );
      onOpenContact();
    } else {
      success = false;
      out.push({ kind: 'error', text: `command not found: ${cmd}. Try "help" or click a command chip below.` });
    }

    pushLines(out);
    onCommandSound?.(success);
  };

  useEffect(() => {
    if (!externalCommand || externalCommand.nonce === lastNonceRef.current) return;
    lastNonceRef.current = externalCommand.nonce;
    execute(externalCommand.cmd);
    document.getElementById('terminal')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = SUGGESTED_COMMANDS.find((c) => c.startsWith(val));
      if (match) setInput(match);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <section
      id="terminal"
      aria-labelledby="terminal-heading"
      className="glass-panel overflow-hidden rounded-2xl border border-slate-800/90"
    >
      {/* Window header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#0a0f17] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <TerminalIcon className="ml-2 h-3.5 w-3.5 text-cyan-400" />
          <h2 id="terminal-heading" className="font-mono text-xs font-medium text-slate-300">
            revanth@os:~ — interactive-shell
          </h2>
        </div>
        <span className="hidden font-mono text-[10px] text-slate-500 sm:inline">Tab to autocomplete · ↑/↓ history</span>
      </div>

      {/* Output buffer */}
      <div
        ref={scrollRef}
        className="h-64 overflow-y-auto bg-[#06090f] px-4 py-3 font-mono text-[12px] leading-relaxed"
        role="log"
        aria-live="polite"
      >
        {lines.map((line) => (
          <div
            key={line.id}
            className={`whitespace-pre-wrap break-words ${
              line.kind === 'input'
                ? 'mt-1.5 font-semibold text-cyan-300'
                : line.kind === 'accent'
                  ? 'text-emerald-300'
                  : line.kind === 'error'
                    ? 'text-amber-300'
                    : 'text-slate-300'
            }`}
          >
            {line.text}
          </div>
        ))}
      </div>

      {/* Input form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          execute(input);
        }}
        className="flex items-center gap-2 border-t border-slate-800/80 bg-[#0a0f17] px-4 py-2.5"
      >
        <span className="shrink-0 font-mono text-xs font-semibold text-emerald-400">revanth@os:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Terminal command input"
          placeholder='help, ls projects, inspect fleetwise, sudo hire revanth…'
          spellCheck={false}
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent font-mono text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Run command"
          className="inline-flex shrink-0 items-center gap-1 rounded-md border border-cyan-500/35 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10.5px] font-medium text-cyan-200 transition hover:bg-cyan-500/20"
        >
          Run <CornerDownLeft className="h-3 w-3" />
        </button>
      </form>

      {/* Clickable chips */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-800/80 bg-[#080c13] px-4 py-2.5">
        {SUGGESTED_COMMANDS.map((cmd) => {
          const isEaster = cmd === 'sudo hire revanth';
          return (
            <button
              key={cmd}
              type="button"
              onClick={() => execute(cmd)}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10.5px] transition ${
                isEaster
                  ? 'border-amber-500/40 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20'
                  : 'border-slate-800 bg-[#0d1420] text-slate-300 hover:border-cyan-500/40 hover:text-cyan-200'
              }`}
            >
              {isEaster && <Sparkles className="h-3 w-3" />}
              {cmd}
            </button>
          );
        })}
      </div>
    </section>
  );
}
