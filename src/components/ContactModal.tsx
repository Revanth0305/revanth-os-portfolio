import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Mail, Send, ExternalLink, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  onCopied?: () => void;
}

const DEFAULT_WEB3FORMS_KEY = '69df8cfa-1583-4a9d-a7b8-b99377c74152';
const WEB3FORMS_KEY =
  (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined) || DEFAULT_WEB3FORMS_KEY;

export function ContactModal({ open, onClose, onCopied }: ContactModalProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onCopied?.();
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!WEB3FORMS_KEY) {
      const subject = encodeURIComponent(`Opportunity / Inquiry from ${name || 'Portfolio Visitor'}`);
      const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${senderEmail})`);
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: 'REVANTH.OS Portfolio',
          subject: `REVANTH.OS Inquiry from ${name}`,
          name,
          email: senderEmail,
          message,
          botcheck: '',
        }),
      });
      if (res.ok) {
        setStatus('sent');
        setName('');
        setSenderEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-slate-700 bg-[#0b1018] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 px-5 py-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
                  Direct Channel · $0 Zero-Backend
                </span>
                <h2 id="contact-modal-title" className="mt-1 font-display text-xl font-bold text-slate-100">
                  Hire or Reach Out
                </h2>
                <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-400">
                  <MapPin className="h-3 w-3" /> {PROFILE.location}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Instant Copy Email & Mailto */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-cyan-500/25 bg-cyan-500/8 px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span className="truncate font-mono text-xs text-slate-100">{PROFILE.email}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#0c121d] px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:border-cyan-400/50"
                  >
                    {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1 rounded-md bg-cyan-400 px-2.5 py-1 text-[11px] font-semibold text-[#061018] hover:bg-cyan-300"
                  >
                    Mailto
                  </a>
                </div>
              </div>

              {/* Optional Web3Forms Form or Mailto Composer */}
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Your Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Priya Sharma"
                      className="w-full rounded-lg border border-slate-800 bg-[#070a10] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:border-cyan-500/60 focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Your Email
                    </span>
                    <input
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-slate-800 bg-[#070a10] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:border-cyan-500/60 focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Message
                  </span>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Role details, project scope, or quick chat link…"
                    className="w-full resize-none rounded-lg border border-slate-800 bg-[#070a10] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:border-cyan-500/60 focus:outline-none"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="font-mono text-[10px] text-slate-500">
                    Delivers straight to Gmail via Web3Forms
                  </span>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-4 py-2 text-xs font-semibold text-[#06130e] transition hover:bg-emerald-300 disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {status === 'sending' ? 'Sending…' : WEB3FORMS_KEY ? 'Send Message' : 'Compose Email'}
                  </button>
                </div>

                {status === 'sent' && (
                  <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
                    Message sent straight to {PROFILE.email}. Thank you!
                  </p>
                )}
                {status === 'error' && (
                  <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
                    Form submit failed — please use the Copy or Mailto button above.
                  </p>
                )}
              </form>

              <div className="flex flex-wrap gap-2 border-t border-slate-800/80 pt-3 text-xs">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-cyan-300"
                >
                  LinkedIn <ExternalLink className="h-3 w-3" />
                </a>
                <span className="text-slate-700">·</span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-cyan-300"
                >
                  GitHub <ExternalLink className="h-3 w-3" />
                </a>
                <span className="text-slate-700">·</span>
                <span className="font-mono text-slate-400">{PROFILE.phone}</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
