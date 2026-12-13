import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const springTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
};

export default function ToastContainer({ toasts }) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed top-20 right-4 sm:right-6 z-[80] flex flex-col items-end gap-2"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={springTransition}
            className="liquid-glass rounded-xl px-4 py-2.5 flex items-center gap-2.5 border-cyan-400/25 shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="font-mono text-xs text-slate-100">{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
