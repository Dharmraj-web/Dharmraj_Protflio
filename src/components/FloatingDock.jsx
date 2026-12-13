import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Cpu,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
} from 'lucide-react';

const DOCK_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'contact', label: 'Contact', icon: Mail },
];

const springTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
};

export default function FloatingDock({ onNavigate }) {
  const [activeId, setActiveId] = useState('home');
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    const sections = DOCK_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return;

    const visibilityMap = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityMap.set(entry.target.id, entry.intersectionRatio);
        });

        let bestId = null;
        let bestRatio = 0;

        for (const item of DOCK_ITEMS) {
          const ratio = visibilityMap.get(item.id) || 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = item.id;
          }
        }

        if (bestId && bestRatio > 0) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      aria-label="Primary OS Dock Navigation"
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ ...springTransition, delay: 0.18 }}
      className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-1.5rem)]"
    >
      <div className="liquid-glass rounded-2xl px-2 py-1.5 sm:px-2.5 sm:py-2 flex items-center gap-1 sm:gap-1.5">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          const isHovered = hoveredId === item.id;

          return (
            <div key={item.id} className="relative flex flex-col items-center">
              {/* Hover Tooltip */}
              {isHovered && (
                <motion.span
                  initial={{ opacity: 0, y: 6, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={springTransition}
                  className="hidden sm:block absolute -top-10 px-2.5 py-1 rounded-lg liquid-pill font-mono text-[11px] text-slate-100 whitespace-nowrap pointer-events-none"
                >
                  {item.label}
                </motion.span>
              )}

              <button
                type="button"
                onClick={() => {
                  setActiveId(item.id);
                  onNavigate(item.id);
                }}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-xl p-2.5 sm:p-3 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-cyan-200'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dock-active-pill"
                    transition={springTransition}
                    className="absolute inset-0 rounded-xl bg-white/10 border border-cyan-400/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_18px_rgba(34,211,238,0.14)]"
                  />
                )}
                <Icon className="relative z-10 w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              </button>
            </div>
          );
        })}
      </div>
    </motion.nav>
  );
}
