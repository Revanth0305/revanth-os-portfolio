import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, FileText } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#111111]/55 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-[16px] border border-[#e0e0dc] bg-white shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eaeaea] bg-white px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-[#455ce9]" />
                <div>
                  <h2 id="resume-modal-title" className="font-display text-[15px] font-semibold text-[#1c1d20]">
                    {PROFILE.resumeFilename}
                  </h2>
                  <p className="font-mono text-[10.5px] text-[#757880]">
                    Times New Roman · 1-Page PDF
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e0e0dc] px-3.5 py-1.5 text-[12.5px] font-medium text-[#1c1d20] transition hover:border-[#1c1d20]"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Open
                </a>
                <a
                  href={PROFILE.resumePdfUrl}
                  download={PROFILE.resumeFilename}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#455ce9] px-4 py-1.5 text-[12.5px] font-medium text-white transition hover:bg-[#334bd3]"
                >
                  <Download className="h-3.5 w-3.5" /> Download
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e0e0dc] text-[#1c1d20] transition hover:bg-[#1c1d20] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-[#f4f5f7]">
              <iframe
                src={PROFILE.resumePdfUrl}
                title="Revanth Gowda P Resume PDF"
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
