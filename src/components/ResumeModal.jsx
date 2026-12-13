import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import {
  RESUME_PDF_FILENAME,
  RESUME_PDF_URL,
  downloadResume,
} from '../utils/downloadResume';
import { useModalFocus } from '../hooks/useModalFocus';

const springTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 24,
};

export default function ResumeModal({ onClose }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  useModalFocus({
    isOpen: true,
    containerRef: modalRef,
    initialFocusRef: closeButtonRef,
    onClose,
  });

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview Modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[65] flex items-center justify-center p-3 sm:p-6 bg-[#05070B]/75 backdrop-blur-md"
    >
      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={springTransition}
        onClick={(e) => e.stopPropagation()}
        className="liquid-glass w-full max-w-4xl h-[86vh] rounded-2xl overflow-hidden flex flex-col bg-[#0A0F1A]/90"
      >
        {/* OS Window Header */}
        <div className="px-4 py-3 sm:px-5 border-b border-white/10 bg-slate-900/65 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
            </div>
            <div className="flex items-center gap-1.5 font-mono text-xs text-slate-300 truncate">
              <FileText className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="truncate">viewer://{RESUME_PDF_FILENAME}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => downloadResume()}
              aria-label="Download Resume PDF"
              className="liquid-pill liquid-glass-hover rounded-xl px-3 py-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-cyan-200 border-cyan-400/25 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-cyan-300" />
              <span>Download PDF</span>
            </button>

            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Resume PDF in New Tab"
              className="liquid-pill liquid-glass-hover rounded-xl px-3 py-1.5 hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-slate-200"
            >
              <ExternalLink className="w-3.5 h-3.5 text-cyan-300" />
              <span>Open in New Tab</span>
            </a>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="liquid-pill liquid-glass-hover rounded-lg p-1.5 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Viewer Body */}
        <div className="flex-1 bg-[#05070B]/70 p-3 sm:p-4 overflow-y-auto terminal-scroll flex flex-col">
          {/* Desktop Inline PDF Viewer */}
          <iframe
            src={`${RESUME_PDF_URL}#toolbar=0`}
            title="Dharmraj Patil Resume PDF"
            className="hidden sm:block w-full flex-1 min-h-[62vh] rounded-xl border border-white/10 bg-[#070B14]"
          />

          {/* Mobile Fallback Card */}
          <div className="flex sm:hidden flex-1 flex-col items-center justify-center text-center p-6 space-y-4 rounded-xl border border-white/10 architectural-grid bg-[#070B14]/85">
            <div className="liquid-pill rounded-2xl p-3 text-cyan-300">
              <FileText className="w-6 h-6" />
            </div>
            <div className="space-y-1.5 max-w-sm">
              <h3 className="font-display text-lg font-semibold text-white">
                Dharmraj Patil — Resume
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Mobile browsers often block inline PDF previews. Download the PDF or open it directly in your browser.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => downloadResume()}
                className="liquid-glass liquid-glass-hover rounded-xl px-4 py-2.5 inline-flex items-center gap-2 text-xs font-medium text-white border-cyan-400/30 cursor-pointer"
              >
                <Download className="w-4 h-4 text-cyan-300" />
                <span>Download PDF</span>
              </button>
              <a
                href={RESUME_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-pill liquid-glass-hover rounded-xl px-4 py-2.5 inline-flex items-center gap-2 text-xs font-medium text-slate-200"
              >
                <ExternalLink className="w-4 h-4 text-cyan-300" />
                <span>Open PDF</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
