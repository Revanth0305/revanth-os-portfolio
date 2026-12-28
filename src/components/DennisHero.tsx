import { ArrowDownRight, Globe } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface DennisHeroProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export function DennisHero({ onOpenResume, onOpenContact }: DennisHeroProps) {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#999d9e] text-white"
    >
      {/* Centered Editorial Portrait blended softly on #999D9E stage */}
      <div className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-hidden">
        <div className="relative h-full w-full max-w-[920px]">
          <img
            src="/assets/revanth-hero.jpg"
            alt="Revanth Gowda P"
            className="h-full w-full object-cover object-[center_18%]"
          />
          {/* Seamless horizontal & top/bottom blend into #999D9E stage */}
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden sm:block"
            style={{
              background:
                'linear-gradient(90deg, #999d9e 0%, rgba(153,157,158,0.65) 11%, rgba(153,157,158,0) 26%, rgba(153,157,158,0) 74%, rgba(153,157,158,0.65) 89%, #999d9e 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(28,29,32,0.28) 0%, rgba(28,29,32,0) 22%, rgba(28,29,32,0) 58%, rgba(28,29,32,0.34) 100%)',
            }}
          />
        </div>
      </div>

      {/* Transparent Top Navigation Bar — Exact Dennis Snellenberg layout */}
      <header className="relative z-20 flex w-full items-center justify-between px-4 py-5 sm:px-8 sm:py-6">
        <a
          href="#top"
          className="group inline-flex h-[44px] items-center whitespace-nowrap text-[14px] font-medium tracking-[-0.01em] text-white transition-opacity hover:opacity-85 sm:text-[16px]"
        >
          © Code by Revanth
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-4 text-[14px] font-medium sm:gap-9 sm:text-[16px]">
          <a href="#work" className="group relative py-2 text-white">
            Work
            <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-white transition-transform duration-200 group-hover:scale-100" />
          </a>
          <a href="#about" className="group relative py-2 text-white">
            About
            <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-white transition-transform duration-200 group-hover:scale-100" />
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="group relative hidden cursor-pointer py-2 text-white sm:inline-block"
          >
            Resume
            <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-white transition-transform duration-200 group-hover:scale-100" />
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="group relative cursor-pointer py-2 text-white"
          >
            Contact
            <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-white transition-transform duration-200 group-hover:scale-100" />
          </button>
        </nav>
      </header>

      {/* Left Protruding "Located in Bengaluru" Pill (.hanger) */}
      <div className="pointer-events-none absolute left-0 top-[44%] z-20 hidden -translate-y-1/2 md:flex items-center rounded-r-full bg-[#1c1d20] py-3 pl-8 pr-3.5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)] lg:py-3.5 lg:pl-10 lg:pr-4">
        <div className="pr-6 text-[14px] leading-[1.25] text-white/95 lg:pr-8 lg:text-[15.5px]">
          Located
          <br />
          in
          <br />
          Bengaluru
        </div>
        <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#999d9e] lg:h-[64px] lg:w-[64px]">
          <Globe className="animate-slow-spin h-7 w-7 stroke-[1.4] text-white lg:h-8 lg:w-8" />
        </div>
      </div>

      {/* Right Role Title + Crisp Arrow */}
      <div className="pointer-events-none absolute right-6 top-[40%] z-20 hidden max-w-[290px] md:block lg:right-[7%] lg:top-[38%]">
        <ArrowDownRight className="mb-10 h-6 w-6 stroke-[1.7] text-white lg:mb-14 lg:h-7 lg:w-7" />
        <p className="font-display text-[24px] font-medium leading-[1.3] tracking-[-0.02em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.2)] lg:text-[32px]">
          Backend &amp; Product
          <br />
          Engineer
        </p>
      </div>

      {/* Mobile Compact Role + Location */}
      <div className="relative z-20 flex flex-col items-start px-5 pt-[42svh] md:hidden">
        <ArrowDownRight className="mb-3 h-5 w-5 stroke-[1.8] text-white" />
        <p className="font-display text-[24px] font-medium leading-[1.25] tracking-[-0.02em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.3)]">
          Backend &amp; Product Engineer
        </p>
        <p className="mt-1 text-[13.5px] text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]">
          Located in Bengaluru · SixOrbit ERP
        </p>
      </div>

      {/* Signature Giant Scrolling White Name Marquee (.big-name) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[6vh] z-20 overflow-hidden sm:bottom-[8vh]">
        <div className="animate-dennis-marquee flex w-max whitespace-nowrap">
          <h1 className="flex items-center font-display text-[clamp(4.1rem,14.2vw,12rem)] font-medium leading-none tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.18)]">
            <span>{PROFILE.name}</span>
            <span className="px-[4vw] font-light opacity-90">—</span>
          </h1>
          <span
            aria-hidden="true"
            className="flex items-center font-display text-[clamp(4.1rem,14.2vw,12rem)] font-medium leading-none tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.18)]"
          >
            <span>{PROFILE.name}</span>
            <span className="px-[4vw] font-light opacity-90">—</span>
          </span>
        </div>
      </div>
    </section>
  );
}
