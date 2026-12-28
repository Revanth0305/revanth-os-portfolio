import { useCallback, useState } from 'react';
import { useTelemetry } from './hooks/useTelemetry';
import type { Project } from './types';
import { Header } from './components/Header';
import { SplitHero } from './components/SplitHero';
import { FeaturedWorkStrip } from './components/FeaturedWorkStrip';
import { WorkIndex } from './components/WorkIndex';
import { AboutProofSection } from './components/AboutProofSection';
import { FooterCTA } from './components/FooterCTA';
import { BlueprintDrawer } from './components/BlueprintDrawer';
import { CommandPalette } from './components/CommandPalette';
import { ResumeModal } from './components/ResumeModal';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const { telemetry } = useTelemetry();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const handleSelectProject = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#1c1d20]">
      <Header
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      <main>
        <SplitHero
          onOpenResume={() => setResumeOpen(true)}
          onOpenContact={() => setContactOpen(true)}
        />

        <FeaturedWorkStrip onSelectProject={handleSelectProject} />

        <WorkIndex onSelectProject={handleSelectProject} />

        <AboutProofSection
          telemetry={telemetry}
          onSelectProject={handleSelectProject}
          onOpenResume={() => setResumeOpen(true)}
        />
      </main>

      <FooterCTA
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
