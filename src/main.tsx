import React, { Component, ErrorInfo, ReactNode, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { registerSW } from 'virtual:pwa-register';

// Register service worker for offline support in production environments
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    try {
      let updateSW: ((reloadPage?: boolean) => Promise<void>) | undefined;
      updateSW = registerSW({
        immediate: true,
        onNeedRefresh() {
          updateSW?.(true);
        },
        onOfflineReady() {
          console.info('WelMed is ready to work offline.');
        },
      });
    } catch (e) {
      console.warn('Service worker registration skipped:', e);
    }
  } else {
    // In development mode, unregister any stale service workers that may have been
    // registered previously and are intercepting dev requests
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      for (const registration of registrations) {
        registration.unregister();
      }
    }).catch(() => {});
  }
}

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class RootErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[WelMed App Error]', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F2] text-[#2B2320] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-[#2B2320]/15 shadow-xl text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#8B2020]/10 text-[#8B2020] flex items-center justify-center mx-auto text-xl font-bold">
              !
            </div>
            <h1 className="font-serif text-2xl font-bold text-[#2B2320]">
              Wel<span className="text-[#8B2020]">Med</span>
            </h1>
            <p className="text-sm text-[#2B2320]/80">
              An unexpected display issue occurred. Refreshing the view will restore your session.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => window.location.reload()}
                className="w-full py-3 rounded-full bg-[#8B2020] text-white font-semibold text-sm hover:bg-[#721818] transition-colors cursor-pointer"
              >
                Reload WelMed
              </button>
              <button
                onClick={() => {
                  window.location.hash = "";
                  window.location.pathname = "/";
                  window.location.reload();
                }}
                className="w-full py-2.5 rounded-full bg-gray-100 text-[#2B2320] font-medium text-xs hover:bg-gray-200 transition-colors cursor-pointer"
              >
                Return to Homepage
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <RootErrorBoundary>
        <App />
      </RootErrorBoundary>
    </StrictMode>,
  );
}

