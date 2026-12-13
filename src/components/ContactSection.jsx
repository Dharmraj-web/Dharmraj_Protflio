import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  FileDown,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Terminal,
} from 'lucide-react';
import { LINKS, resumeData } from '../data/resumeData';
import { downloadResume } from '../utils/downloadResume';
import GitHubPulse from './GitHubPulse';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || 'c9ef4b71-e6a4-42f6-b84e-a2c0a591eafe';

const springTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
};

export default function ContactSection({ onCopySuccess, onOpenResume }) {
  const [copiedField, setCopiedField] = useState(null);
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const handleCopy = async (field, label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      onCopySuccess?.(label);
      setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts; direct links still work.
    }
  };

  const clearFeedbackOnEdit = () => {
    if (submitStatus !== 'idle') {
      setSubmitStatus('idle');
      setFeedbackMessage('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitStatus === 'sending') return;

    const formData = new FormData(event.target);
    if (formData.get('botcheck')) return;

    setSubmitStatus('sending');
    setFeedbackMessage('');
    formData.append('access_key', WEB3FORMS_ACCESS_KEY);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus('success');
        setFeedbackMessage(`Message delivered to ${resumeData.email}.`);
        event.target.reset();
        onCopySuccess?.('Message sent');
      } else {
        setSubmitStatus('error');
        setFeedbackMessage(data.message || 'Failed to send message');
      }
    } catch {
      setSubmitStatus('error');
      setFeedbackMessage('Failed to send message');
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={springTransition}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-300/95">
              // 05. DIRECT CHANNELS &amp; COMMS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Get in Touch
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
            <GitHubPulse />
            <div className="liquid-pill rounded-full px-3.5 py-1.5 inline-flex items-center gap-2 font-mono text-xs text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>{resumeData.status}</span>
            </div>
          </div>
        </motion.div>

        {/* 12-Column Interactive Contact Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={springTransition}
            className="lg:col-span-5 liquid-glass rounded-2xl p-6 sm:p-7 bg-[#0A0F1A]/55 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="space-y-1.5">
                <h3 className="font-display text-xl font-bold text-white">
                  Direct Channels
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Reach out directly for SWE &amp; AI internship opportunities, technical collaborations, or project inquiries.
                </p>
              </div>

              <div className="space-y-3 pt-1">
                {/* Email Channel */}
                <div className="liquid-pill liquid-glass-hover rounded-xl p-3.5 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${resumeData.email}`}
                    className="flex items-center gap-3 min-w-0 group"
                  >
                    <div className="rounded-lg bg-cyan-400/10 border border-cyan-400/20 p-2 text-cyan-300 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Email
                      </div>
                      <div className="font-mono text-xs text-slate-100 group-hover:text-cyan-200 truncate">
                        {resumeData.email}
                      </div>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy('email', 'Email copied', resumeData.email)}
                    aria-label="Copy email address"
                    className="liquid-pill rounded-lg px-2.5 py-1.5 inline-flex items-center gap-1 font-mono text-[11px] text-slate-300 hover:text-cyan-200 cursor-pointer shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone Channel */}
                <div className="liquid-pill liquid-glass-hover rounded-xl p-3.5 flex items-center justify-between gap-3">
                  <a
                    href={`tel:${resumeData.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 min-w-0 group"
                  >
                    <div className="rounded-lg bg-cyan-400/10 border border-cyan-400/20 p-2 text-cyan-300 shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Phone
                      </div>
                      <div className="font-mono text-xs text-slate-100 group-hover:text-cyan-200 truncate">
                        {resumeData.phone}
                      </div>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy('phone', 'Phone copied', resumeData.phone)}
                    aria-label="Copy phone number"
                    className="liquid-pill rounded-lg px-2.5 py-1.5 inline-flex items-center gap-1 font-mono text-[11px] text-slate-300 hover:text-cyan-200 cursor-pointer shrink-0"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="liquid-pill rounded-xl p-3.5 flex items-center gap-3">
                  <div className="rounded-lg bg-cyan-400/10 border border-cyan-400/20 p-2 text-cyan-300 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Location
                    </div>
                    <div className="font-mono text-xs text-slate-200">
                      {resumeData.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
              {LINKS.github ? (
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-pill liquid-glass-hover rounded-xl px-3.5 py-2 inline-flex items-center gap-2 font-mono text-xs text-slate-200 hover:text-white"
                >
                  <Github className="w-4 h-4 text-cyan-300" />
                  <span>GitHub</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Link coming soon"
                  className="liquid-pill rounded-xl px-3.5 py-2 inline-flex items-center gap-2 font-mono text-xs text-slate-500 opacity-50 cursor-not-allowed"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </button>
              )}

              {LINKS.linkedin ? (
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-pill liquid-glass-hover rounded-xl px-3.5 py-2 inline-flex items-center gap-2 font-mono text-xs text-slate-200 hover:text-white"
                >
                  <Linkedin className="w-4 h-4 text-cyan-300" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Link coming soon"
                  className="liquid-pill rounded-xl px-3.5 py-2 inline-flex items-center gap-2 font-mono text-xs text-slate-500 opacity-50 cursor-not-allowed"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </button>
              )}
            </div>
          </motion.div>

          {/* Right: OS Mail Dispatch Composer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...springTransition, delay: 0.08 }}
            className="lg:col-span-7 liquid-glass rounded-2xl overflow-hidden flex flex-col bg-[#0A0F1A]/55"
          >
            {/* OS Window Header */}
            <div className="px-4 py-3 sm:px-6 border-b border-white/10 bg-slate-900/50 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span>comms://dispatch/dharmraj</span>
              </div>
              <span className="liquid-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                web3forms direct
              </span>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
              {/* Hidden honeypot against bots */}
              <input
                type="checkbox"
                name="botcheck"
                defaultChecked={false}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 block">
                  <span className="font-mono text-xs text-slate-300">Your Name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    onChange={clearFeedbackOnEdit}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-[#05070B]/70 border border-white/10 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50 transition-colors"
                  />
                </label>

                <label className="space-y-1.5 block">
                  <span className="font-mono text-xs text-slate-300">Your Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    onChange={clearFeedbackOnEdit}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-[#05070B]/70 border border-white/10 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50 transition-colors"
                  />
                </label>
              </div>

              <label className="space-y-1.5 block">
                <span className="font-mono text-xs text-slate-300">Subject</span>
                <input
                  type="text"
                  name="subject"
                  required
                  onChange={clearFeedbackOnEdit}
                  placeholder="SWE / AI Internship Opportunity"
                  className="w-full rounded-xl bg-[#05070B]/70 border border-white/10 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50 transition-colors"
                />
              </label>

              <label className="space-y-1.5 block flex-1">
                <span className="font-mono text-xs text-slate-300">Message</span>
                <textarea
                  rows={4}
                  name="message"
                  required
                  onChange={clearFeedbackOnEdit}
                  placeholder="Share details about an internship, engineering role, or collaboration..."
                  className="w-full rounded-xl bg-[#05070B]/70 border border-white/10 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50 transition-colors resize-none"
                />
              </label>

              {submitStatus === 'success' && (
                <div
                  role="status"
                  className="liquid-pill rounded-xl px-3.5 py-2.5 flex items-center gap-2.5 border-emerald-400/30 bg-emerald-500/10 text-xs font-mono text-emerald-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{feedbackMessage}</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div
                  role="alert"
                  className="liquid-pill rounded-xl px-3.5 py-2.5 flex items-center gap-2.5 border-rose-400/30 bg-rose-500/10 text-xs font-mono text-rose-300"
                >
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{feedbackMessage}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="font-mono text-[11px] text-slate-400">
                  Direct delivery to {resumeData.email}
                </span>

                <button
                  type="submit"
                  disabled={submitStatus === 'sending'}
                  className="liquid-glass liquid-glass-hover rounded-xl px-5 py-2.5 inline-flex items-center gap-2 text-sm font-medium text-white border-cyan-400/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_24px_rgba(34,211,238,0.14)] cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
                >
                  {submitStatus === 'sending' ? (
                    <>
                      <Loader2 className="w-4 h-4 text-cyan-300 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4 text-cyan-300" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Full-Width Resume Pipeline Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ ...springTransition, delay: 0.12 }}
          className="liquid-glass rounded-2xl p-5 sm:px-7 sm:py-5 bg-[#0A0F1A]/55 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5">
            <div className="liquid-pill rounded-xl p-2.5 text-cyan-300 shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                Need a copy for your hiring pipeline?
              </h3>
              <p className="font-mono text-xs text-slate-400">
                Dharmraj-Patil-Resume.pdf • Ready for offline review
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenResume}
              className="liquid-pill liquid-glass-hover rounded-xl px-4 py-2.5 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-200 cursor-pointer"
            >
              <Eye className="w-4 h-4 text-cyan-300" />
              <span>Preview PDF</span>
            </button>

            <button
              type="button"
              onClick={() => downloadResume()}
              className="liquid-glass liquid-glass-hover rounded-xl px-4 py-2.5 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white border-cyan-400/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_24px_rgba(34,211,238,0.14)] cursor-pointer"
            >
              <FileDown className="w-4 h-4 text-cyan-300" />
              <span>Download Resume</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
