import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, ExternalLink, Github } from 'lucide-react';
import ProjectVisual, { ProjectStatusBadge } from './ProjectVisual';

const springTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
};

export default function ProjectCard({ project, index, onInspect }) {
  const visibleStack = project.stack.slice(0, 3);
  const remainingStackCount = Math.max(0, project.stack.length - 3);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ ...springTransition, delay: index * 0.08 }}
      onClick={() => onInspect(project)}
      className="group relative liquid-glass liquid-glass-hover rounded-2xl overflow-hidden flex flex-col h-full bg-[#0A0F1A]/55 cursor-pointer"
    >
      {/* Crisp specular top-edge accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
      />

      {/* Slim OS Browser Frame + 16:10 Screenshot */}
      <ProjectVisual project={project} zoomOnHover showStatusBadge={false} compact />

      {/* Compact Card Body */}
      <div className="relative z-20 p-4 flex-1 flex flex-col gap-2.5">
        {/* 1. Header Row (Single Line) */}
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-slate-100 tracking-tight truncate group-hover:text-white transition-colors">
            {project.title}
          </h3>
          <ProjectStatusBadge
            status={project.status}
            className="px-2 py-0.5 text-[11px] shrink-0"
          />
        </div>

        {/* 2. Headline Metric Line */}
        <p className="font-mono text-xs font-medium text-cyan-400 truncate">
          {project.headlineMetric || project.metric}
        </p>

        {/* 3. 2-Line Plain Summary */}
        <p className="text-sm leading-snug line-clamp-2 text-slate-300">
          {project.whatItIs}
        </p>

        {/* 4. Single-Row Tech Strip */}
        <div className="flex items-center gap-1.5 flex-nowrap overflow-hidden pt-0.5">
          {visibleStack.map((tech) => (
            <span
              key={tech}
              className="liquid-pill rounded-full px-2 py-0.5 font-mono text-[11px] text-slate-300 whitespace-nowrap"
            >
              {tech}
            </span>
          ))}
          {remainingStackCount > 0 && (
            <span className="liquid-pill rounded-full px-2 py-0.5 font-mono text-[11px] text-cyan-300 border-cyan-400/20 whitespace-nowrap shrink-0">
              +{remainingStackCount}
            </span>
          )}
        </div>

        {/* Single-Row Action Footer */}
        <div className="mt-auto pt-3 border-t border-white/10 flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspect(project);
            }}
            className="flex-1 h-9 liquid-pill liquid-glass-hover rounded-xl px-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-cyan-200 border-cyan-400/25 hover:border-cyan-300/45 cursor-pointer"
          >
            <span>Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-cyan-300" />
          </button>

          {/* Compact Live Demo Icon Button */}
          {project.liveUrl ? (
            <div className="relative group/demo shrink-0">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${project.title} Live Demo`}
                title={
                  project.coldStartNote
                    ? `${project.title} Live Demo (${project.coldStartNote})`
                    : `${project.title} Live Demo`
                }
                className="h-9 w-9 liquid-pill liquid-glass-hover rounded-xl inline-flex items-center justify-center text-cyan-300 hover:text-white"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
              {project.coldStartNote && (
                <div
                  role="tooltip"
                  className="pointer-events-none opacity-0 group-hover/demo:opacity-100 group-focus-within/demo:opacity-100 transition-opacity duration-200 absolute bottom-full right-0 mb-2 w-56 z-30 liquid-glass rounded-xl px-3 py-2 font-mono text-[10px] leading-relaxed text-slate-200 border-cyan-400/25"
                >
                  <span className="inline-flex items-start gap-1.5">
                    <Clock className="w-3 h-3 text-cyan-300 shrink-0 mt-0.5" />
                    <span>{project.coldStartNote}</span>
                  </span>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              disabled
              title="Live demo coming soon"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${project.title} Live Demo (coming soon)`}
              className="h-9 w-9 shrink-0 liquid-pill rounded-xl inline-flex items-center justify-center text-slate-500 opacity-50 cursor-not-allowed"
            >
              <ExternalLink className="w-4 h-4" />
            </button>
          )}

          {/* Compact GitHub Icon Button */}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${project.title} GitHub Repository`}
              title={`${project.title} GitHub Repository`}
              className="h-9 w-9 shrink-0 liquid-pill liquid-glass-hover rounded-xl inline-flex items-center justify-center text-slate-300 hover:text-white"
            >
              <Github className="w-4 h-4" />
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="GitHub repository coming soon"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${project.title} GitHub Repository (coming soon)`}
              className="h-9 w-9 shrink-0 liquid-pill rounded-xl inline-flex items-center justify-center text-slate-500 opacity-50 cursor-not-allowed"
            >
              <Github className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
