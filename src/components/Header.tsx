import { Github, Linkedin, Search } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface HeaderProps {
  onOpenPalette: () => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export function Header({ onOpenPalette, onOpenResume, onOpenContact }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-[76px] w-full bg-[#111111] text-white">
      <div className="mx-auto flex h-full max-w-[1260px] items-center justify-between gap-3 px-4 sm:px-8">
        {/* Monogram Badge — Adham Dannaway signature */}
        <a
          href="#top"
          aria-label="Revanth Gowda P — back to top"
          className="group flex shrink-0 items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-full"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white font-display text-[15px] font-bold tracking-tight text-[#111111] transition-transform duration-200 group-hover:scale-105">
            {PROFILE.monogram}
          </span>
          <span className="hidden font-display text-[14px] font-medium tracking-tight text-white/90 sm:inline">
            {PROFILE.name}
          </span>
        </a>

        {/* Clean Lowercase Navigation Links */}
        <nav aria-label="Primary navigation" className="flex items-center gap-4 text-[14px] font-normal text-white/85 sm:gap-8 sm:text-[15px]">
          <a href="#work" className="transition-colors hover:text-white">
            work
          </a>
          <a href="#about" className="transition-colors hover:text-white">
            about
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="cursor-pointer transition-colors hover:text-white"
          >
            resume
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="cursor-pointer transition-colors hover:text-white"
          >
            contact
          </button>
        </nav>

        {/* Quiet Social Icons & Quick Search */}
        <div className="hidden items-center gap-4 sm:flex">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Quick search (Ctrl+K)"
            title="Quick jump (Ctrl+K)"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <Search className="h-[17px] w-[17px]" />
          </button>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition hover:bg-white/10 hover:text-white"
          >
            <Linkedin className="h-[18px] w-[18px]" />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition hover:bg-white/10 hover:text-white"
          >
            <Github className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>
    </header>
  );
}
