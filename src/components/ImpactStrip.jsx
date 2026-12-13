import { motion } from 'framer-motion';
import { GraduationCap, Rocket, Users, Zap } from 'lucide-react';

const IMPACT_TILES = [
  {
    id: 'gpu-inference',
    metric: '0.335 ms',
    label: '5G AI GPU Inference',
    sublabel: '< 0.500 ms slot budget',
    icon: Zap,
  },
  {
    id: 'production-deployments',
    metric: '2',
    label: 'Production Deployments',
    sublabel: 'NeuroRAN & Synaphex',
    icon: Rocket,
  },
  {
    id: 'campus-leadership',
    metric: '2',
    label: 'Campus Leadership Roles',
    sublabel: 'HackerRank & IITB Techfest',
    icon: Users,
  },
  {
    id: 'education-focus',
    metric: "B.Tech IT '29",
    label: "SVKM's COE Shirpur",
    sublabel: 'Full-Stack & AI Focus',
    icon: GraduationCap,
  },
];

const springTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
};

export default function ImpactStrip() {
  return (
    <section
      aria-label="Key Engineering Highlights"
      className="relative pb-10 sm:pb-14 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-2 lg:grid-cols-4 gap-4">
        {IMPACT_TILES.map((tile, index) => {
          const Icon = tile.icon;

          return (
            <motion.article
              key={tile.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ ...springTransition, delay: index * 0.06 }}
              className="group liquid-glass liquid-glass-hover rounded-2xl p-4 sm:p-5 bg-[#0A0F1A]/50 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {tile.metric}
                </span>
                <div className="liquid-pill rounded-xl p-2 text-cyan-300 shrink-0 group-hover:text-cyan-200 transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="space-y-0.5">
                <div className="text-xs sm:text-sm font-semibold text-slate-200">
                  {tile.label}
                </div>
                <div className="font-mono text-[11px] text-slate-400">
                  {tile.sublabel}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
