import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';
import { Radio, GitBranch, Globe, RefreshCw, ShieldAlert, ExternalLink } from 'lucide-react';
import type { TelemetryData } from '../types';
import { formatRelativeTime } from '../hooks/useTelemetry';

interface TelemetryPanelProps {
  telemetry: TelemetryData;
}

export function TelemetryPanel({ telemetry }: TelemetryPanelProps) {
  const syncedAgo = formatRelativeTime(telemetry.generatedAt);
  const staticOkCount = telemetry.endpoints.filter((e) => e.status === 200).length;
  const staticCheckedTotal = telemetry.endpoints.filter((e) => e.status !== null).length;
  const languageColorMap = new Map(telemetry.github.languages.map((l) => [l.name, l.color]));
  const latestRepos = telemetry.github.repos
    .filter((r) => !r.isPrivate)
    .slice(0, 6);

  return (
    <section id="telemetry" aria-labelledby="telemetry-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-emerald-400">
            <Radio className="h-3.5 w-3.5" /> Automated Telemetry · $0 Cron
          </span>
          <h2 id="telemetry-heading" className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-100">
            Live GitHub &amp; Static Frontend Pulse
          </h2>
        </div>
        <a
          href={telemetry.workflowRunUrl || `https://github.com/${telemetry.github.username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10.5px] text-emerald-300 transition hover:bg-emerald-500/20"
        >
          <RefreshCw className="h-3 w-3" />
          Telemetry auto-synced {syncedAgo} via GitHub Actions
        </a>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="glass-panel rounded-xl p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Public Repos</div>
          <div className="mt-1 font-display text-2xl font-bold text-slate-100">{telemetry.github.publicRepos}</div>
          <div className="mt-0.5 font-mono text-[10px] text-slate-400">@{telemetry.github.username}</div>
        </div>
        <div className="glass-panel rounded-xl p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Recent Push Commits</div>
          <div className="mt-1 font-display text-2xl font-bold text-cyan-300">
            {telemetry.github.recentCommitsSample ?? '—'}
          </div>
          <div className="mt-0.5 font-mono text-[10px] text-slate-400">From GitHub Events API</div>
        </div>
        <div className="glass-panel rounded-xl p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Static Frontends 200</div>
          <div className="mt-1 font-display text-2xl font-bold text-emerald-400">
            {staticOkCount}/{staticCheckedTotal}
          </div>
          <div className="mt-0.5 font-mono text-[10px] text-slate-400">Zero cold-start pings</div>
        </div>
        <div className="glass-panel rounded-xl p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Latest Repo Push</div>
          <div className="mt-1 font-display text-2xl font-bold text-slate-100">
            {formatRelativeTime(telemetry.github.latestPushAt)}
          </div>
          <div className="mt-0.5 font-mono text-[10px] text-slate-400">
            {telemetry.github.latestPushAt.slice(0, 10)}
          </div>
        </div>
      </div>

      {/* Activity Feed & Language Breakdown */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="glass-panel min-w-0 overflow-hidden rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <h3 className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-slate-100">
              <GitBranch className="h-4 w-4 text-cyan-400" /> Latest Shipped Repositories
            </h3>
            <span className="font-mono text-[10px] text-slate-500">Most recently pushed</span>
          </div>
          <ul className="mt-3.5 divide-y divide-slate-800/60">
            {latestRepos.map((repo) => {
              const langLabel = repo.language || 'Docs';
              const dotColor = repo.language ? languageColorMap.get(repo.language) || '#64748b' : '#64748b';
              return (
                <li key={repo.name}>
                  <a
                    href={`https://github.com/${telemetry.github.username}/${repo.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 py-2 text-xs transition hover:text-cyan-200"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: dotColor }}
                        aria-hidden="true"
                      />
                      <span className="truncate font-mono text-[11.5px] font-medium text-slate-200 group-hover:text-cyan-300">
                        {repo.name}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-2.5 font-mono text-[10px]">
                      <span className="hidden rounded border border-slate-800 bg-[#0b1019] px-1.5 py-0.5 text-slate-400 sm:inline">
                        {langLabel}
                      </span>
                      <span className="text-slate-500">{formatRelativeTime(repo.pushedAt)}</span>
                      <ExternalLink className="h-3 w-3 text-slate-600 transition group-hover:text-cyan-400" />
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="glass-panel min-w-0 overflow-hidden rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <h3 className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-slate-100">
              <Globe className="h-4 w-4 text-indigo-400" /> Repository Languages
            </h3>
            <span className="font-mono text-[10px] text-slate-500">Owned public repos</span>
          </div>
          <div className="mt-4 h-48 w-full overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={telemetry.github.languages}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 10, bottom: 0 }}
              >
                <XAxis
                  type="number"
                  domain={[0, 'dataMax']}
                  allowDecimals={false}
                  tick={{ fill: '#64748b', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis type="category" dataKey="name" width={72} tick={{ fill: '#cbd5e1', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(129,140,248,0.08)' }}
                  contentStyle={{
                    backgroundColor: '#0b1018',
                    borderColor: 'rgba(148,163,184,0.2)',
                    borderRadius: 10,
                    fontSize: 11,
                    color: '#e6edf5',
                  }}
                />
                <Bar dataKey="repoCount" name="Repos" radius={[0, 4, 4, 0]} isAnimationActive={false}>
                  {telemetry.github.languages.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Endpoint checks table */}
      <div className="glass-panel overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 px-5 py-3">
          <h3 className="font-display text-sm font-semibold text-slate-100">
            Static Frontend Checks (Wake-Safe)
          </h3>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
            <ShieldAlert className="h-3 w-3 text-amber-400" /> Free-tier APIs intentionally skipped to keep idle cost at $0
          </span>
        </div>
        <div className="grid grid-cols-1 divide-y divide-slate-800/60 sm:grid-cols-2 sm:divide-y-0">
          {telemetry.endpoints.map((ep) => (
            <div
              key={ep.id}
              className="flex items-center justify-between gap-3 px-5 py-2.5 sm:border-b sm:border-slate-800/50"
            >
              <div className="min-w-0">
                <div className="truncate font-display text-xs font-semibold text-slate-200">{ep.name}</div>
                <div className="truncate font-mono text-[10px] text-slate-500">{ep.note}</div>
              </div>
              {ep.status === 200 ? (
                <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                  HTTP 200
                </span>
              ) : ep.status === null && ep.ok ? (
                <span className="shrink-0 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-200">
                  Skip Ping
                </span>
              ) : (
                <span className="shrink-0 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                  {ep.status ? `HTTP ${ep.status}` : 'Unreachable'}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
