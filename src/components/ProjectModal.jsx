import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ExternalLink,
  GitBranch,
  Github,
  Layers,
  Lightbulb,
  Terminal,
  TrendingUp,
  Wrench,
  X,
} from 'lucide-react';
import ProjectVisual, { ProjectStatusBadge } from './ProjectVisual';
import ArchitectureFlow from './ArchitectureFlow';
import { useModalFocus } from '../hooks/useModalFocus';

const INSPECTOR_TABS = [
  { id: 'build-logs', label: 'Build Logs', icon: Terminal },
  { id: 'architecture', label: 'Architecture', icon: GitBranch },
  { id: 'impact', label: 'Impact & Stack', icon: Layers },
];

const BUILD_LOG_FIELDS = [
  { key: 'blocker', label: 'Blocker', icon: AlertTriangle, pillClass: 'log-pill-blocker' },
  { key: 'approach', label: 'Approach', icon: Wrench, pillClass: 'log-pill-approach' },
  { key: 'impact', label: 'Impact', icon: TrendingUp, pillClass: 'log-pill-impact' },
  { key: 'learning', label: 'Learning', icon: Lightbulb, pillClass: 'log-pill-learning' },
];

const springTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
};

function BenchmarkPanel({ benchmarks }) {
  const prefersReducedMotion = useReducedMotion();
  const { bler, ber, latency } = benchmarks;

  const blerClassicalPct = `${Math.round(bler.classical * 1000) / 10}%`;
  const blerAiPct = `${Math.round(bler.ai * 1000) / 10}%`;
  const berClassicalPct = '100%';
  const berAiPct = `${Math.round((ber.ai / ber.classical) * 1000) / 10}%`;
  const latencyPct = Math.round((latency.value / latency.budget) * 100);
  const latencyBarWidth = `${latencyPct}%`;

  const barTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.65, ease: [0.22, 1, 0.36, 1] };

  return (
    <div className="space-y-4 pt-4 border-t border-white/10">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
          Verified Simulator Benchmarks
        </h4>
        <span className="liquid-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] text-emerald-300 border-emerald-400/25">
          {latency.value.toFixed(3)} {latency.unit} / {latency.budget.toFixed(3)} {latency.unit} Slot
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3.5">
        {/* BLER Comparison */}
        <div className="liquid-pill rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-slate-200">
              {bler.label}
            </span>
            <span className="liquid-pill rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300 border-emerald-400/25">
              {bler.delta} reduction
            </span>
          </div>

          <div className="space-y-2">
            <div className="space-y-1">
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>Classical 5G (LS + LMMSE)</span>
                <span className="tabular-nums text-slate-200">{bler.classical.toFixed(4)}</span>
              </div>
              <div className="benchmark-track h-2 rounded-full overflow-hidden">
                <motion.div
                  initial={prefersReducedMotion ? { width: blerClassicalPct } : { width: '0%' }}
                  animate={{ width: blerClassicalPct }}
                  transition={barTransition}
                  className="h-full rounded-full bg-slate-400/75"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-300">
                <span className="text-cyan-300">NeuroRAN AI (299K ResNet)</span>
                <span className="tabular-nums font-semibold text-emerald-300">
                  {bler.ai.toFixed(4)}
                </span>
              </div>
              <div className="benchmark-track h-2 rounded-full overflow-hidden">
                <motion.div
                  initial={prefersReducedMotion ? { width: blerAiPct } : { width: '0%' }}
                  animate={{ width: blerAiPct }}
                  transition={{ ...barTransition, delay: prefersReducedMotion ? 0 : 0.08 }}
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
                />
              </div>
            </div>
          </div>
        </div>

        {/* BER Comparison */}
        <div className="liquid-pill rounded-xl p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-slate-200">
              {ber.label}
            </span>
            <span className="font-mono text-[11px] tabular-nums text-cyan-300">
              {ber.classical.toFixed(4)} → {ber.ai.toFixed(4)}
            </span>
          </div>

          <div className="space-y-2">
            <div className="space-y-1">
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>Classical BER</span>
                <span className="tabular-nums text-slate-200">{ber.classical.toFixed(4)}</span>
              </div>
              <div className="benchmark-track h-2 rounded-full overflow-hidden">
                <motion.div
                  initial={prefersReducedMotion ? { width: berClassicalPct } : { width: '0%' }}
                  animate={{ width: berClassicalPct }}
                  transition={barTransition}
                  className="h-full rounded-full bg-slate-400/75"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-300">
                <span className="text-cyan-300">NeuroRAN AI BER</span>
                <span className="tabular-nums font-semibold text-emerald-300">
                  {ber.ai.toFixed(4)}
                </span>
              </div>
              <div className="benchmark-track h-2 rounded-full overflow-hidden">
                <motion.div
                  initial={prefersReducedMotion ? { width: berAiPct } : { width: '0%' }}
                  animate={{ width: berAiPct }}
                  transition={{ ...barTransition, delay: prefersReducedMotion ? 0 : 0.08 }}
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 5G Slot Latency Budget Bar */}
        <div className="liquid-pill rounded-xl p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-slate-200">
              {latency.label}
            </span>
            <span className="font-mono text-[11px] tabular-nums text-emerald-300">
              {latency.value.toFixed(3)} {latency.unit} ({latencyPct}% of {latency.budget.toFixed(3)} {latency.unit})
            </span>
          </div>

          <div className="relative benchmark-track h-3 rounded-full overflow-hidden">
            <motion.div
              initial={prefersReducedMotion ? { width: latencyBarWidth } : { width: '0%' }}
              animate={{ width: latencyBarWidth }}
              transition={{ ...barTransition, delay: prefersReducedMotion ? 0 : 0.12 }}
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400"
            />
            {/* 0.500 ms Real-Time Slot Threshold Marker at right edge */}
            <div
              aria-hidden="true"
              className="absolute right-0 top-0 bottom-0 w-0.5 bg-amber-300/90"
            />
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span>0.000 {latency.unit}</span>
            <span className="text-amber-300">
              Real-Time Threshold: {latency.budget.toFixed(3)} {latency.unit}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MilestonesRoadmap({ milestones }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="space-y-3 pt-4 border-t border-white/10">
      <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
        Development Roadmap
      </h4>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {milestones.map((item) => {
          const isCompleted = item.status === 'completed';
          const isInProgress = item.status === 'in-progress';

          return (
            <div
              key={item.step}
              className="liquid-pill rounded-xl p-3.5 flex flex-col justify-between gap-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-slate-400">
                  STAGE {item.step}
                </span>

                {isCompleted ? (
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Done</span>
                  </span>
                ) : isInProgress ? (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-amber-300">
                    <span className="relative flex h-2 w-2">
                      {!prefersReducedMotion && (
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                      )}
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
                    </span>
                    <span>Active</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
                    <span className="h-2 w-2 rounded-full border border-slate-400/70" />
                    <span>Next</span>
                  </span>
                )}
              </div>

              <div className="text-xs sm:text-sm font-medium text-slate-200 leading-snug">
                {item.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SystemMetricsGrid({ metrics }) {
  return (
    <div className="space-y-3 pt-4 border-t border-white/10">
      <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
        Production Systems Proof Grid
      </h4>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="liquid-glass rounded-xl p-4 bg-[#0A0F1A]/50 space-y-1.5"
          >
            <div className="font-mono text-xl sm:text-2xl font-bold text-cyan-300 tracking-tight">
              {metric.value}
            </div>
            <div className="font-display text-sm font-semibold text-white">
              {metric.label}
            </div>
            <p className="font-mono text-[11px] text-slate-400 leading-relaxed">
              {metric.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('build-logs');
  const prefersReducedMotion = useReducedMotion();
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    setActiveTab('build-logs');
  }, [project?.id]);

  useModalFocus({
    isOpen: Boolean(project),
    containerRef: modalRef,
    initialFocusRef: closeButtonRef,
    onClose,
  });

  if (!project) return null;

  const renderTabContent = () => {
    switch (activeTab) {
      case 'build-logs':
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                Engineering Build Logs
              </h4>
              <span className="font-mono text-[11px] text-slate-400">
                {project.caseStudy.challenges.length} documented entries
              </span>
            </div>

            <div className="space-y-4">
              {project.caseStudy.challenges.map((entry, index) => (
                <motion.article
                  key={entry.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { ...springTransition, delay: index * 0.05 }
                  }
                  className="liquid-glass rounded-xl p-4 sm:p-5 bg-[#0A0F1A]/50 space-y-3.5"
                >
                  {/* Header Row */}
                  <div className="flex items-center gap-3 pb-2.5 border-b border-white/10">
                    <span className="liquid-pill rounded-lg px-2.5 py-1 font-mono text-xs font-semibold text-cyan-300 border-cyan-400/25 shrink-0 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h5 className="font-display text-base sm:text-lg font-bold text-white tracking-tight">
                      {entry.title}
                    </h5>
                  </div>

                  {/* 2x2 Desktop Grid: Blocker / Approach / Impact / Learning */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {BUILD_LOG_FIELDS.map((field) => {
                      const FieldIcon = field.icon;
                      return (
                        <div
                          key={field.key}
                          className="liquid-pill rounded-xl p-3.5 space-y-2"
                        >
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${field.pillClass}`}
                          >
                            <FieldIcon className="w-3 h-3 shrink-0" />
                            <span>{field.label}</span>
                          </span>
                          <p className="text-xs sm:text-[13px] leading-relaxed text-slate-200">
                            {entry[field.key]}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        );

      case 'architecture':
        return (
          <ArchitectureFlow
            stages={project.architecture}
            tradeOff={project.tradeOff}
          />
        );

      case 'impact':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                Measured Outcome
              </h4>
              <div className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <p>{project.caseStudy.impact}</p>
              </div>
            </div>

            {project.benchmarks && <BenchmarkPanel benchmarks={project.benchmarks} />}

            {project.systemMetrics && (
              <SystemMetricsGrid metrics={project.systemMetrics} />
            )}

            {project.milestones && <MilestonesRoadmap milestones={project.milestones} />}

            <div className="space-y-2 pt-3 border-t border-white/10">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Verified Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="liquid-pill rounded-full px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${project.id}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-[#05070B]/75 backdrop-blur-md"
    >
      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={springTransition}
        onClick={(e) => e.stopPropagation()}
        className="liquid-glass w-full max-w-3xl max-h-[90vh] rounded-2xl overflow-hidden flex flex-col bg-[#0A0F1A]/85"
      >
        {/* OS Window Header */}
        <div className="px-4 py-3 sm:px-5 border-b border-white/10 bg-slate-900/65 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
            </div>
            <span className="font-mono text-xs text-slate-300 truncate">
              inspector://projects/{project.id}
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <ProjectStatusBadge status={project.status} />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study inspector"
              className="liquid-pill liquid-glass-hover rounded-lg p-1.5 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto terminal-scroll flex-1">
          {/* Top Banner: 16:9 OS Browser Frame */}
          <ProjectVisual project={project} showStatusBadge={false} />

          <div className="p-5 sm:p-7 space-y-6">
            {/* Title, Metric & Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3
                    id={`modal-title-${project.id}`}
                    className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight"
                  >
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-cyan-300 liquid-pill rounded-full px-3 py-1">
                    {project.subtitle}
                  </span>
                </div>
                <p className="font-mono text-xs text-cyan-200/90">
                  {project.metric}
                </p>
              </div>

              {(project.liveUrl !== null || project.githubUrl !== null) && (
                <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
                  <div className="flex items-center gap-2">
                    {project.liveUrl !== null &&
                      (project.liveUrl ? (
                        <div className="relative group/demo">
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="liquid-pill liquid-glass-hover rounded-xl px-3.5 py-2 inline-flex items-center gap-1.5 text-xs font-medium text-cyan-200 border-cyan-400/25"
                          >
                            <ExternalLink className="w-3.5 h-3.5 text-cyan-300" />
                            <span>Live Demo</span>
                          </a>
                          {project.coldStartNote && (
                            <div
                              role="tooltip"
                              className="pointer-events-none opacity-0 group-hover/demo:opacity-100 group-focus-within/demo:opacity-100 transition-opacity duration-200 absolute bottom-full left-0 sm:left-auto sm:right-0 mb-2 w-56 z-30 liquid-glass rounded-xl px-3 py-2 font-mono text-[10px] leading-relaxed text-slate-200 border-cyan-400/25"
                            >
                              <span className="inline-flex items-start gap-1.5">
                                <Clock className="w-3 h-3 text-cyan-300 shrink-0 mt-0.5" />
                                <span>{project.coldStartNote}</span>
                              </span>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="relative group/demo">
                          <button
                            type="button"
                            disabled
                            title={project.coldStartNote ? `Link coming soon • ${project.coldStartNote}` : 'Link coming soon'}
                            className="liquid-pill rounded-xl px-3.5 py-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 opacity-50 cursor-not-allowed"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </button>
                          {project.coldStartNote && (
                            <div
                              role="tooltip"
                              className="pointer-events-none opacity-0 group-hover/demo:opacity-100 group-focus-within/demo:opacity-100 transition-opacity duration-200 absolute bottom-full left-0 sm:left-auto sm:right-0 mb-2 w-56 z-30 liquid-glass rounded-xl px-3 py-2 font-mono text-[10px] leading-relaxed text-slate-200 border-cyan-400/25"
                            >
                              <span className="inline-flex items-start gap-1.5">
                                <Clock className="w-3 h-3 text-cyan-300 shrink-0 mt-0.5" />
                                <span>{project.coldStartNote}</span>
                              </span>
                            </div>
                          )}
                        </div>
                      ))}

                    {project.githubUrl !== null &&
                      (project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="liquid-pill liquid-glass-hover rounded-xl px-3.5 py-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-200"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          title="Link coming soon"
                          className="liquid-pill rounded-xl px-3.5 py-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 opacity-50 cursor-not-allowed"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </button>
                      ))}
                  </div>

                  {project.coldStartNote && (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                      <Clock className="w-3 h-3 text-cyan-300/80 shrink-0" />
                      <span>{project.coldStartNote}</span>
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Pinned Project Overview Strip (WHAT IT IS | WHY IT MATTERS) */}
            <div className="liquid-glass rounded-xl p-4 sm:p-5 bg-[#0A0F1A]/50 grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="what-it-is-callout rounded-r-xl px-3.5 py-2.5 space-y-1">
                <div className="font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                  WHAT IT IS
                </div>
                <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed">
                  {project.whatItIs}
                </p>
              </div>

              <div className="liquid-pill rounded-xl px-3.5 py-2.5 space-y-1">
                <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-300">
                  WHY IT MATTERS
                </div>
                <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed">
                  {project.whyItMatters}
                </p>
              </div>
            </div>

            {/* Interactive Case-Study Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Case study sections"
              className="liquid-pill rounded-xl p-1.5 flex flex-wrap sm:grid sm:grid-cols-3 gap-1"
            >
              {INSPECTOR_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex-1 min-w-fit rounded-lg px-2.5 sm:px-3 py-2 inline-flex items-center justify-center gap-1.5 font-mono text-[11px] sm:text-xs transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-cyan-200'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="inspector-tab-pill"
                        transition={springTransition}
                        className="absolute inset-0 rounded-lg bg-white/10 border border-cyan-400/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                      />
                    )}
                    <Icon className="relative z-10 w-3.5 h-3.5 shrink-0" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Tab Content Panel */}
            <motion.div
              key={activeTab}
              role="tabpanel"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="liquid-glass rounded-xl p-5 bg-[#05070B]/55"
            >
              {renderTabContent()}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
