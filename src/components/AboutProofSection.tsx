import { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';
import { ArrowUpRight, ExternalLink, FileText, GitBranch, Globe, ScanLine } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECT_MAP } from '../data/projects';
import { formatRelativeTime } from '../hooks/useTelemetry';
import type { Project, TelemetryData } from '../types';

interface AboutProofSectionProps {
  telemetry: TelemetryData;
  onSelectProject: (project: Project) => void;
  onOpenResume: () => void;
}

const LIGHT_LANG_COLORS: Record<string, string> = {
  JavaScript: '#1c1d20',
  Python: '#455ce9',
  Java: '#0f766e',
  'C++': '#475569',
  MATLAB: '#b45309',
  Other: '#94a3b8',
};

export function AboutProofSection({ telemetry, onSelectProject, onOpenResume }: AboutProofSectionProps) {
  const [ocrSplit, setOcrSplit] = useState(72);
  const latestRepos = telemetry.github.repos.filter((r) => !r.isPrivate).slice(0, 6);
  const docuverify = PROJECT_MAP.docuverify;
  const fleetwise = PROJECT_MAP.fleetwise;
  const dermalens = PROJECT_MAP.dermalens;
  const pulseguard = PROJECT_MAP.pulseguard;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[#eaeaea] bg-[#fafafa] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] space-y-20 px-5 sm:px-8">
        {/* Editorial About + Experience */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#999d9e]">
              About
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#1c1d20] sm:text-[40px]"
            >
              Turning real ERP &amp; operations problems into shipped software.
            </h2>
            <p className="mt-5 text-[15.5px] leading-[1.7] text-[#4f5259]">
              {PROFILE.subheadline}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1c1d20] px-5 py-2.5 text-[13.5px] font-medium text-white transition hover:bg-[#455ce9]"
              >
                <FileText className="h-4 w-4" />
                View Resume (PDF)
              </button>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1c1d20]/18 bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#1c1d20] transition hover:border-[#1c1d20]"
              >
                LinkedIn <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7">
            {/* Experience */}
            <div className="hairline-t pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[#1c1d20]">
                  {PROFILE.experience.role}
                </h3>
                <span className="font-mono text-[12px] text-[#757880]">
                  {PROFILE.experience.period}
                </span>
              </div>
              <p className="mt-1 text-[14.5px] font-medium text-[#455ce9]">
                {PROFILE.experience.company}
              </p>
              <ul className="mt-3 space-y-2 text-[14px] leading-[1.65] text-[#4f5259]">
                {PROFILE.experience.bullets.map((b) => (
                  <li key={b}>— {b}</li>
                ))}
              </ul>
            </div>

            {/* Education */}
            <div className="hairline-t pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[#1c1d20]">
                  {PROFILE.education.degree}
                </h3>
                <span className="font-mono text-[12px] text-[#757880]">
                  {PROFILE.education.period}
                </span>
              </div>
              <p className="mt-1 text-[14.5px] text-[#4f5259]">
                {PROFILE.education.institution} ·{' '}
                <strong className="font-semibold text-[#1c1d20]">CGPA {PROFILE.education.cgpa}</strong>
              </p>
            </div>

            {/* Certifications */}
            <div className="hairline-t pt-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#999d9e]">
                Certifications &amp; Achievements
              </p>
              <ul className="mt-3 space-y-2 text-[14px] text-[#3a3d42]">
                {PROFILE.certifications.map((c) => (
                  <li key={c.title} className="flex flex-wrap items-baseline justify-between gap-2">
                    <span>
                      <strong className="font-medium text-[#1c1d20]">{c.title}</strong> — {c.issuer}
                    </span>
                    <span className="font-mono text-[11.5px] text-[#757880]">{c.period}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Measured Proof Highlights */}
        <div className="space-y-6">
          <div className="flex items-center gap-5">
            <span className="h-px flex-1 bg-[#dedede]" aria-hidden="true" />
            <h3 className="shrink-0 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#666970]">
              Verified Engineering Benchmarks
            </h3>
            <span className="h-px flex-1 bg-[#dedede]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            <button
              type="button"
              onClick={() => onSelectProject(fleetwise)}
              className="editorial-card group flex cursor-pointer flex-col rounded-[12px] p-5 text-left"
            >
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#999d9e]">
                FleetWise
              </span>
              <span className="mt-2 font-display text-[36px] font-bold tracking-[-0.03em] text-[#1c1d20]">
                86.5%
              </span>
              <span className="mt-1 text-[13px] text-[#666970]">
                JaCoCo line coverage · 30+1 backend tests · Flyway V1–V9
              </span>
              <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-medium text-[#455ce9]">
                Case study <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(dermalens)}
              className="editorial-card group flex cursor-pointer flex-col rounded-[12px] p-5 text-left"
            >
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#999d9e]">
                DermaLens AI
              </span>
              <span className="mt-2 font-display text-[36px] font-bold tracking-[-0.03em] text-[#1c1d20]">
                0.9608
              </span>
              <span className="mt-1 text-[13px] text-[#666970]">
                Macro ROC-AUC · 90.70% sensitivity · 15.83 MB ONNX
              </span>
              <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-medium text-[#455ce9]">
                Case study <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(pulseguard)}
              className="editorial-card group flex cursor-pointer flex-col rounded-[12px] p-5 text-left"
            >
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#999d9e]">
                PulseGuard PdM
              </span>
              <span className="mt-2 font-display text-[36px] font-bold tracking-[-0.03em] text-[#1c1d20]">
                0.9993
              </span>
              <span className="mt-1 text-[13px] text-[#666970]">
                ROC-AUC · 94.4% recall · RF + IsolationForest
              </span>
              <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-medium text-[#455ce9]">
                Case study <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(docuverify)}
              className="editorial-card group flex cursor-pointer flex-col rounded-[12px] p-5 text-left"
            >
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#999d9e]">
                DocuVerify IDP
              </span>
              <span className="mt-2 font-display text-[36px] font-bold tracking-[-0.03em] text-[#1c1d20]">
                90.6%
              </span>
              <span className="mt-1 text-[13px] text-[#666970]">
                Skewed-scan OCR accuracy (up from 36.7%) · Mod-36 GSTIN
              </span>
              <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-medium text-[#455ce9]">
                Case study <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>

          {/* Interactive OCR Pipeline Comparison (Clean Editorial White) */}
          <div className="rounded-[14px] border border-[#e6e6e4] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(17,17,17,0.08)] sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#1c1d20]">
                <ScanLine className="h-4 w-4 text-[#455ce9]" />
                Interactive Proof: DocuVerify OpenCV + Tesseract 5.5 Pipeline
              </div>
              <span className="font-mono text-[11px] text-[#757880]">
                Drag slider · 36.7% → 90.6%
              </span>
            </div>

            <div className="relative mt-4 overflow-hidden rounded-[10px] border border-[#eaeaea] bg-[#f7f6f3] p-4 font-mono text-[12px] sm:p-5">
              {/* Raw scan layer */}
              <div className="flex items-center justify-between text-[#9f1239]">
                <span>RAW SKEWED SCAN</span>
                <span className="rounded bg-rose-100 px-2 py-0.5 text-[10.5px]">36.7% accuracy</span>
              </div>
              <p className="mt-2 leading-relaxed text-[#8a8d94]">
                GST1N: 29AABCU96O3R1Z5 · 1NV: F\/-2O26/08l · T0TAL: R5. 1,42,8OO.OO · CG5T 9%: 1O,892
              </p>

              {/* Cleaned OCR overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-white p-4 sm:p-5"
                style={{ clipPath: `inset(0 ${100 - ocrSplit}% 0 0)` }}
              >
                <div className="flex items-center justify-between text-[#166534]">
                  <span>AFTER OPENCV + TESSERACT 5.5</span>
                  <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10.5px]">90.6% accuracy</span>
                </div>
                <p className="mt-2 leading-relaxed text-[#1c1d20]">
                  GSTIN: <span className="font-semibold text-[#455ce9]">29AABCU9603R1Z5</span> · INV: FW-2026/081 · TOTAL: ₹1,42,800.00 · Mod-36 ✓
                </p>
              </div>

              {/* Divider handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#455ce9]"
                style={{ left: `${ocrSplit}%` }}
              >
                <span className="absolute left-1/2 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#455ce9] bg-white text-[10px] font-bold text-[#455ce9] shadow-sm">
                  ↔
                </span>
              </div>

              <input
                type="range"
                min={5}
                max={95}
                value={ocrSplit}
                onChange={(e) => setOcrSplit(Number(e.target.value))}
                aria-label="Compare raw OCR output with OpenCV preprocessed OCR output"
                className="ocr-slider absolute inset-0 h-full w-full opacity-0"
              />
            </div>
          </div>
        </div>

        {/* Calm Open-Source Snapshot (Latest Repos + Clamped Languages Chart) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="min-w-0 overflow-hidden rounded-[14px] border border-[#e6e6e4] bg-white p-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="inline-flex items-center gap-2 font-display text-[17px] font-semibold text-[#1c1d20]">
                <GitBranch className="h-4 w-4 text-[#455ce9]" />
                Latest Shipped Repositories
              </h3>
              <span className="font-mono text-[11px] text-[#757880]">
                {telemetry.github.publicRepos} public repos
              </span>
            </div>
            <ul className="hairline-t mt-4 divide-y divide-[#efeff0]">
              {latestRepos.map((repo) => {
                const lang = repo.language || 'Docs';
                const dotColor = repo.language ? LIGHT_LANG_COLORS[repo.language] || '#64748b' : '#94a3b8';
                return (
                  <li key={repo.name}>
                    <a
                      href={`https://github.com/${telemetry.github.username}/${repo.name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 py-2.5 text-[13px] transition hover:text-[#455ce9]"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: dotColor }}
                          aria-hidden="true"
                        />
                        <span className="truncate font-mono text-[12px] font-medium text-[#1c1d20] group-hover:text-[#455ce9]">
                          {repo.name}
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2.5 font-mono text-[11px] text-[#757880]">
                        <span className="hidden rounded-full bg-[#f4f5f7] px-2 py-0.5 text-[10px] sm:inline">
                          {lang}
                        </span>
                        <span>{formatRelativeTime(repo.pushedAt)}</span>
                        <ExternalLink className="h-3 w-3 text-[#999d9e] group-hover:text-[#455ce9]" />
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="min-w-0 overflow-hidden rounded-[14px] border border-[#e6e6e4] bg-white p-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="inline-flex items-center gap-2 font-display text-[17px] font-semibold text-[#1c1d20]">
                <Globe className="h-4 w-4 text-[#455ce9]" />
                Repository Languages
              </h3>
              <span className="font-mono text-[11px] text-[#757880]">
                Owned public repos
              </span>
            </div>
            <div className="mt-4 h-[230px] w-full overflow-hidden">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={telemetry.github.languages}
                  layout="vertical"
                  margin={{ top: 4, right: 20, left: 6, bottom: 0 }}
                >
                  <XAxis
                    type="number"
                    domain={[0, 'dataMax']}
                    allowDecimals={false}
                    tick={{ fill: '#757880', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={78}
                    tick={{ fill: '#1c1d20', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(69, 92, 233, 0.06)' }}
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      borderColor: '#e6e6e4',
                      borderRadius: 10,
                      fontSize: 12,
                      color: '#1c1d20',
                      boxShadow: '0 10px 24px -10px rgba(0,0,0,0.12)',
                    }}
                  />
                  <Bar dataKey="repoCount" name="Repos" radius={[0, 4, 4, 0]} isAnimationActive={false}>
                    {telemetry.github.languages.map((entry) => (
                      <Cell key={entry.name} fill={LIGHT_LANG_COLORS[entry.name] || '#64748b'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
