import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { LINKS, resumeData } from '../data/resumeData';

export default function OSFooter({ onNavigate }) {
  return (
    <footer className="mt-10 sm:mt-14 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="liquid-glass rounded-2xl px-5 py-6 sm:px-8 sm:py-7 bg-[#0A0F1A]/45 space-y-5">
          {/* Centered Personal Sign-off */}
          <div className="text-center space-y-2">
            <p className="font-display text-sm sm:text-base font-medium text-slate-200 tracking-tight">
              Built with ❤️, more with ☕
            </p>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
              Thanks for stopping by my corner of the internet. Whether you&apos;re here to explore my work, talk tech, or collaborate on something bold — let&apos;s build something meaningful together.
            </p>
          </div>

          {/* Bottom OS Metadata, Social Links & Copyright Row */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 font-mono text-xs text-slate-400">
              <span className="text-slate-200 font-semibold">{resumeData.brandMark}</span>
              <span className="text-slate-600" aria-hidden="true">
                •
              </span>
              <span>{resumeData.location}</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 font-mono text-xs text-slate-400">
              <span>© 2026 {resumeData.name}</span>

              {LINKS.github && (
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="liquid-pill liquid-glass-hover rounded-full p-2 text-slate-300 hover:text-white"
                >
                  <Github className="w-3.5 h-3.5 text-cyan-300" />
                </a>
              )}

              {LINKS.linkedin && (
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="liquid-pill liquid-glass-hover rounded-full p-2 text-slate-300 hover:text-white"
                >
                  <Linkedin className="w-3.5 h-3.5 text-cyan-300" />
                </a>
              )}

              <button
                type="button"
                onClick={() => onNavigate('home')}
                aria-label="Scroll back to top"
                className="liquid-pill liquid-glass-hover rounded-full px-3 py-1.5 inline-flex items-center gap-1.5 text-slate-200 hover:text-cyan-200 cursor-pointer"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5 text-cyan-300" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
