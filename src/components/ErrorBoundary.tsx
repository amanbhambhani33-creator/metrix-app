import { Component, type ErrorInfo, type ReactNode } from 'react';
import { buildWhatsAppUrl, WHATSAPP_NUMBER_DISPLAY } from '../data/siteData';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidMount() {
    if (typeof window !== 'undefined') {
      window.setTimeout(() => {
        if (!this.state.hasError) {
          try {
            window.sessionStorage.removeItem('sm_dep_mismatch_reload_attempted');
            window.sessionStorage.removeItem('sm_preload_reload_attempted');
            window.sessionStorage.removeItem('sm_chunk_reload_attempted');
          } catch {
            // ignore storage restrictions
          }
        }
      }, 3000);
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    const isDepMismatch =
      /reading 'use(?:Context|State|Effect|Ref|Memo|Callback|LayoutEffect|Reducer)'|Invalid hook call/i.test(
        error.message || ''
      );
    if (typeof window !== 'undefined' && isDepMismatch) {
      const reloadKey = 'sm_dep_mismatch_reload_attempted';
      try {
        if (!window.sessionStorage.getItem(reloadKey)) {
          window.sessionStorage.setItem(reloadKey, '1');
          window.location.reload();
          return;
        }
      } catch {
        // ignore storage restrictions and fall through to console.error
      }
    }
    console.error('Supreme Metrix render recovery:', error, info.componentStack);
  }

  handleReload = () => {
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.removeItem('sm_dep_mismatch_reload_attempted');
        window.sessionStorage.removeItem('sm_preload_reload_attempted');
        window.sessionStorage.removeItem('sm_chunk_reload_attempted');
      } catch {
        // ignore storage restrictions
      }
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-16 text-center text-[#101D35]">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1838E8]">
            Supreme Metrix
          </p>
          <h1 className="mt-4 max-w-xl text-2xl font-extrabold tracking-tight sm:text-4xl">
            Let&apos;s refresh this view.
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#596579] sm:text-base">
            A newer version of the page is ready or a temporary connection issue occurred. Reload to
            continue.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.handleReload}
              className="rounded-lg bg-[#101D35] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1838E8]"
            >
              Reload Page
            </button>
            <a
              href={buildWhatsAppUrl('Hello Supreme Metrix, I would like to discuss marketing growth.')}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[#E5EAF2] bg-white px-5 py-3 text-sm font-semibold text-[#101D35] transition-colors hover:border-[#101D35]"
            >
              WhatsApp {WHATSAPP_NUMBER_DISPLAY}
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
