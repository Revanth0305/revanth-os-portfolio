import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileText } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useReducedMotion } from '../hooks/useMediaPrefs';

interface SplitHeroProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export function SplitHero({ onOpenResume, onOpenContact }: SplitHeroProps) {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  // Percentage of full-color portrait shown from left (46 = splits right down the face center)
  const [split, setSplit] = useState(46);
  const [hoveredSide, setHoveredSide] = useState<'systems' | 'engineer' | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
    setSplit(pct);
    setHoveredSide(pct < 44 ? 'systems' : pct > 48 ? 'engineer' : null);
  };

  const handleReset = () => {
    setSplit(46);
    setHoveredSide(null);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#eaeaea] bg-white"
    >
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handleReset}
        className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-8 px-5 pb-12 pt-10 sm:px-8 lg:min-h-[600px] lg:grid-cols-12 lg:gap-4 lg:py-12"
      >
        {/* Left Discipline Block — Systems */}
        <motion.div
          initial={reduced ? false : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`order-2 text-center transition-opacity duration-300 lg:order-1 lg:col-span-3 lg:text-left ${
            hoveredSide === 'engineer' ? 'lg:opacity-45' : 'lg:opacity-100'
          }`}
        >
          <h1 className="font-display text-[44px] font-bold leading-none tracking-[-0.04em] text-[#1c1d20] sm:text-[56px] xl:text-[62px]">
            systems
          </h1>
          <p className="mx-auto mt-3.5 max-w-[260px] text-[15px] leading-[1.55] text-[#666970] lg:mx-0">
            Backend engineer designing multi-tenant APIs, ledgers &amp; reliable PostgreSQL systems.
          </p>
        </motion.div>

        {/* Center Interactive Split Portrait (Real Photo ↔ Graphite Sketch) */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex flex-col items-center lg:order-2 lg:col-span-6"
        >
          <div
            className="group relative aspect-square w-full max-w-[330px] select-none overflow-hidden rounded-[20px] border border-[#e6e6e4] bg-[#faf9f6] shadow-[0_28px_65px_-28px_rgba(17,17,17,0.22)] sm:max-w-[400px] lg:max-w-[440px]"
            aria-label="Interactive split portrait comparing Revanth's full-color photo and graphite engineering sketch"
          >
            {/* Base layer: Right side — Pixel-aligned graphite sketch */}
            <img
              src="/assets/revanth-sketch.jpg"
              alt="Graphite sketch portrait of Revanth Gowda P"
              className="pointer-events-none h-full w-full object-cover object-top"
              draggable={false}
            />

            {/* Subtle real code notations on the sketch half (Adham Dannaway tribute!) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 flex w-[48%] flex-col justify-between p-4 text-right font-mono text-[10px] leading-relaxed text-[#1c1d20]/45 sm:p-5 sm:text-[11px]"
            >
              <div>
                <div>@RestController</div>
                <div>Spring Boot 4.2</div>
              </div>
              <div className="space-y-0.5">
                <div>SELECT tenant_id</div>
                <div>FastAPI · ONNX</div>
                <div>React 19 · TS</div>
              </div>
            </div>

            {/* Overlay layer: Left side — Full-color real editorial photo */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                clipPath: `inset(0 ${100 - split}% 0 0)`,
                transition: reduced ? 'none' : 'clip-path 120ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <img
                src="/assets/revanth-photo.jpg"
                alt="Revanth Gowda P portrait in Bengaluru"
                className="h-full w-full object-cover object-top"
                draggable={false}
              />
            </div>

            {/* Crisp white dividing line + tiny handle indicator */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 z-10 w-[3px] -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.22)]"
              style={{
                left: `${split}%`,
                transition: reduced ? 'none' : 'left 120ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#1c1d20]/15 bg-white text-[11px] font-medium text-[#1c1d20] shadow-md">
                ↔
              </span>
            </div>

            {/* Accessible range slider for keyboard & touch dragging */}
            <input
              type="range"
              min={8}
              max={92}
              value={Math.round(split)}
              onChange={(e) => {
                const v = Number(e.target.value);
                setSplit(v);
                setHoveredSide(v < 48 ? 'systems' : v > 52 ? 'engineer' : null);
              }}
              aria-label="Slide portrait split between full-color photo and graphite sketch"
              className="ocr-slider absolute inset-0 z-20 h-full w-full opacity-0"
            />
          </div>

          <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#999d9e]">
            Move cursor or drag · Bengaluru, India
          </p>
        </motion.div>

        {/* Right Discipline Block — <engineer> */}
        <motion.div
          initial={reduced ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`order-3 text-center transition-opacity duration-300 lg:col-span-3 lg:text-left ${
            hoveredSide === 'systems' ? 'lg:opacity-45' : 'lg:opacity-100'
          }`}
        >
          <div className="font-display text-[44px] font-bold leading-none tracking-[-0.04em] text-[#1c1d20] sm:text-[56px] xl:text-[62px]">
            &lt;coder&gt;
          </div>
          <p className="mx-auto mt-3.5 max-w-[260px] text-[15px] leading-[1.55] text-[#666970] lg:mx-0">
            Full-stack &amp; applied AI developer shipping clean React interfaces, FastAPI, ONNX &amp; OpenCV.
          </p>
        </motion.div>
      </div>

      {/* Calm Action Bar beneath Hero */}
      <div className="border-t border-[#f0f0ee] bg-[#fafafa]/60">
        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#666970]">
            <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
            <strong className="font-medium text-[#1c1d20]">{PROFILE.name}</strong>
            <span>·</span>
            <span>{PROFILE.experience.role}, SixOrbit ERP</span>
            <span className="hidden md:inline">· 8 live deployed systems</span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1c1d20]/15 bg-white px-4 py-2 text-[13px] font-medium text-[#1c1d20] transition hover:border-[#1c1d20]/40"
            >
              <FileText className="h-3.5 w-3.5 text-[#455ce9]" />
              Resume PDF
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1c1d20] px-4 py-2 text-[13px] font-medium text-white transition hover:bg-[#455ce9]"
            >
              Get in touch
              <ArrowDownRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
