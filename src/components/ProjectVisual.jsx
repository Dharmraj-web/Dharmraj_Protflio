import { useEffect, useState } from 'react';
import { Cpu } from 'lucide-react';

const BROWSER_URLS = {
  neuroran: 'neuroran-5g.streamlit.app',
  synaphex: 'synap-hex.vercel.app',
  bhumix: 'bhumix.local // in-dev',
};

export function ProjectStatusBadge({ status, className = '' }) {
  const isProduction = status === 'Production';

  return (
    <span
      className={`inline-flex items-center gap-1.5 liquid-pill rounded-full font-mono text-[11px] font-medium ${
        className ? '' : 'px-2.5 py-1'
      } ${isProduction ? 'text-emerald-300' : 'text-amber-300'} ${className}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isProduction ? 'bg-emerald-400' : 'bg-amber-400'
        }`}
      />
      <span>{status}</span>
    </span>
  );
}

export default function ProjectVisual({
  project,
  zoomOnHover = false,
  showStatusBadge = true,
  compact = false,
  className = '',
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [project?.id, project?.image]);

  const showFallback = !project?.image || hasError;
  const isLightScreenshot = project?.id === 'neuroran' || project?.id === 'synaphex';
  const isBhumix = project?.id === 'bhumix';
  const browserUrl = project?.browserUrl || BROWSER_URLS[project?.id] || `${project?.id}.app`;

  return (
    <div className={`w-full overflow-hidden os-browser-frame ${className}`}>
      {/* Miniature OS Browser Bezel */}
      <div
        className={`os-browser-bezel flex items-center justify-between gap-2 select-none ${
          compact ? 'h-6 px-2.5' : 'h-7 px-3'
        }`}
      >
        <div
          className={`flex items-center shrink-0 ${
            compact ? 'gap-1 w-8' : 'gap-1.5 w-10'
          }`}
        >
          <span
            className={`rounded-full bg-rose-400/50 group-hover:bg-rose-400/90 transition-colors ${
              compact ? 'h-1.5 w-1.5' : 'h-2 w-2'
            }`}
          />
          <span
            className={`rounded-full bg-amber-300/50 group-hover:bg-amber-300/90 transition-colors ${
              compact ? 'h-1.5 w-1.5' : 'h-2 w-2'
            }`}
          />
          <span
            className={`rounded-full bg-emerald-400/50 group-hover:bg-emerald-400/90 transition-colors ${
              compact ? 'h-1.5 w-1.5' : 'h-2 w-2'
            }`}
          />
        </div>

        <div
          className={`os-browser-url rounded-full font-mono text-[10px] truncate max-w-[68%] ${
            compact ? 'px-2 py-px' : 'px-2.5 py-0.5'
          }`}
        >
          {browserUrl}
        </div>

        <div className={compact ? 'w-8 shrink-0' : 'w-10 shrink-0'} aria-hidden="true" />
      </div>

      {/* Screenshot / Fallback Stage */}
      <div
        className={`keep-dark-visual relative w-full overflow-hidden bg-[#070B14] ${
          compact ? 'aspect-[16/10]' : 'aspect-video'
        }`}
      >
        {!showFallback ? (
          <img
            src={project.image}
            alt={`${project.title} — ${project.subtitle}`}
            loading="lazy"
            decoding="async"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover object-top transition-transform duration-500 ease-out ${
              zoomOnHover ? 'group-hover:scale-105' : ''
            }`}
          />
        ) : (
          <div
            className={`relative h-full w-full flex flex-col justify-between p-4 sm:p-5 architectural-grid transition-transform duration-500 ease-out ${
              zoomOnHover ? 'group-hover:scale-[1.03]' : ''
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  project.status === 'Production'
                    ? 'radial-gradient(circle at 22% 25%, rgba(34, 211, 238, 0.16), transparent 58%), radial-gradient(circle at 82% 78%, rgba(99, 102, 241, 0.16), transparent 55%)'
                    : 'radial-gradient(circle at 22% 25%, rgba(251, 191, 36, 0.14), transparent 58%), radial-gradient(circle at 82% 78%, rgba(59, 130, 246, 0.15), transparent 55%)',
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-lg border border-white/[0.06]"
            />

            <div className="relative z-10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-slate-400">
              <Cpu className="w-3.5 h-3.5 text-cyan-400/85" />
              <span>arch://{project.id}</span>
            </div>

            <div className={`relative z-10 flex items-end justify-between gap-3 ${isBhumix ? 'pb-7' : ''}`}>
              <div className="min-w-0">
                <div className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-100 truncate">
                  {project.title}
                </div>
                <div className="font-mono text-[11px] text-cyan-300/85 truncate">
                  {project.subtitle}
                </div>
              </div>

              {project.stack?.length > 0 && (
                <span className="liquid-pill rounded-full px-2.5 py-1 font-mono text-[10px] text-slate-300 shrink-0">
                  {project.stack[0]} • {project.stack[1] ?? project.stack[0]}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Dark inner vignette for light-background screenshots + subtle bottom gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background: isLightScreenshot
              ? 'radial-gradient(ellipse at center, rgba(5, 7, 11, 0.08) 40%, rgba(5, 7, 11, 0.62) 100%), linear-gradient(to top, rgba(5, 7, 11, 0.72) 0%, transparent 38%)'
              : 'linear-gradient(to top, rgba(5, 7, 11, 0.7) 0%, transparent 38%)',
          }}
        />

        {/* Crisp inner border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.12)',
          }}
        />

        {/* Floating Status Pill (Top-Right) */}
        {showStatusBadge && (
          <div className="absolute top-3 right-3 z-20">
            <ProjectStatusBadge status={project.status} />
          </div>
        )}

        {/* Subtle Bottom-Left Concept Preview Pill for BHUMIX */}
        {isBhumix && (
          <div className="absolute bottom-3 left-3 z-20">
            <span className="inline-flex items-center gap-1.5 liquid-pill rounded-full px-2.5 py-1 font-mono text-[10px] text-amber-200/95 border-amber-400/25">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span>In Development • Concept Preview</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
