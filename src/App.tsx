import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { useTelemetry } from './hooks/useTelemetry';
import { useReducedMotion } from './hooks/useMediaPrefs';
import type { Project } from './types';
import { Preloader } from './components/Preloader';
import { PageTransition } from './components/PageTransition';
import { DennisHero, type RouteKey } from './components/DennisHero';
import { DennisIntro } from './components/DennisIntro';
import { DennisRecentWork } from './components/DennisRecentWork';
import { LightTopology } from './components/LightTopology';
import { WorkIndex } from './components/WorkIndex';
import { AboutProofSection } from './components/AboutProofSection';
import { SubpageHeader } from './components/SubpageHeader';
import { FooterCTA } from './components/FooterCTA';
import { DennisFloatingMenu } from './components/DennisFloatingMenu';
import { BlueprintDrawer } from './components/BlueprintDrawer';
import { CommandPalette } from './components/CommandPalette';
import { ResumeModal } from './components/ResumeModal';
import { ContactModal } from './components/ContactModal';

function readHashRoute(): RouteKey {
  if (typeof window === 'undefined') return 'home';
  const h = window.location.hash.toLowerCase();
  if (h.startsWith('#/work')) return 'work';
  if (h.startsWith('#/about')) return 'about';
  return 'home';
}

const ROUTE_LABELS: Record<RouteKey, string> = {
  home: 'Home',
  work: 'Work',
  about: 'About',
};

export default function App() {
  const { telemetry } = useTelemetry();
  const reduced = useReducedMotion();
  const [route, setRoute] = useState<RouteKey>(readHashRoute);
  const [transitionLabel, setTransitionLabel] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const navTimerRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      navTimerRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // Silky Lenis inertia scrolling (disabled under prefers-reduced-motion)
  useEffect(() => {
    if (reduced || typeof window === 'undefined') return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);
    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reduced]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(readHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (target: RouteKey) => {
      if (target === route) {
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        return;
      }
      const nextHash = target === 'home' ? '#/' : `#/${target}`;
      if (reduced) {
        window.location.hash = nextHash;
        setRoute(target);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
      navTimerRef.current.forEach((id) => window.clearTimeout(id));
      navTimerRef.current = [];
      setTransitionLabel(ROUTE_LABELS[target]);
      const t1 = window.setTimeout(() => {
        window.location.hash = nextHash;
        setRoute(target);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }, 320);
      const t2 = window.setTimeout(() => {
        setTransitionLabel(null);
      }, 760);
      navTimerRef.current = [t1, t2];
    },
    [route, reduced]
  );

  const handleSelectProject = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  const footerTopColor = route === 'home' ? '#fafafa' : route === 'work' ? '#ffffff' : '#fafafa';

  return (
    <div className="min-h-screen bg-white text-[#1c1d20]">
      <Preloader />
      <PageTransition label={transitionLabel} />

      <DennisFloatingMenu
        route={route}
        onNavigate={navigate}
        onOpenResume={() => setResumeOpen(true)}
        onOpenContact={() => setContactOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      {route === 'home' && (
        <main>
          <DennisHero
            onNavigate={navigate}
            onOpenResume={() => setResumeOpen(true)}
            onOpenContact={() => setContactOpen(true)}
          />
          <DennisIntro onNavigate={navigate} />
          <DennisRecentWork
            onSelectProject={handleSelectProject}
            onNavigate={navigate}
          />
          <LightTopology onSelectProject={handleSelectProject} />
        </main>
      )}

      {route === 'work' && (
        <main className="min-h-screen bg-white">
          <SubpageHeader
            route={route}
            onNavigate={navigate}
            onOpenResume={() => setResumeOpen(true)}
            onOpenContact={() => setContactOpen(true)}
          />
          <WorkIndex onSelectProject={handleSelectProject} />
        </main>
      )}

      {route === 'about' && (
        <main className="min-h-screen bg-[#fafafa]">
          <SubpageHeader
            route={route}
            onNavigate={navigate}
            onOpenResume={() => setResumeOpen(true)}
            onOpenContact={() => setContactOpen(true)}
          />
          <AboutProofSection
            telemetry={telemetry}
            onSelectProject={handleSelectProject}
            onOpenResume={() => setResumeOpen(true)}
          />
        </main>
      )}

      <FooterCTA
        topArcColor={footerTopColor}
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <BlueprintDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        onSelectProject={handleSelectProject}
        onOpenResume={() => setResumeOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
