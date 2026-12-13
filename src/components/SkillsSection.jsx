import { motion } from 'framer-motion';
import { BrainCircuit, Cloud, Code2, Cpu, Database } from 'lucide-react';
import { technicalExpertise } from '../data/resumeData';

const MODULE_META = {
  'languages-cs': {
    icon: Code2,
    spanClass: 'md:col-span-6 lg:col-span-7',
  },
  'ai-systems': {
    icon: BrainCircuit,
    spanClass: 'md:col-span-6 lg:col-span-5',
  },
  'backend-db': {
    icon: Database,
    spanClass: 'md:col-span-6 lg:col-span-5',
  },
  'frontend-cloud': {
    icon: Cloud,
    spanClass: 'md:col-span-6 lg:col-span-7',
  },
};

const springTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
};

function BentoSkillCard({ item, index }) {
  const meta = MODULE_META[item.id] || {
    icon: Cpu,
    spanClass: 'md:col-span-6',
  };
  const Icon = meta.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ ...springTransition, delay: index * 0.07 }}
      className={`group relative liquid-glass liquid-glass-hover rounded-2xl p-6 sm:p-7 overflow-hidden flex flex-col justify-between bg-[#0A0F1A]/55 ${meta.spanClass}`}
    >
      {/* Specular top-edge hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-cyan-300/35 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
      />

      <div className="relative z-10 space-y-5">
        {/* Card Header: Code badge + Icon + Skill count */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="liquid-pill rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-300 border-cyan-400/25">
              {item.code}
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              {item.skills.length} capabilities
            </span>
          </div>

          <div className="liquid-pill rounded-xl p-2 text-cyan-300 group-hover:text-cyan-200 transition-colors">
            <Icon className="w-4 h-4" />
          </div>
        </div>

        {/* Category Title & Description */}
        <div className="space-y-1.5">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-100 tracking-tight group-hover:text-white transition-colors">
            {item.category}
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Skill Pills */}
        <div className="flex flex-wrap gap-2 pt-1">
          {item.skills.map((skill) => (
            <span
              key={skill}
              className="liquid-pill rounded-full px-3 py-1.5 inline-flex items-center gap-2 font-mono text-xs text-slate-200 hover:text-cyan-200 hover:border-cyan-400/35 transition-colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/80" />
              <span>{skill}</span>
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function SkillsSection() {
  const totalCapabilities = technicalExpertise.reduce(
    (sum, group) => sum + group.skills.length,
    0
  );

  return (
    <section id="skills" className="scroll-mt-24 py-8 sm:py-12">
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
              // 02. TECHNICAL EXPERTISE
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Systems &amp; Stack Matrix
            </h2>
          </div>

          <div className="liquid-pill rounded-full px-3.5 py-1.5 inline-flex items-center gap-2 self-start sm:self-auto font-mono text-xs text-slate-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            <span>
              {technicalExpertise.length} Modules • {totalCapabilities} Verified Skills
            </span>
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {technicalExpertise.map((item, index) => (
            <BentoSkillCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
