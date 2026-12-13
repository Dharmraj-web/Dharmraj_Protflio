import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon } from 'lucide-react';
import { LINKS, resumeData } from '../data/resumeData';
import { downloadResume } from '../utils/downloadResume';

const QUICK_COMMANDS = [
  'recruiter',
  'projects',
  'benchmarks',
  'links',
  'stack',
  'resume',
  'clear',
];

const BOOT_SEQUENCE = [
  {
    id: 'boot-1',
    delay: 120,
    type: 'system',
    text: '[boot] initializing dharmraj@ai-lab shell...',
  },
  {
    id: 'boot-2',
    delay: 460,
    type: 'success',
    text: '[ok] verified resume context loaded (Shirpur, MH)',
  },
  {
    id: 'boot-3',
    delay: 820,
    type: 'info',
    text: "Welcome! Type 'help' or click a command chip below.",
  },
];

const springTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
};

function buildCommandResult(rawInput, onOpenProject) {
  const trimmed = rawInput.trim();
  const cmd = trimmed.toLowerCase();

  if (cmd.startsWith('open ')) {
    const targetSlug = cmd.slice(5).trim();
    const matched = resumeData.projects.find(
      (project) =>
        project.id.toLowerCase() === targetSlug ||
        project.title.toLowerCase() === targetSlug
    );
    if (matched) {
      onOpenProject?.(matched);
      return [
        {
          type: 'success',
          text: `Opening inspector://projects/${matched.id}...`,
        },
      ];
    }
    return [
      {
        type: 'error',
        text: `Project '${targetSlug}' not found. Try: open neuroran, open synaphex, or open bhumix.`,
      },
    ];
  }

  switch (cmd) {
    case 'help':
      return [
        { type: 'accent', text: 'Available commands:' },
        { type: 'row', label: 'recruiter', text: '10-second executive brief for hiring teams' },
        { type: 'row', label: 'whoami', text: 'Headline, education, location & focus areas' },
        { type: 'row', label: 'projects', text: 'Verified projects & key highlights' },
        { type: 'row', label: 'benchmarks', text: 'NeuroRAN 5G AI vs. classical simulator metrics' },
        { type: 'row', label: 'open <slug>', text: 'Open case study (neuroran | synaphex | bhumix)' },
        { type: 'row', label: 'stack', text: 'Categorized technical skills & tools' },
        { type: 'row', label: 'links', text: 'Active GitHub, LinkedIn, NeuroRAN & Synaphex URLs' },
        { type: 'row', label: 'contact', text: 'Email, phone & profile links' },
        { type: 'row', label: 'resume', text: 'Download Dharmraj-Patil-Resume.pdf' },
        { type: 'row', label: 'clear', text: 'Clear terminal output' },
      ];

    case 'recruiter':
      return [
        { type: 'accent', text: '10-Second Executive Brief:' },
        { type: 'row', label: 'Profile', text: "Dharmraj Patil — B.Tech IT '29, SVKM's COE Shirpur (Shirpur, MH)" },
        { type: 'row', label: '5G AI', text: 'NeuroRAN: 0.335 ms GPU inference inside 0.500 ms 5G slot (BLER 0.8958 → 0.2917)' },
        { type: 'row', label: 'AI RAG', text: 'Synaphex: Production multi-agent RAG with chunked streaming ingestion' },
        { type: 'row', label: 'Agri-AI', text: 'BHUMIX: Gemini leaf scan + OpenWeatherMap + live mandi prices (In Dev)' },
        { type: 'row', label: 'Leadership', text: "HackerRank Campus Crew (SVKM's COE) & IIT Bombay Techfest Crew" },
        { type: 'row', label: 'Contact', text: `${resumeData.email} | ${resumeData.phone}` },
      ];

    case 'benchmarks':
      return [
        { type: 'accent', text: 'NeuroRAN Verified Simulator Benchmarks (3.5 GHz n78, 16-QAM):' },
        { type: 'row', label: 'BLER', text: '0.8958 (Classical) → 0.2917 (NeuroRAN AI) | -0.6042 reduction' },
        { type: 'row', label: 'BER', text: '0.1363 (Classical) → 0.0483 (NeuroRAN AI)' },
        { type: 'row', label: 'GPU Latency', text: '0.335 ms / 0.500 ms 5G slot budget (67% used, 33% safety margin)' },
      ];

    case 'links':
      return [
        { type: 'accent', text: 'Active Live Links (click to open):' },
        { type: 'row', label: 'GitHub', text: LINKS.github, href: LINKS.github },
        { type: 'row', label: 'LinkedIn', text: LINKS.linkedin, href: LINKS.linkedin },
        { type: 'row', label: 'NeuroRAN', text: LINKS.neuroranDemo, href: LINKS.neuroranDemo },
        { type: 'row', label: 'Synaphex', text: LINKS.synaphexDemo, href: LINKS.synaphexDemo },
      ];

    case 'whoami':
      return [
        { type: 'accent', text: resumeData.name },
        { type: 'row', label: 'Headline', text: resumeData.headline },
        { type: 'row', label: 'Education', text: resumeData.educationShort },
        { type: 'row', label: 'Location', text: resumeData.location },
        {
          type: 'row',
          label: 'Focus',
          text: 'Backend systems, AI-powered applications (Gemini, RAG, deep learning), encryption-based security & cloud deployments',
        },
      ];

    case 'projects':
      return [
        { type: 'accent', text: 'Selected Projects:' },
        ...resumeData.projects.map((project, idx) => ({
          type: 'row',
          label: `0${idx + 1} ${project.name}`,
          text: project.highlight,
        })),
      ];

    case 'stack':
      return [
        { type: 'accent', text: 'Technical Stack:' },
        ...Object.entries(resumeData.skills).map(([category, items]) => ({
          type: 'row',
          label: category,
          text: items,
        })),
      ];

    case 'contact':
      return [
        { type: 'accent', text: 'Contact Channels:' },
        { type: 'row', label: 'Email', text: resumeData.email },
        { type: 'row', label: 'Phone', text: resumeData.phone },
        { type: 'row', label: 'GitHub', text: LINKS.github, href: LINKS.github },
        { type: 'row', label: 'LinkedIn', text: LINKS.linkedin, href: LINKS.linkedin },
      ];

    case 'resume':
      return [
        { type: 'success', text: 'Initiating download: Dharmraj-Patil-Resume.pdf...' },
      ];

    default:
      return [
        {
          type: 'error',
          text: `zsh: command not found: ${rawInput.trim()} — type 'help' for available commands.`,
        },
      ];
  }
}

