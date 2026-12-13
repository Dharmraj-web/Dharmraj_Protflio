import { motion } from 'framer-motion';
import { ArrowDownRight, Eye, FileDown, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { LINKS, resumeData } from '../data/resumeData';
import { downloadResume } from '../utils/downloadResume';
import InteractiveTerminal from './InteractiveTerminal';

const springTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
};

export default function HeroSection({
  terminalInputRef,
  onFocusTerminal,
  onOpenResume,
  onInspectProject,
  onNavigate,
}) {
  return (
    <section
      id="home"
      className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        {/* Left Column: Identity, Summary, CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={springTransition}
          className="lg:col-span-6 space-y-6"
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 liquid-pill rounded-full px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            <span className="font-mono text-xs text-slate-200 tracking-wide">
              {resumeData.educationShort} • {resumeData.location}
            </span>
          </div>

          {/* Display Heading & Monospace Role */}
          <div className="space-y-2.5">
            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight hero-display-title bg-clip-text text-transparent">
              {resumeData.name}
            </h1>
            <p className="font-mono text-sm sm:text-base text-cyan-300/95 tracking-tight">
              {resumeData.role}
            </p>
          </div>

          {/* Scannable Bio Paragraph */}
          <p className="text-sm sm:text-base leading-relaxed text-slate-300 max-w-xl">
            {resumeData.summary}
          </p>

          {/* CTA Row */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="liquid-glass liquid-glass-hover rounded-xl px-5 py-2.5 inline-flex items-center gap-2 text-sm font-medium text-white border-cyan-400/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_28px_rgba(34,211,238,0.16)] cursor-pointer"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="w-4 h-4 text-cyan-300" />
            </button>

            <button
              type="button"
              onClick={onFocusTerminal}
              className="liquid-pill liquid-glass-hover rounded-xl px-4 py-2.5 inline-flex items-center gap-2 text-sm font-medium text-slate-200 cursor-pointer"
            >
              <Terminal className="w-4 h-4 text-cyan-300" />
              <span>Open Terminal</span>
            </button>

            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => downloadResume()}
                className="liquid-pill liquid-glass-hover rounded-xl px-4 py-2.5 inline-flex items-center gap-2 text-sm font-medium text-slate-200 cursor-pointer"
              >
                <FileDown className="w-4 h-4 text-cyan-300" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                aria-label="Preview resume PDF"
                title="Preview Resume"
                className="liquid-pill liquid-glass-hover rounded-xl p-2.5 text-slate-300 hover:text-cyan-200 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 sm:pl-1">
              {LINKS.github ? (
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="liquid-pill liquid-glass-hover rounded-xl p-2.5 text-slate-300 hover:text-white"
                >
                  <Github className="w-4 h-4" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Link coming soon"
                  aria-label="GitHub profile (link coming soon)"
                  className="liquid-pill rounded-xl p-2.5 text-slate-500 opacity-50 cursor-not-allowed"
                >
                  <Github className="w-4 h-4" />
                </button>
              )}

              {LINKS.linkedin ? (
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="liquid-pill liquid-glass-hover rounded-xl p-2.5 text-slate-300 hover:text-white"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Link coming soon"
                  aria-label="LinkedIn profile (link coming soon)"
                  className="liquid-pill rounded-xl p-2.5 text-slate-500 opacity-50 cursor-not-allowed"
                >
                  <Linkedin className="w-4 h-4" />
                </button>
              )}

              <a
                href={`mailto:${resumeData.email}`}
                aria-label={`Email ${resumeData.email}`}
                className="liquid-pill liquid-glass-hover rounded-xl p-2.5 text-slate-300 hover:text-cyan-200"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive Liquid Glass Terminal */}
        <div className="lg:col-span-6">
          <InteractiveTerminal
            inputRef={terminalInputRef}
            onOpenProject={onInspectProject}
          />
        </div>
      </div>
    </section>
  );
}
