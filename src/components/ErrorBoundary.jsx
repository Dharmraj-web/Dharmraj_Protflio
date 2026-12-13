import { Component } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Keep recovery clean without polluting production console
  }

  handleReload = () => {
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex items-center justify-center p-4 sm:p-6">
          <div className="liquid-glass rounded-2xl p-6 sm:p-8 max-w-md w-full text-center space-y-5">
            <div className="liquid-pill rounded-2xl p-3 w-fit mx-auto text-amber-300">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                System Recovery Mode
              </div>
              <h1 className="font-display text-2xl font-bold text-white">
                Unexpected Runtime Interrupt
              </h1>
              <p className="text-sm text-slate-400 leading-relaxed">
                A component encountered an unexpected state. Reload the portfolio shell to restore normal operation.
              </p>
            </div>

            <button
              type="button"
              onClick={this.handleReload}
              className="liquid-glass liquid-glass-hover rounded-xl px-5 py-2.5 inline-flex items-center gap-2 text-sm font-medium text-white border-cyan-400/35 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-cyan-300" />
              <span>Reload Portfolio</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
