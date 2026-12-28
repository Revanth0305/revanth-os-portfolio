import { useEffect, useState } from 'react';
import { ArrowDownLeft } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Magnetic } from './Magnetic';

interface FooterCTAProps {
  topArcColor?: string;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

function getBengaluruTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    }).format(new Date()) + ' IST';
  } catch {
    return 'Bengaluru, IST';
  }
}

export function FooterCTA({ topArcColor = '#fafafa', onOpenContact, onOpenResume }: FooterCTAProps) {
  const [localTime, setLocalTime] = useState(getBengaluruTime);

  useEffect(() => {
    const id = window.setInterval(() => setLocalTime(getBengaluruTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="relative bg-[#1c1d20] text-white">
      {/* Subtle Dennis Snellenberg curved top edge */}
      <div className="pointer-events-none relative -mt-px w-full overflow-hidden leading-none" aria-hidden="true">
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="block h-10 w-full sm:h-16">
          <path d="M0,0 C420,88 1020,88 1440,0 L1440,0 L0,0 Z" fill={topArcColor} />
        </svg>
      </div>

      <div className="mx-auto max-w-[1160px] px-5 pb-12 pt-16 sm:px-8 sm:pt-24">
        {/* Heading + Inline Avatar */}
        <div className="flex items-start justify-between gap-6">
          <h2 className="font-display text-[42px] font-medium leading-[1.06] tracking-[-0.035em] text-white sm:text-[68px] lg:text-[82px]">
            <span className="inline-flex items-center gap-4 sm:gap-5">
              <img
                src="/assets/revanth-real-avatar.jpg"
                alt="Revanth Gowda P"
                className="h-12 w-12 rounded-full object-cover object-top ring-2 ring-white/15 sm:h-16 sm:w-16 lg:h-[76px] lg:w-[76px]"
              />
              <span>Let’s work</span>
            </span>
            <br />
            <span>together</span>
          </h2>
          <ArrowDownLeft className="mt-6 hidden h-8 w-8 shrink-0 text-white/75 sm:block" />
        </div>

        {/* Hairline + Iconic Magnetic Circular Cobalt Button */}
        <div className="relative my-16 sm:my-20">
          <div className="h-px w-full bg-white/20" />
          <div className="mt-8 sm:absolute sm:right-[10%] sm:top-1/2 sm:mt-0 sm:-translate-y-1/2">
            <Magnetic strength={0.35}>
              <button
                type="button"
                onClick={onOpenContact}
                className="flex h-[136px] w-[136px] cursor-pointer items-center justify-center rounded-full bg-[#455ce9] text-[15px] font-medium text-white shadow-[0_20px_50px_-15px_rgba(69,92,233,0.55)] transition-colors duration-300 ease-out hover:bg-[#334bd3] sm:h-[164px] sm:w-[164px]"
              >
                Get in touch
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Outlined Contact Pills */}
        <div className="flex flex-wrap items-center gap-3 pt-2 sm:pt-4">
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex h-[58px] cursor-pointer items-center rounded-full border border-white/22 px-7 text-[14.5px] text-white transition hover:border-[#455ce9] hover:bg-[#455ce9]"
          >
            {PROFILE.email}
          </button>
          <a
            href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
            className="inline-flex h-[58px] items-center rounded-full border border-white/22 px-7 text-[14.5px] text-white transition hover:border-[#455ce9] hover:bg-[#455ce9]"
          >
            {PROFILE.phone}
          </a>
          <a
            href={PROFILE.resumePdfUrl}
            download={PROFILE.resumeFilename}
            className="inline-flex h-[58px] items-center rounded-full border border-white/22 px-7 text-[14.5px] text-white transition hover:border-white hover:bg-white hover:text-[#1c1d20]"
          >
            Download Resume (PDF)
          </a>
        </div>

        {/* Metadata Bottom Bar */}
        <div className="mt-20 flex flex-col justify-between gap-8 border-t border-white/12 pt-8 text-[13.5px] sm:flex-row sm:items-end">
          <div className="flex flex-wrap gap-10">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                Edition
              </div>
              <div className="mt-1.5 text-white/90">2026 © {PROFILE.name}</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                Local Time
              </div>
              <div className="mt-1.5 text-white/90">{localTime}</div>
            </div>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
              Socials
            </div>
            <div className="mt-1.5 flex flex-wrap gap-6 text-white/90">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white underline-offset-4 hover:underline"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white underline-offset-4 hover:underline"
              >
                LinkedIn
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="cursor-pointer transition hover:text-white underline-offset-4 hover:underline"
              >
                Resume
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
