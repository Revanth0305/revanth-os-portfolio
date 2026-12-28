import { ArrowDownRight, Globe } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Magnetic } from './Magnetic';

export type RouteKey = 'home' | 'work' | 'about';

interface DennisHeroProps {
  onNavigate: (route: RouteKey) => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export function DennisHero({ onNavigate, onOpenContact }: DennisHeroProps) {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#999d9e] text-white"
    >
      {/* Untouched original photo (100% raw pixels) with silky fade-to-gray vignette around body */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/assets/revanth-original.jpg"
          alt="Revanth Gowda P"
          className="h-full w-full select-none object-cover object-[58%_38%] md:object-[56%_40%] lg:object-[54%_47%] xl:object-[54%_48%]"
          draggable={false}
        />

        {/* Soft radial gray vignette: keeps your full face & body crisp while fading outer airport into #999D9E */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 42% 62% at 56% 50%, rgba(153,157,158,0) 0%, rgba(153,157,158,0.22) 48%, rgba(153,157,158,0.88) 80%, #999d9e 100%)',
          }}
        />

        {/* Gentle horizontal edge melt so wide screens blend effortlessly into #999D9E */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(90deg, rgba(153,157,158,0.94) 0%, rgba(153,157,158,0.42) 24%, rgba(153,157,158,0) 40%, rgba(153,157,158,0) 68%, rgba(153,157,158,0.62) 84%, rgba(153,157,158,0.97) 100%)',
          }}
        />

        {/* Soft top & bottom scrims for crisp white nav & giant marquee legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[26%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(153,157,158,0.94) 0%, rgba(153,157,158,0.42) 55%, rgba(153,157,158,0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[36%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(28,29,32,0) 0%, rgba(28,29,32,0.46) 100%)',
          }}
        />
      </div>

      {/* Minimal Top Navigation Bar */}
      <header className="relative z-20 flex w-full items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6 lg:px-10 lg:py-7">
        <Magnetic strength={0.2}>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex h-[44px] cursor-pointer items-center whitespace-nowrap text-[14px] font-medium tracking-[-0.01em] text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.2)] transition-opacity hover:opacity-85 sm:text-[16px]"
          >
            © Code by Revanth
          </button>
        </Magnetic>

        <nav aria-label="Primary navigation" className="flex items-center gap-5 text-[14px] font-medium text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.2)] sm:gap-9 sm:text-[16px]">
          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="group relative cursor-pointer py-2 text-white"
            >
              Work
              <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-white transition-transform duration-200 group-hover:scale-100" />
            </button>
          </Magnetic>
          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="group relative cursor-pointer py-2 text-white"
            >
              About
              <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-white transition-transform duration-200 group-hover:scale-100" />
            </button>
          </Magnetic>
          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={onOpenContact}
              className="group relative cursor-pointer py-2 text-white"
            >
              Contact
              <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-white transition-transform duration-200 group-hover:scale-100" />
            </button>
          </Magnetic>
        </nav>
      </header>

      {/* Responsive Middle Layer — Single-Line Location Pill + Balanced Role & Tagline */}
      <div className="relative z-20 flex w-full flex-1 flex-col justify-end pb-4 sm:pb-6 lg:justify-center lg:pb-16">
        <div className="flex w-full flex-col items-start justify-between gap-5 sm:gap-6 lg:flex-row lg:items-center lg:gap-8 lg:pr-8 xl:pr-16">
          {/* Left Protruding Single-Line "Located in Bangalore, India" Pill */}
          <div className="pointer-events-none inline-flex items-center rounded-r-full bg-[#1c1d20] py-2 pl-5 pr-2.5 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.45)] sm:py-2.5 sm:pl-7 sm:pr-3 lg:py-2.5 lg:pl-7 lg:pr-3 xl:py-3 xl:pl-8 xl:pr-3.5">
            <span className="whitespace-nowrap pr-4 text-[12.5px] font-medium tracking-[-0.01em] text-white sm:pr-5 sm:text-[14px] lg:pr-5 lg:text-[14.5px] xl:pr-6 xl:text-[15.5px]">
              Located in Bangalore, India
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#999d9e] sm:h-11 sm:w-11 lg:h-[46px] lg:w-[46px] xl:h-[52px] xl:w-[52px]">
              <Globe className="animate-slow-spin h-4 w-4 stroke-[1.5] text-white sm:h-5 sm:w-5 lg:h-[22px] lg:w-[22px] xl:h-6 xl:w-6" />
            </span>
          </div>

          {/* Right Role Block + Memorable Human Tagline */}
          <div className="pointer-events-none px-5 sm:px-8 lg:max-w-[265px] lg:px-0 xl:max-w-[360px]">
            <ArrowDownRight className="mb-2.5 h-5 w-5 stroke-[1.8] text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.3)] sm:mb-3 md:h-6 md:w-6 lg:mb-5 xl:mb-7 xl:h-7 xl:w-7" />
            <p className="font-display text-[25px] font-medium leading-[1.18] tracking-[-0.025em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.34)] sm:text-[30px] lg:text-[29px] xl:text-[36px]">
              Backend &amp; Product
              <br />
              Engineer
            </p>
            <p className="mt-2.5 max-w-[310px] text-[13.5px] leading-[1.5] text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.42)] sm:text-[14.5px] lg:max-w-[260px] lg:text-[14px] xl:max-w-[320px] xl:text-[15.5px]">
              Turning real-world business problems into reliable, live software.
            </p>
          </div>
        </div>
      </div>

      {/* Giant Scrolling White Name Marquee */}
      <div className="pointer-events-none relative z-20 w-full overflow-hidden pb-5 sm:pb-7 lg:pb-9">
        <div className="animate-dennis-marquee flex w-max whitespace-nowrap">
          <h1 className="flex items-center font-display text-[clamp(3.2rem,13vw,11.5rem)] font-medium leading-none tracking-[-0.03em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.22)]">
            <span>{PROFILE.name}</span>
            <span className="px-[4vw] font-light opacity-90">—</span>
          </h1>
          <span
            aria-hidden="true"
            className="flex items-center font-display text-[clamp(3.2rem,13vw,11.5rem)] font-medium leading-none tracking-[-0.03em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.22)]"
          >
            <span>{PROFILE.name}</span>
            <span className="px-[4vw] font-light opacity-90">—</span>
          </span>
        </div>
      </div>
    </section>
  );
}
