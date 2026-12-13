import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { ArrowLeft, Terminal } from 'lucide-react';
import OSStatusBar from './components/OSStatusBar';
import HeroSection from './components/HeroSection';
import ImpactStrip from './components/ImpactStrip';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import OSFooter from './components/OSFooter';
import FloatingDock from './components/FloatingDock';
import ToastContainer from './components/ToastContainer';
import { resumeData } from './data/resumeData';

const ProjectModal = lazy(() => import('./components/ProjectModal'));
const CommandPalette = lazy(() => import('./components/CommandPalette'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));

const THEME_STORAGE_KEY = 'portfolio-theme';

function getInitialTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function findProjectFromSearch(searchString) {
  try {
    const slug = new URLSearchParams(searchString).get('project');
    if (!slug) return null;
    const normalized = slug.trim().toLowerCase();
    return (
      resumeData.projects.find((project) => project.id.toLowerCase() === normalized) ||
      null
    );
  } catch {
    return null;
  }
}

function isKnownPortfolioRoute(pathname) {
  return pathname === '/' || pathname === '/index.html';
}

export default function App() {
  const terminalInputRef = useRef(null);
  const toastCounterRef = useRef(0);
  const [theme, setTheme] = useState(getInitialTheme);
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [selectedProject, setSelectedProject] = useState(() =>
    findProjectFromSearch(window.location.search)
  );
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
      root.setAttribute('data-theme', 'dark');
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in private contexts
    }
  }, [theme]);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
      setSelectedProject(findProjectFromSearch(window.location.search));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openProjectModal = useCallback((project) => {
    if (!project) return;
    setSelectedProject(project);
    const params = new URLSearchParams(window.location.search);
    params.set('project', project.id);
    const nextUrl = `${window.location.pathname}?${params.toString()}${window.location.hash}`;
    window.history.replaceState(null, '', nextUrl);
  }, []);

  const closeProjectModal = useCallback(() => {
    setSelectedProject(null);
    const params = new URLSearchParams(window.location.search);
    if (params.has('project')) {
      params.delete('project');
      const query = params.toString();
      const nextUrl = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
      window.history.replaceState(null, '', nextUrl);
    }
  }, []);

  const returnToHomeRoute = useCallback(() => {
    window.history.pushState(null, '', '/');
    setPathname('/');
    setSelectedProject(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const showToast = useCallback((message) => {
    const id = ++toastCounterRef.current;
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2400);
  }, []);

  const copyWithToast = useCallback(
    async (label, value) => {
      try {
        await navigator.clipboard.writeText(value);
        showToast(label);
      } catch {
        showToast(`${label}: ${value}`);
      }
    },
    [showToast]
  );

  const scrollToSection = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const focusTerminal = useCallback(() => {
    const homeEl = document.getElementById('home');
    if (homeEl && window.scrollY > 180) {
      homeEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      terminalInputRef.current?.focus({ preventScroll: true });
    }, 120);
  }, []);

  // Listen for global toast events (e.g., downloadResume helper)
  useEffect(() => {
    const handleToastEvent = (event) => {
      if (event.detail) {
        showToast(event.detail);
      }
    };

    window.addEventListener('portfolio:toast', handleToastEvent);
    return () => window.removeEventListener('portfolio:toast', handleToastEvent);
  }, [showToast]);

  // Central body scroll lock whenever any modal or command palette is open
  useEffect(() => {
    if (!isPaletteOpen && !selectedProject && !isResumeOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isPaletteOpen, selectedProject, isResumeOpen]);

  // Global Cmd+K / Ctrl+K Command Palette shortcut
  useEffect(() => {
    const handleGlobalKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  // Lightweight cursor-reactive --mouse-x / --mouse-y sheen on .liquid-glass-hover cards
  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!isFinePointer.matches || reducedMotion.matches) return undefined;

    let rafId = 0;

    const handlePointerMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      const target = event.target?.closest?.('.liquid-glass-hover');
      if (!target) return;

      const { clientX, clientY } = event;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = target.getBoundingClientRect();
        target.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
        target.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
      });
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  const isNotFound = !isKnownPortfolioRoute(pathname);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] overflow-x-clip transition-colors duration-300">
        {/* Ambient Layered Backdrop */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
          {/* Architectural dot/grid layer */}
          <div className="absolute inset-0 architectural-grid opacity-70" />

          {/* Slow-drifting GPU radial light mesh (8-14% opacity) */}
          <div
            className="animate-mesh-a absolute -top-[18%] -left-[12%] h-[62vh] w-[62vw] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(34, 211, 238, 0.12) 0%, rgba(59, 130, 246, 0.08) 45%, transparent 72%)',
            }}
          />
          <div
            className="animate-mesh-b absolute top-[28%] -right-[14%] h-[66vh] w-[58vw] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(99, 102, 241, 0.13) 0%, rgba(59, 130, 246, 0.09) 42%, transparent 72%)',
            }}
          />
          <div
            className="animate-mesh-a absolute -bottom-[20%] left-[20%] h-[52vh] w-[56vw] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(34, 211, 238, 0.09) 0%, rgba(99, 102, 241, 0.08) 48%, transparent 74%)',
            }}
          />
        </div>

        {isNotFound ? (
          <main className="relative z-10 min-h-screen flex items-center justify-center p-4 sm:p-6">
            <div className="liquid-glass rounded-2xl p-6 sm:p-9 max-w-md w-full text-center space-y-5 bg-[#0A0F1A]/60">
              <div className="liquid-pill rounded-2xl p-3 w-fit mx-auto text-cyan-300">
                <Terminal className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <span className="liquid-pill rounded-full px-3 py-1 font-mono text-xs text-cyan-300 inline-block">
                  404 // ROUTE NOT FOUND
                </span>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Unmapped Path
                </h1>
                <p className="text-sm text-slate-400 leading-relaxed">
                  The route <code className="font-mono text-cyan-300">{pathname}</code> does not exist in {resumeData.brandMark}.
                </p>
              </div>

              <button
                type="button"
                onClick={returnToHomeRoute}
                className="liquid-glass liquid-glass-hover rounded-xl px-5 py-2.5 inline-flex items-center gap-2 text-sm font-medium text-white border-cyan-400/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_28px_rgba(34,211,238,0.16)] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-cyan-300" />
                <span>Return to Portfolio</span>
              </button>
            </div>
          </main>
        ) : (
          <>
            {/* Fixed Top OS Status Bar */}
            <OSStatusBar
              onOpenPalette={() => setIsPaletteOpen(true)}
              onNavigate={scrollToSection}
              theme={theme}
              onToggleTheme={toggleTheme}
            />

            {/* Main Content */}
            <main className="relative z-10 pb-28 sm:pb-32">
              <HeroSection
                terminalInputRef={terminalInputRef}
                onFocusTerminal={focusTerminal}
                onOpenResume={() => setIsResumeOpen(true)}
                onInspectProject={openProjectModal}
                onNavigate={scrollToSection}
              />

              <ImpactStrip />

              <ProjectsSection onInspectProject={openProjectModal} />

              <SkillsSection />

              <ExperienceSection />

              <EducationSection />

              <ContactSection
                onCopySuccess={showToast}
                onOpenResume={() => setIsResumeOpen(true)}
              />

              <OSFooter onNavigate={scrollToSection} />
            </main>

            {/* Fixed Bottom OS Navigation Dock */}
            <FloatingDock onNavigate={scrollToSection} />

            {/* Lazy-Loaded Interactive OS Case-Study Inspector Modal */}
            <Suspense fallback={null}>
              <AnimatePresence>
                {selectedProject && (
                  <ProjectModal
                    project={selectedProject}
                    onClose={closeProjectModal}
                  />
                )}
              </AnimatePresence>
            </Suspense>

            {/* Lazy-Loaded Global Cmd+K / Ctrl+K Spotlight Command Palette */}
            <Suspense fallback={null}>
              <AnimatePresence>
                {isPaletteOpen && (
                  <CommandPalette
                    onClose={() => setIsPaletteOpen(false)}
                    onNavigate={scrollToSection}
                    onInspectProject={openProjectModal}
                    onOpenResume={() => setIsResumeOpen(true)}
                    onCopy={copyWithToast}
                    theme={theme}
                    onToggleTheme={toggleTheme}
                  />
                )}
              </AnimatePresence>
            </Suspense>

            {/* Lazy-Loaded Resume PDF Preview Modal */}
            <Suspense fallback={null}>
              <AnimatePresence>
                {isResumeOpen && (
                  <ResumeModal onClose={() => setIsResumeOpen(false)} />
                )}
              </AnimatePresence>
            </Suspense>
          </>
        )}

        {/* Liquid-Glass Toast Notifications */}
        <ToastContainer toasts={toasts} />

        {/* Vercel Web Analytics */}
        <Analytics />
      </div>
    </MotionConfig>
  );
}
