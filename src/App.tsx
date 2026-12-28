import { useCallback, useState } from 'react';
import { useTelemetry } from './hooks/useTelemetry';
import type { Project } from './types';
import { DennisHero } from './components/DennisHero';
import { DennisIntro } from './components/DennisIntro';
import { DennisRecentWork } from './components/DennisRecentWork';
import { DennisReel } from './components/DennisReel';
import { WorkIndex } from './components/WorkIndex';
import { AboutProofSection } from './components/AboutProofSection';
import { FooterCTA } from './components/FooterCTA';
import { DennisFloatingMenu } from './components/DennisFloatingMenu';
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
      <DennisFloatingMenu
        onOpenResume={() => setResumeOpen(true)}
        onOpenContact={() => setContactOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main>
        <DennisHero
          onOpenResume={() => setResumeOpen(true)}
          onOpenContact={() => setContactOpen(true)}
        />

        <DennisIntro />

        <DennisRecentWork onSelectProject={handleSelectProject} />

        <DennisReel onSelectProject={handleSelectProject} />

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