export default function InteractiveTerminal({ inputRef, onOpenProject }) {
  const [entries, setEntries] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const scrollContainerRef = useRef(null);
  const entryCounterRef = useRef(0);

  // Fast, non-blocking boot sequence (~820ms total)
  useEffect(() => {
    const timers = BOOT_SEQUENCE.map((step) =>
      setTimeout(() => {
        setEntries((prev) => {
          if (prev.some((item) => item.id === step.id)) return prev;
          return [...prev, step];
        });
      }, step.delay)
    );

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries]);

  const executeCommand = (rawCommand) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    if (normalized === 'clear') {
      setEntries([]);
      setInputValue('');
      return;
    }

    if (normalized === 'resume') {
      downloadResume();
    }

    const commandId = `cmd-${++entryCounterRef.current}`;
    const resultLines = buildCommandResult(trimmed, onOpenProject).map((line, index) => ({
      ...line,
      id: `${commandId}-res-${index}`,
    }));

    setEntries((prev) => [
      ...prev,
      { id: commandId, type: 'command', text: trimmed },
      ...resultLines,
    ]);
    setInputValue('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(inputValue);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIndex);
      setInputValue(history[nextIndex]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInputValue('');
      } else {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInputValue(history[nextIndex]);
      }
    }
  };

  const renderedEntries = useMemo(
    () =>
      entries.map((entry) => {
        if (entry.type === 'command') {
          return (
            <div key={entry.id} className="flex items-start gap-2 pt-1.5 text-slate-100">
              <span className="text-cyan-400 select-none shrink-0">$</span>
              <span className="font-medium break-all">{entry.text}</span>
            </div>
          );
        }

        if (entry.type === 'row') {
          return (
            <div key={entry.id} className="pl-4 flex flex-col sm:flex-row sm:gap-3 text-xs leading-relaxed">
              <span className="text-cyan-300/90 font-semibold shrink-0 sm:min-w-[110px]">
                {entry.label}
              </span>
              {entry.href ? (
                <a
                  href={entry.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="text-cyan-200 underline decoration-cyan-400/40 hover:text-white break-all"
                >
                  {entry.text}
                </a>
              ) : (
                <span className="text-slate-300">{entry.text}</span>
              )}
            </div>
          );
        }

        const colorClass =
          entry.type === 'success'
            ? 'text-emerald-300/95'
            : entry.type === 'accent'
              ? 'text-cyan-300 font-semibold pt-1'
              : entry.type === 'error'
                ? 'text-rose-300/95 pl-4'
                : entry.type === 'system'
                  ? 'text-slate-400'
                  : 'text-slate-200';

        return (
          <div key={entry.id} className={`text-xs leading-relaxed ${colorClass}`}>
            {entry.text}
          </div>
        );
      }),
    [entries]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ ...springTransition, delay: 0.12 }}
      className="keep-dark-terminal liquid-glass rounded-2xl overflow-hidden flex flex-col"
    >
      {/* Translucent Terminal Header */}
      <div className="px-4 py-3 border-b border-white/10 bg-slate-900/50 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
        </div>

        <div className="flex items-center gap-1.5 font-mono text-xs text-slate-300 truncate">
          <TerminalIcon className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span>dharmraj@ai-lab:~</span>
        </div>

        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 liquid-pill rounded-full px-2 py-0.5">
          zsh
        </span>
      </div>

      {/* Terminal Output Area */}
      <div
        ref={scrollContainerRef}
        onClick={() => inputRef?.current?.focus()}
        className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] h-[270px] sm:h-[300px] overflow-y-auto terminal-scroll space-y-1.5 cursor-text bg-[#05070B]/45"
      >
        {renderedEntries}
      </div>

      {/* Interactive Command Prompt + Quick-Command Chips */}
      <div className="border-t border-white/10 bg-[#0A0F1A]/75 px-4 py-3 space-y-3">
        <form onSubmit={handleSubmit} className="flex items-center gap-2 font-mono text-xs sm:text-[13px]">
          <span className="text-cyan-400 select-none shrink-0 font-semibold">
            dharmraj@ai-lab:~$
          </span>
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type 'help'..."
            aria-label="Interactive portfolio terminal input"
            autoComplete="off"
            spellCheck="false"
            className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none caret-cyan-400"
          />
        </form>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Quick terminal commands">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => {
                executeCommand(cmd);
                inputRef?.current?.focus();
              }}
              className="liquid-pill liquid-glass-hover rounded-full px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:text-cyan-200 cursor-pointer"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
