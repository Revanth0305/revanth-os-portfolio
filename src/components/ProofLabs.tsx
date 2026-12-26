import { useState } from 'react';
import {
  FlaskConical,
  ScanLine,
  ShieldCheck,
  Activity,
  CheckSquare,
  ExternalLink,
  ArrowUpRight,
  Zap,
} from 'lucide-react';
import { PROJECT_MAP } from '../data/projects';
import type { Project } from '../types';

interface ProofLabsProps {
  onSelectProject: (project: Project) => void;
}

export function ProofLabs({ onSelectProject }: ProofLabsProps) {
  const [ocrSplit, setOcrSplit] = useState(72);

  const fleetwise = PROJECT_MAP.fleetwise;
  const dermalens = PROJECT_MAP.dermalens;
  const docuverify = PROJECT_MAP.docuverify;
  const pulseguard = PROJECT_MAP.pulseguard;
  const testpilot = PROJECT_MAP.testpilot;

  return (
    <section id="proof-labs" aria-labelledby="proof-labs-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-cyan-400">
            <FlaskConical className="h-3.5 w-3.5" /> Proof Labs
          </span>
          <h2 id="proof-labs-heading" className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-100">
            Measured Engineering Transformations
          </h2>
        </div>
        <p className="font-mono text-[11px] text-slate-400">
          100% verified metrics from live deployments &amp; test runs
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* 1. DocuVerify OCR Jump Slider */}
        <article className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5 lg:col-span-2">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-indigo-300">
                <ScanLine className="h-3.5 w-3.5" /> DocuVerify IDP · Skewed-Scan OCR
              </span>
              <button
                type="button"
                onClick={() => onSelectProject(docuverify)}
                className="inline-flex items-center gap-1 font-mono text-[10.5px] text-cyan-300 hover:text-cyan-200"
              >
                Inspect <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
            <div className="mt-2 flex flex-wrap items-baseline gap-2.5">
              <span className="font-display text-2xl font-bold text-slate-400 line-through decoration-rose-500/70">
                36.7%
              </span>
              <span className="font-mono text-sm text-slate-500">→</span>
              <span className="font-display text-3xl font-bold text-emerald-400">90.6%</span>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                +53.9 pts Tesseract 5.5
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              Drag the pipeline slider to compare raw skewed scan output vs. OpenCV deskew + CLAHE + illumination normalization + Otsu thresholding.
            </p>

            {/* Interactive before/after comparison */}
            <div className="relative mt-4 overflow-hidden rounded-xl border border-slate-800 bg-[#06090f] p-4 font-mono text-[11px]">
              {/* Before layer */}
              <div className="flex items-center justify-between text-rose-300/80">
                <span>RAW SCAN (skewed, noisy)</span>
                <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-[10px]">36.7% acc</span>
              </div>
              <p className="mt-2 leading-relaxed text-slate-500 blur-[0.4px]">
                GST1N: 29AABCU96O3R1Z5 · 1NV: F\/-2O26/08l · T0TAL: R5. 1,42,8OO.OO · CG5T 9%: 1O,892
              </p>

              {/* After clipped overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#07111a] p-4"
                style={{ clipPath: `inset(0 ${100 - ocrSplit}% 0 0)` }}
              >
                <div className="flex items-center justify-between text-emerald-300">
                  <span>OPENCV + TESSERACT 5.5</span>
                  <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px]">90.6% acc</span>
                </div>
                <p className="mt-2 leading-relaxed text-slate-100">
                  GSTIN: <span className="text-cyan-300">29AABCU9603R1Z5</span> · INV: FW-2026/081 · TOTAL: ₹1,42,800.00 · Mod-36 ✓
                </p>
              </div>

              {/* Divider bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-[2px] bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                style={{ left: `${ocrSplit}%` }}
              />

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

          <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px] text-slate-400">
            <span className="rounded border border-slate-800 bg-[#0b111b] px-2 py-0.5">Mod-36 GSTIN</span>
            <span className="rounded border border-slate-800 bg-[#0b111b] px-2 py-0.5">CGST/SGST vs IGST</span>
            <span className="rounded border border-slate-800 bg-[#0b111b] px-2 py-0.5">3-Layer RapidFuzz</span>
            <span className="rounded border border-slate-800 bg-[#0b111b] px-2 py-0.5">4-Sheet .xlsx</span>
          </div>
        </article>

        {/* 2. DermaLens AI Grad-CAM */}
        <article className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-indigo-300">
                DermaLens AI · Grad-CAM
              </span>
              <button
                type="button"
                onClick={() => onSelectProject(dermalens)}
                className="inline-flex items-center gap-1 font-mono text-[10.5px] text-cyan-300 hover:text-cyan-200"
              >
                Inspect <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
            <div className="mt-2.5 overflow-hidden rounded-xl border border-slate-800">
              <img
                src={dermalens.screenshot}
                alt="DermaLens AI Grad-CAM explainability heatmap"
                loading="lazy"
                className="aspect-video w-full object-cover object-right-top"
              />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-indigo-500/20 bg-indigo-500/8 p-2">
                <div className="font-mono text-[9.5px] text-indigo-300/80">MACRO ROC-AUC</div>
                <div className="font-display text-lg font-bold text-slate-100">0.9608</div>
              </div>
              <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/8 p-2">
                <div className="font-mono text-[9.5px] text-emerald-300/80">SENSITIVITY</div>
                <div className="font-display text-lg font-bold text-slate-100">90.70%</div>
              </div>
            </div>
            <p className="mt-2 text-[11px] text-slate-400">
              15.83 MB dual-output ONNX · parity error 3.10 × 10⁻⁶ · RAM-only zero disk writes.
            </p>
          </div>
        </article>

        {/* 3. FleetWise Concurrency & Ledger */}
        <article className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-cyan-300">
                <ShieldCheck className="h-3.5 w-3.5" /> FleetWise · Flagship
              </span>
              <button
                type="button"
                onClick={() => onSelectProject(fleetwise)}
                className="inline-flex items-center gap-1 font-mono text-[10.5px] text-cyan-300 hover:text-cyan-200"
              >
                Inspect <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
            <div className="mt-2 font-display text-3xl font-bold text-slate-100">86.5%</div>
            <p className="font-mono text-[10.5px] text-emerald-400">JaCoCo line coverage · 30+1 backend tests</p>
            <ul className="mt-3 space-y-1.5 font-mono text-[11px] text-slate-300">
              <li>• Flyway V1–V9 PostgreSQL migrations</li>
              <li>• BIGINT paise double-entry ledger</li>
              <li>• UUID-ordered PESSIMISTIC_WRITE locks</li>
              <li>• Idempotency-Key (409 on mismatch)</li>
            </ul>
          </div>
          <a
            href={fleetwise.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-cyan-400 px-3 py-2 text-xs font-semibold text-[#061018] transition hover:bg-cyan-300"
          >
            <Zap className="h-3.5 w-3.5" /> Launch Browser Demo (?demo=1) <ExternalLink className="h-3 w-3" />
          </a>
        </article>

        {/* 4. PulseGuard PdM */}
        <article className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-purple-300">
                <Activity className="h-3.5 w-3.5" /> PulseGuard PdM
              </span>
              <button
                type="button"
                onClick={() => onSelectProject(pulseguard)}
                className="inline-flex items-center gap-1 font-mono text-[10.5px] text-cyan-300 hover:text-cyan-200"
              >
                Inspect <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-slate-100">0.9993</span>
              <span className="font-mono text-xs text-emerald-400">94.4% recall</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Dual-model <code className="font-mono text-slate-200">RandomForest</code> + <code className="font-mono text-slate-200">IsolationForest</code> pairing with a live 7-sensor What-If Simulator.
            </p>
            <div className="mt-3 overflow-hidden rounded-lg border border-slate-800">
              <img
                src={pulseguard.screenshot}
                alt="PulseGuard PdM analytics interface"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover object-top"
              />
            </div>
          </div>
        </article>

        {/* 5. TestPilot QA */}
        <article className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-emerald-300">
                <CheckSquare className="h-3.5 w-3.5" /> TestPilot QA
              </span>
              <button
                type="button"
                onClick={() => onSelectProject(testpilot)}
                className="inline-flex items-center gap-1 font-mono text-[10.5px] text-cyan-300 hover:text-cyan-200"
              >
                Inspect <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
            <div className="mt-2 font-display text-2xl font-bold text-slate-100">UI + API CI Proof</div>
            <p className="mt-1 text-xs text-slate-400">
              Playwright headless Chromium + httpx API assertions against a fault-injection target with HTML/JUnit CI exports and failure screenshots.
            </p>
            <div className="mt-3 overflow-hidden rounded-lg border border-slate-800">
              <img
                src={testpilot.screenshot}
                alt="TestPilot QA dashboard with automated test run reports"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover object-top"
              />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
