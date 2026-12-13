import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Download, MapPin, Mail, Moon, Sun } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { downloadResume } from '../utils/downloadResume';

const springTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
};

function formatISTTime(date) {
  const formatted = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(date);
  return `${formatted} IST`;
}

export default function OSStatusBar({
  onOpenPalette,
  onNavigate,
  theme = 'dark',
  onToggleTheme,
}) {
  const [istTime, setIstTime] = useState(() => formatISTTime(new Date()));

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIstTime(formatISTTime(new Date()));
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={springTransition}
      className="fixed top-3 sm:top-4 inset-x-3 sm:inset-x-6 z-50 pointer-events-none"
    >
      <div className="mx-auto max-w-7xl pointer-events-auto">
        <div className="liquid-glass rounded-2xl px-3.5 py-2.5 sm:px-5 sm:py-2.5 flex items-center justify-between gap-3">
          {/* Left: Brand mark + pulsing emerald status */}
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-slate-100 hover:text-cyan-300 transition-colors whitespace-nowrap"
            >
              {resumeData.brandMark}
            </a>

            <div className="hidden sm:flex items-center gap-2 liquid-pill rounded-full px-2.5 py-1 min-w-0">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] text-emerald-300/95 truncate">
                {resumeData.status}
              </span>
            </div>

            {/* Compact mobile availability dot */}
            <span
              title={resumeData.status}
              aria-label={resumeData.status}
              className="relative flex sm:hidden h-2 w-2 shrink-0"
            >
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
          </div>

          {/* Center: Location + Live IST Clock */}
          <div className="hidden lg:flex items-center gap-4 font-mono text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-cyan-400/90" />
              {resumeData.location}
            </span>
            <span className="text-slate-600" aria-hidden="true">
              |
            </span>
            <span className="tabular-nums text-slate-300">{istTime}</span>
          </div>

          {/* Right: Interactive Cmd+K pill, Theme toggle, Resume & Quick Contact */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette (Command+K)"
              className="liquid-pill liquid-glass-hover rounded-full px-2 py-1.5 sm:px-3 inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-slate-200 cursor-pointer"
            >
              <Command className="w-3.5 h-3.5 text-cyan-300" />
              <span className="hidden min-[440px]:inline">Cmd+K</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="liquid-pill liquid-glass-hover rounded-full p-1.5 sm:px-2.5 sm:py-1.5 inline-flex items-center justify-center text-slate-200 cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ opacity: 0, rotate: -45, scale: 0.75 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 45, scale: 0.75 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex"
                  >
                    <Sun className="w-3.5 h-3.5 text-amber-300" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ opacity: 0, rotate: 45, scale: 0.75 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -45, scale: 0.75 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex"
                  >
                    <Moon className="w-3.5 h-3.5 text-cyan-300" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => downloadResume()}
              aria-label="Download resume PDF"
              className="liquid-pill liquid-glass-hover rounded-full px-2 py-1.5 sm:px-3 inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-slate-200 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-cyan-300" />
              <span>Resume</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              aria-label="Jump to contact section"
              className="liquid-pill liquid-glass-hover rounded-full px-2 py-1.5 sm:px-3 inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-cyan-200 border-cyan-400/25 hover:border-cyan-300/45"
            >
              <Mail className="w-3.5 h-3.5 text-cyan-300" />
              <span className="hidden min-[440px]:inline">Contact</span>
            </a>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
