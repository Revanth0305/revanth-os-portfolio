import { Magnetic } from './Magnetic';
import type { RouteKey } from './DennisHero';

interface SubpageHeaderProps {
  route: RouteKey;
  onNavigate: (route: RouteKey) => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export function SubpageHeader({ route, onNavigate, onOpenResume, onOpenContact }: SubpageHeaderProps) {
  return (
    <header className="w-full bg-white text-[#1c1d20]">
      <div className="flex w-full items-center justify-between px-4 py-5 sm:px-8 sm:py-6">
        <Magnetic strength={0.2}>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex h-[44px] cursor-pointer items-center whitespace-nowrap text-[14px] font-medium tracking-[-0.01em] text-[#1c1d20] sm:text-[16px]"
          >
            © Code by Revanth
          </button>
        </Magnetic>

        <nav aria-label="Primary navigation" className="mr-14 flex items-center gap-4 text-[14px] font-medium sm:mr-20 sm:gap-9 sm:text-[16px]">
          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="group relative cursor-pointer py-2 text-[#1c1d20]"
          >
            Work
            <span
              className={`absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#1c1d20] transition-transform duration-200 ${
                route === 'work' ? 'scale-100' : 'scale-0 group-hover:scale-100'
              }`}
            />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="group relative cursor-pointer py-2 text-[#1c1d20]"
          >
            About
            <span
              className={`absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#1c1d20] transition-transform duration-200 ${
                route === 'about' ? 'scale-100' : 'scale-0 group-hover:scale-100'
              }`}
            />
          </button>
          <span className="hidden sm:inline-block">
            <Magnetic strength={0.25}>
              <button
                type="button"
                onClick={onOpenResume}
                className="group relative cursor-pointer py-2 text-[#1c1d20]"
              >
                Resume
                <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-[#1c1d20] transition-transform duration-200 group-hover:scale-100" />
              </button>
            </Magnetic>
          </span>
          <button
            type="button"
            onClick={onOpenContact}
            className="group relative cursor-pointer py-2 text-[#1c1d20]"
          >
            Contact
            <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-[#1c1d20] transition-transform duration-200 group-hover:scale-100" />
          </button>
        </nav>
      </div>
    </header>
  );
}
