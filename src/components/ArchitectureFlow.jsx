import { Fragment } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Scale } from 'lucide-react';

const springTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
};

function FlowConnector({ index }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Horizontal Connector (Desktop md+) */}
      <div
        aria-hidden="true"
        className="hidden md:flex items-center justify-center w-7 shrink-0 relative"
      >
        <svg
          viewBox="0 0 28 16"
          fill="none"
          className="w-7 h-4 text-cyan-400/65"
        >
          <line
            x1="0"
            y1="8"
            x2="22"
            y2="8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="2 2"
          />
          <path
            d="M19 4L24 8L19 12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {!prefersReducedMotion && (
          <motion.span
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: [-10, 8], opacity: [0, 1, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              delay: index * 0.35,
              ease: 'easeInOut',
            }}
            className="absolute h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.85)]"
          />
        )}
      </div>

      {/* Vertical Connector (Mobile < md) */}
      <div
        aria-hidden="true"
        className="flex md:hidden items-center justify-center h-6 relative"
      >
        <svg
          viewBox="0 0 16 24"
          fill="none"
          className="w-4 h-6 text-cyan-400/65"
        >
          <line
            x1="8"
            y1="0"
            x2="8"
            y2="19"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="2 2"
          />
          <path
            d="M4 16L8 21L12 16"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {!prefersReducedMotion && (
          <motion.span
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: [-8, 8], opacity: [0, 1, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              delay: index * 0.35,
              ease: 'easeInOut',
            }}
            className="absolute h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.85)]"
          />
        )}
      </div>
    </>
  );
}

export default function ArchitectureFlow({ stages = [], tradeOff = null }) {
  if (!stages.length) return null;

  return (
    <div className="space-y-4">
      <div className="space-y-3.5">
        <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
          End-to-End System Pipeline
        </h4>

        <div className="flex flex-col md:flex-row md:items-stretch">
          {stages.map((stage, index) => (
            <Fragment key={stage.step}>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...springTransition, delay: index * 0.06 }}
                className="liquid-glass rounded-xl p-3.5 flex-1 flex flex-col justify-between gap-2.5 bg-[#0A0F1A]/55"
              >
                <span className="liquid-pill rounded-md px-2 py-0.5 w-fit font-mono text-[10px] font-semibold text-cyan-300 border-cyan-400/25">
                  {stage.step}
                </span>

                <div className="space-y-1">
                  <h5 className="font-display text-sm font-bold text-slate-100 leading-snug">
                    {stage.title}
                  </h5>
                  <p className="font-mono text-[11px] text-slate-400 leading-relaxed">
                    {stage.subtitle}
                  </p>
                </div>
              </motion.div>

              {index < stages.length - 1 && <FlowConnector index={index} />}
            </Fragment>
          ))}
        </div>
      </div>

      {tradeOff && (
        <div className="liquid-glass rounded-xl p-4 sm:p-5 bg-[#0A0F1A]/55 space-y-2.5 border-cyan-400/20">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-cyan-300">
            <Scale className="w-3.5 h-3.5 shrink-0" />
            <span>Key Architectural Trade-Off</span>
          </div>
          <h5 className="font-display text-sm sm:text-base font-bold text-white leading-snug">
            {tradeOff.decision}
          </h5>
          <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
            {tradeOff.rationale}
          </p>
        </div>
      )}
    </div>
  );
}
