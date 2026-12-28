import { useEffect } from 'react';
import { Command } from 'cmdk';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FileText, Mail, ExternalLink, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import type { Project } from '../types';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectProject: (project: Project) => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onSelectProject,
  onOpenResume,
  onOpenContact,
}: CommandPaletteProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  const runAndClose = (fn: () => void) => {
    onOpenChange(false);
    fn();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Quick search"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={() => onOpenChange(false)}
            className="absolute inset-0 bg-[#111111]/45 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-[16px] border border-[#e0e0dc] bg-white shadow-2xl"
          >
            <Command label="Quick Jump" loop>
              <div className="flex items-center gap-2.5 border-b border-[#eaeaea] px-4 py-3.5">
                <Search className="h-4 w-4 shrink-0 text-[#999d9e]" />
                <Command.Input
                  autoFocus
                  placeholder="Jump to a project, resume, or contact…"
                  className="w-full bg-transparent text-[14px] text-[#1c1d20] placeholder:text-[#999d9e] focus:outline-none"
                />
                <kbd className="rounded border border-[#e0e0dc] bg-[#fafafa] px-1.5 py-0.5 font-mono text-[10px] text-[#757880]">
                  ESC
                </kbd>
              </div>

              <Command.List className="max-h-[360px] overflow-y-auto p-2">
                <Command.Empty className="py-8 text-center text-[13px] text-[#757880]">
                  No matching projects or actions.
                </Command.Empty>

                <Command.Group heading="Quick Actions">
                  <Command.Item
                    value="open resume pdf download"
                    onSelect={() => runAndClose(onOpenResume)}
                    className="flex cursor-pointer items-center justify-between rounded-[8px] px-3 py-2.5 text-[13px] text-[#1c1d20]"
                  >
                    <span className="flex items-center gap-2.5">
                      <FileText className="cmdk-icon h-4 w-4 text-[#757880]" />
                      View Resume PDF (1 Page)
                    </span>
                    <span className="font-mono text-[10.5px] text-[#999d9e]">PDF</span>
                  </Command.Item>

                  <Command.Item
                    value="contact email hire get in touch"
                    onSelect={() => runAndClose(onOpenContact)}
                    className="flex cursor-pointer items-center justify-between rounded-[8px] px-3 py-2.5 text-[13px] text-[#1c1d20]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Mail className="cmdk-icon h-4 w-4 text-[#757880]" />
                      Get in touch (Direct Gmail)
                    </span>
                    <span className="font-mono text-[10.5px] text-[#999d9e]">Contact</span>
                  </Command.Item>
                </Command.Group>

                <Command.Group heading="Case Studies (8 Live Projects)">
                  {PROJECTS.map((p) => (
                    <Command.Item
                      key={p.id}
                      value={`${p.name} ${p.category} ${p.stackTags.join(' ')}`}
                      onSelect={() => runAndClose(() => onSelectProject(p))}
                      className="flex cursor-pointer items-center justify-between rounded-[8px] px-3 py-2.5 text-[13px] text-[#1c1d20]"
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <ArrowUpRight className="cmdk-icon h-3.5 w-3.5 shrink-0 text-[#999d9e]" />
                        <span className="font-medium">{p.name}</span>
                        <span className="hidden truncate text-[12px] text-[#757880] sm:inline">
                          {p.category}
                        </span>
                      </span>
                      <span className="ml-2 shrink-0 font-mono text-[11px] text-[#455ce9]">
                        {p.headlineMetric.value}
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Open Live App">
                  {PROJECTS.slice(0, 3).map((p) => (
                    <Command.Item
                      key={`live-${p.id}`}
                      value={`launch open demo ${p.name}`}
                      onSelect={() => runAndClose(() => window.open(p.liveUrl, '_blank', 'noopener,noreferrer'))}
                      className="flex cursor-pointer items-center justify-between rounded-[8px] px-3 py-2.5 text-[13px] text-[#1c1d20]"
                    >
                      <span className="flex items-center gap-2.5">
                        <ExternalLink className="cmdk-icon h-3.5 w-3.5 text-[#757880]" />
                        Launch {p.name}
                      </span>
                      <span className="font-mono text-[10.5px] text-[#999d9e]">New tab</span>
                    </Command.Item>
                  ))}
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
