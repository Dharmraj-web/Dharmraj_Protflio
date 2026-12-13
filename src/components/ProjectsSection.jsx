import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data/resumeData';
import ProjectCard from './ProjectCard';

const FILTER_OPTIONS = ['All', 'Production', 'In Development'];

const springTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
};

export default function ProjectsSection({ onInspectProject }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return resumeData.projects;
    return resumeData.projects.filter((project) => project.status === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="scroll-mt-24 py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8">
        {/* Section Header + Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={springTransition}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-5"
        >
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-300/95">
              // 01. SELECTED ARCHITECTURES
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Key Projects
            </h2>
          </div>

          {/* Filter Bar */}
          <div
            role="group"
            aria-label="Filter projects by status"
            className="liquid-pill rounded-full p-1 inline-flex items-center gap-1 self-start sm:self-auto"
          >
            {FILTER_OPTIONS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={isActive}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                    isActive
                      ? 'text-cyan-200'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={springTransition}
                      className="absolute inset-0 rounded-full bg-white/10 border border-cyan-400/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Responsive Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onInspect={onInspectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
