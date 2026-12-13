import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Command,
  Copy,
  Cpu,
  ExternalLink,
  Eye,
  FileDown,
  FolderGit2,
  Github,
  GraduationCap,
  Home,
  Linkedin,
  Mail,
  Moon,
  Phone,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { LINKS, resumeData } from '../data/resumeData';
import { downloadResume } from '../utils/downloadResume';
import { useModalFocus } from '../hooks/useModalFocus';

const springTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
};

function fuzzyScore(query, target) {
  const q = query.trim().toLowerCase();
  if (!q) return 1;

  const text = target.toLowerCase();
  const directIdx = text.indexOf(q);
  if (directIdx !== -1) {
    return 100 - directIdx * 0.5;
  }

  let qi = 0;
  let score = 0;
  let consecutive = 0;

  for (let ti = 0; ti < text.length && qi < q.length; ti += 1) {
    if (text[ti] === q[qi]) {
      qi += 1;
      consecutive += 1;
      score += 4 + consecutive * 2;
    } else {
      consecutive = 0;
    }
  }

  return qi === q.length ? score : 0;
}

export default function CommandPalette({
  onClose,
  onNavigate,
  onInspectProject,
  onOpenResume,
  onCopy,
  theme = 'dark',
  onToggleTheme,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const modalRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const commands = useMemo(() => {
    const openExternal = (url) => {
      if (!url) return;
      window.open(url, '_blank', 'noopener,noreferrer');
    };

    const navCommands = [
      {
        id: 'nav-home',
        group: 'Navigation',
        label: 'Home',
        subtitle: 'Jump to Hero & Interactive Terminal',
        keywords: 'hero terminal top overview',
        icon: Home,
        action: () => onNavigate('home'),
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Projects',
        subtitle: 'Selected Architectures & Case Studies',
        keywords: 'work portfolio case study',
        icon: FolderGit2,
        action: () => onNavigate('projects'),
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        label: 'Technical Expertise',
        subtitle: 'Systems & Stack Bento Matrix',
        keywords: 'skills tech stack languages ai cloud',
        icon: Cpu,
        action: () => onNavigate('skills'),
      },
      {
        id: 'nav-experience',
        group: 'Navigation',
        label: 'Experience & Leadership',
        subtitle: 'HackerRank Crew & IIT Bombay Techfest',
        keywords: 'leadership campus crew roles timeline',
        icon: Briefcase,
        action: () => onNavigate('experience'),
      },
      {
        id: 'nav-education',
        group: 'Navigation',
        label: 'Education & Certifications',
        subtitle: 'B.Tech IT & Verified Credentials',
        keywords: 'degree college svkm certifications coursera',
        icon: GraduationCap,
        action: () => onNavigate('education'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Contact Hub',
        subtitle: 'Direct Channels & Mail Dispatch',
        keywords: 'email phone message social',
        icon: Mail,
        action: () => onNavigate('contact'),
      },
    ];

    const projectCommands = resumeData.projects.map((project) => ({
      id: `inspect-${project.id}`,
      group: 'Project Inspector',
      label: `Inspect ${project.title} Case Study`,
      subtitle: `${project.subtitle} • ${project.metric}`,
      keywords: `case study ${project.stack.join(' ')} ${project.status}`,
      icon: Sparkles,
      action: () => onInspectProject(project),
    }));

    const quickActions = [
      {
        id: 'action-toggle-theme',
        group: 'Quick Actions',
        label: 'Toggle Light / Dark Theme',
        subtitle:
          theme === 'dark'
            ? 'Currently Dark Mode — switch to frosted Light Mode'
            : 'Currently Light Mode — switch to obsidian Dark Mode',
        keywords: 'theme dark light mode appearance sun moon',
        icon: theme === 'dark' ? Sun : Moon,
        action: () => onToggleTheme?.(),
      },
      {
        id: 'action-download-resume',
        group: 'Quick Actions',
        label: 'Download Resume (PDF)',
        subtitle: 'Save Dharmraj-Patil-Resume.pdf to your device',
        keywords: 'cv pdf resume download',
        icon: FileDown,
        action: () => downloadResume(),
      },
      {
        id: 'action-preview-resume',
        group: 'Quick Actions',
        label: 'Preview Resume',
        subtitle: 'Open viewer://Dharmraj-Patil-Resume.pdf',
        keywords: 'cv pdf resume view modal',
        icon: Eye,
        action: () => onOpenResume(),
      },
      {
        id: 'action-copy-email',
        group: 'Quick Actions',
        label: `Copy Email (${resumeData.email})`,
        subtitle: 'Copy primary email to clipboard',
        keywords: 'clipboard mail address',
        icon: Copy,
        action: () => onCopy('Email copied', resumeData.email),
      },
      {
        id: 'action-copy-phone',
        group: 'Quick Actions',
        label: `Copy Phone (${resumeData.phone})`,
        subtitle: 'Copy phone number to clipboard',
        keywords: 'clipboard mobile call',
        icon: Phone,
        action: () => onCopy('Phone copied', resumeData.phone),
      },
      {
        id: 'action-open-github',
        group: 'Quick Actions',
        label: 'Open GitHub',
        subtitle: LINKS.github || 'Link coming soon',
        keywords: 'code repositories profile',
        icon: Github,
        trailingIcon: LINKS.github ? ExternalLink : undefined,
        disabled: !LINKS.github,
        action: () => openExternal(LINKS.github),
      },
      {
        id: 'action-open-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn',
        subtitle: LINKS.linkedin || 'Link coming soon',
        keywords: 'network profile connect',
        icon: Linkedin,
        trailingIcon: LINKS.linkedin ? ExternalLink : undefined,
        disabled: !LINKS.linkedin,
        action: () => openExternal(LINKS.linkedin),
      },
    ];

    return [...navCommands, ...projectCommands, ...quickActions];
  }, [onCopy, onInspectProject, onNavigate, onOpenResume, onToggleTheme, theme]);

  const filteredCommands = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return commands;

    return commands
      .map((cmd) => {
        const searchTarget = `${cmd.label} ${cmd.subtitle} ${cmd.group} ${cmd.keywords}`;
        return {
          cmd,
          score: fuzzyScore(trimmed, searchTarget),
        };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.cmd);
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useModalFocus({
    isOpen: true,
    containerRef: modalRef,
    initialFocusRef: inputRef,
    onClose,
    handleEscape: false,
  });

  // Scroll highlighted option into view
  useEffect(() => {
    const activeEl = listRef.current?.querySelector(`[data-cmd-index="${activeIndex}"]`);
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const executeCommand = (command) => {
    if (!command || command.disabled) return;
    onClose();
    setTimeout(() => {
      command.action();
    }, 0);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      onClose();
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (filteredCommands.length === 0) return;
      setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (filteredCommands.length === 0) return;
      setActiveIndex((prev) =>
        (prev - 1 + filteredCommands.length) % filteredCommands.length
      );
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      event.stopPropagation();
      executeCommand(filteredCommands[activeIndex]);
    }
  };

  // Group filtered commands while keeping flat indices for keyboard navigation
  const groupedSections = useMemo(() => {
    const groups = new Map();
    filteredCommands.forEach((cmd, flatIndex) => {
      if (!groups.has(cmd.group)) {
        groups.set(cmd.group, []);
      }
      groups.get(cmd.group).push({ cmd, flatIndex });
    });
    return Array.from(groups.entries());
  }, [filteredCommands]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="OS Spotlight Command Palette"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      onClick={onClose}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-[70] flex items-start justify-center pt-[10vh] sm:pt-[14vh] px-3 sm:px-6 bg-[#05070B]/75 backdrop-blur-md"
    >
      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.95, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -8 }}
        transition={springTransition}
        onClick={(e) => e.stopPropagation()}
        className="liquid-glass w-full max-w-2xl rounded-2xl overflow-hidden bg-[#0A0F1A]/90 flex flex-col max-h-[76vh]"
      >
        {/* Search Input Header */}
        <div className="px-4 py-3.5 sm:px-5 border-b border-white/10 flex items-center gap-3 bg-slate-900/55">
          <Search className="w-4 h-4 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, inspect projects, or run quick actions..."
            aria-label="Command palette search"
            autoComplete="off"
            spellCheck="false"
            className="w-full bg-transparent text-sm sm:text-[15px] text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="liquid-pill rounded-lg p-1.5 text-slate-400 hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command List */}
        <div
          ref={listRef}
          role="listbox"
          aria-label="Available commands"
          className="overflow-y-auto terminal-scroll p-2.5 sm:p-3 space-y-3"
        >
          {groupedSections.length === 0 ? (
            <div className="py-10 text-center space-y-1">
              <p className="font-mono text-xs text-slate-300">
                No matching commands for &ldquo;{query}&rdquo;
              </p>
              <p className="font-mono text-[11px] text-slate-500">
                Try &ldquo;NeuroRAN&rdquo;, &ldquo;Skills&rdquo;, or &ldquo;Copy Email&rdquo;
              </p>
            </div>
          ) : (
            groupedSections.map(([groupName, items]) => (
              <div key={groupName} className="space-y-1">
                <div className="px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-slate-400">
                  {groupName}
                </div>

                {items.map(({ cmd, flatIndex }) => {
                  const Icon = cmd.icon;
                  const TrailingIcon = cmd.trailingIcon;
                  const isActive = flatIndex === activeIndex;

                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      aria-disabled={cmd.disabled || undefined}
                      title={cmd.disabled ? 'Link coming soon' : undefined}
                      data-cmd-index={flatIndex}
                      onMouseEnter={() => setActiveIndex(flatIndex)}
                      onClick={() => executeCommand(cmd)}
                      className={`w-full text-left rounded-xl px-3 py-2.5 flex items-center justify-between gap-3 transition-colors ${
                        cmd.disabled
                          ? 'opacity-50 cursor-not-allowed border border-transparent'
                          : isActive
                            ? 'bg-white/10 border border-cyan-400/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] cursor-pointer'
                            : 'border border-transparent hover:bg-white/[0.04] cursor-pointer'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`rounded-lg p-2 shrink-0 border ${
                            isActive
                              ? 'bg-cyan-400/15 border-cyan-400/30 text-cyan-300'
                              : 'bg-slate-900/60 border-white/10 text-slate-400'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>

                        <div className="min-w-0">
                          <div
                            className={`text-sm font-medium truncate ${
                              isActive ? 'text-white' : 'text-slate-200'
                            }`}
                          >
                            {cmd.label}
                          </div>
                          <div className="font-mono text-[11px] text-slate-400 truncate">
                            {cmd.subtitle}
                          </div>
                        </div>
                      </div>

                      {TrailingIcon ? (
                        <TrailingIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      ) : isActive ? (
                        <span className="font-mono text-[10px] text-cyan-300 shrink-0">
                          ↵
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer Keyboard Hints */}
        <div className="px-4 py-2.5 sm:px-5 border-t border-white/10 bg-[#05070B]/70 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5 text-slate-300">
            <Command className="w-3.5 h-3.5 text-cyan-400" />
            <span>OS Launcher</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="liquid-pill rounded px-1.5 py-0.5 text-[10px] text-slate-200">
                ↑↓
              </kbd>
              <span>Navigate</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="liquid-pill rounded px-1.5 py-0.5 text-[10px] text-slate-200">
                ↵
              </kbd>
              <span>Select</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="liquid-pill rounded px-1.5 py-0.5 text-[10px] text-slate-200">
                ESC
              </kbd>
              <span>Close</span>
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
