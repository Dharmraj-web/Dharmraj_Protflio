import { motion } from 'framer-motion';
import { Building2, Calendar, ChevronRight, Terminal } from 'lucide-react';
import { experience } from '../data/resumeData';

const springTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
};

export default function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 py-8 sm:py-12">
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
              // 03. LEADERSHIP &amp; COMMUNITY
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Leadership &amp; Experience
            </h2>
          </div>

          <div className="liquid-pill rounded-full px-3.5 py-1.5 inline-flex items-center gap-2 self-start sm:self-auto font-mono text-xs text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span>{experience.length} Active Campus Roles</span>
          </div>
        </motion.div>

        {/* OS-Styled Timeline */}
        <div className="relative space-y-6">
          {/* Vertical Spine on sm+ screens */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-5 top-6 bottom-6 w-px bg-gradient-to-b from-cyan-400/50 via-blue-500/30 to-transparent"
          />

          {experience.map((entry, index) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ ...springTransition, delay: index * 0.08 }}
              className="relative sm:pl-14"
            >
              {/* Timeline Node Marker */}
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute left-[13px] top-6 h-3.5 w-3.5 items-center justify-center rounded-full bg-[#05070B] border border-cyan-400/60 shadow-[0_0_14px_rgba(34,211,238,0.45)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </div>

              <div className="group liquid-glass liquid-glass-hover rounded-2xl overflow-hidden bg-[#0A0F1A]/55">
                {/* OS Window Header Strip */}
                <div className="px-4 py-2.5 sm:px-6 border-b border-white/10 bg-slate-900/50 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>proc://experience/{entry.id}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-cyan-300/90" />
                      <span>{entry.period}</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 liquid-pill rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>{entry.status}</span>
                    </span>
                  </div>
                </div>

                {/* Role, Organization & Highlights */}
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-100 tracking-tight group-hover:text-white transition-colors">
                      {entry.role}
                    </h3>

                    <span className="liquid-pill rounded-full px-3 py-1 inline-flex items-center gap-1.5 self-start sm:self-auto font-mono text-xs text-cyan-200 border-cyan-400/20">
                      <Building2 className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                      <span>{entry.organization}</span>
                    </span>
                  </div>

                  <ul className="space-y-2.5 pt-1">
                    {entry.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
