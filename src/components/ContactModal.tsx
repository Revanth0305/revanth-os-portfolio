import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Mail, Send, ExternalLink, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const DEFAULT_WEB3FORMS_KEY = '69df8cfa-1583-4a9d-a7b8-b99377c74152';
const WEB3FORMS_KEY =
  (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined) || DEFAULT_WEB3FORMS_KEY;

export function ContactModal({ open, onClose }: ContactModalProps) {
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
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: 'Revanth Gowda P Portfolio',
          subject: `Portfolio Inquiry from ${name}`,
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
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#111111]/55 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-[16px] border border-[#e0e0dc] bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#eaeaea] px-6 py-5">
              <div>
                <h2 id="contact-modal-title" className="font-display text-[24px] font-bold tracking-[-0.03em] text-[#1c1d20]">
                  Get in touch
                </h2>
                <p className="mt-0.5 inline-flex items-center gap-1 text-[13px] text-[#666970]">
                  <MapPin className="h-3.5 w-3.5" /> {PROFILE.location}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e0e0dc] text-[#1c1d20] transition hover:bg-[#1c1d20] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 p-6">
              {/* Direct Email Pill */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[#eaeaea] bg-[#fafafa] px-4 py-3">
                <div className="flex min-w-0 items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#455ce9]" />
                  <span className="truncate font-mono text-[12.5px] text-[#1c1d20]">{PROFILE.email}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#d9d9d5] bg-white px-3 py-1 text-[11.5px] font-medium text-[#1c1d20] transition hover:border-[#1c1d20]"
                  >
                    {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1 rounded-full bg-[#1c1d20] px-3 py-1 text-[11.5px] font-medium text-white transition hover:bg-[#455ce9]"
                  >
                    Mailto
                  </a>
                </div>
              </div>

              {/* Direct Web3Forms Form */}
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[12px] font-medium text-[#3a3d42]">
                      Your Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Priya Sharma"
                      className="w-full rounded-[8px] border border-[#dededa] bg-white px-3.5 py-2.5 text-[13.5px] text-[#1c1d20] placeholder:text-[#999d9e] focus:border-[#455ce9] focus:outline-none focus:ring-2 focus:ring-[#455ce9]/15"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[12px] font-medium text-[#3a3d42]">
                      Your Email
                    </span>
                    <input
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-[8px] border border-[#dededa] bg-white px-3.5 py-2.5 text-[13.5px] text-[#1c1d20] placeholder:text-[#999d9e] focus:border-[#455ce9] focus:outline-none focus:ring-2 focus:ring-[#455ce9]/15"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1.5 block text-[12px] font-medium text-[#3a3d42]">
                    Message
                  </span>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Role details, project scope, or quick call link…"
                    className="w-full resize-none rounded-[8px] border border-[#dededa] bg-white px-3.5 py-2.5 text-[13.5px] text-[#1c1d20] placeholder:text-[#999d9e] focus:border-[#455ce9] focus:outline-none focus:ring-2 focus:ring-[#455ce9]/15"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-[11.5px] text-[#757880]">
                    Delivers straight to Gmail via Web3Forms
                  </span>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#455ce9] px-5 py-2.5 text-[13.5px] font-medium text-white transition hover:bg-[#334bd3] disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {status === 'sending' ? 'Sending…' : 'Send Message'}
                  </button>
                </div>

                {status === 'sent' && (
                  <p className="rounded-[8px] border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-[13px] text-emerald-900">
                    Message sent straight to {PROFILE.email}. Thank you!
                  </p>
                )}
                {status === 'error' && (
                  <p className="rounded-[8px] border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-[13px] text-amber-900">
                    Form submit failed — please use Copy or Mailto above.
                  </p>
                )}
              </form>

              <div className="flex flex-wrap items-center gap-3 border-t border-[#eaeaea] pt-4 text-[13px] text-[#666970]">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1c1d20]"
                >
                  LinkedIn <ExternalLink className="h-3 w-3" />
                </a>
                <span>·</span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1c1d20]"
                >
                  GitHub <ExternalLink className="h-3 w-3" />
                </a>
                <span>·</span>
                <span className="font-mono text-[12px]">{PROFILE.phone}</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
