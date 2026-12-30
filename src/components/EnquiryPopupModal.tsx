import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import ContactForm from './ContactForm';

const INITIAL_OPEN_DELAY_MS = 2500;
const STAY_REOPEN_DELAY_MS = 45000;
const SESSION_SUBMITTED_KEY = 'sm_popup_submitted';
const SESSION_DISMISS_COUNT_KEY = 'sm_popup_dismiss_count';
const MAX_POPUP_SHOWS_PER_SESSION = 2;

const SKIP_PATHS = new Set([
  '/seo-dashboard',
  '/privacy-policy',
  '/terms-and-conditions',
  '/cookie-policy',
  '/contact',
]);

function readSessionFlag(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeSessionFlag(key: string, value: string) {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // ignore storage errors
  }
}

export default function EnquiryPopupModal() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const isSkippedRoute = SKIP_PATHS.has(pathname.replace(/\/+$/, '') || '/');

  // Open shortly after initial visit if not already submitted/dismissed max times
  useEffect(() => {
    if (isSkippedRoute || typeof window === 'undefined') {
      setOpen(false);
      return;
    }
    if (readSessionFlag(SESSION_SUBMITTED_KEY) === '1') return;
    const dismissCount = Number(readSessionFlag(SESSION_DISMISS_COUNT_KEY) || '0');
    if (dismissCount >= MAX_POPUP_SHOWS_PER_SESSION) return;

    const delay = dismissCount === 0 ? INITIAL_OPEN_DELAY_MS : STAY_REOPEN_DELAY_MS;
    const timer = window.setTimeout(() => {
      if (readSessionFlag(SESSION_SUBMITTED_KEY) === '1') return;
      const latestDismiss = Number(readSessionFlag(SESSION_DISMISS_COUNT_KEY) || '0');
      if (latestDismiss < MAX_POPUP_SHOWS_PER_SESSION) {
        setOpen(true);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isSkippedRoute, open]);

  // Escape key & body scroll lock while open
  useEffect(() => {
    if (!open || typeof window === 'undefined') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    const current = Number(readSessionFlag(SESSION_DISMISS_COUNT_KEY) || '0');
    writeSessionFlag(SESSION_DISMISS_COUNT_KEY, String(current + 1));
  };

  const handleSubmitted = () => {
    writeSessionFlag(SESSION_SUBMITTED_KEY, '1');
  };

  if (!open || isSkippedRoute) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#101D35]/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-popup-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E5EAF2] bg-white shadow-2xl">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close enquiry popup"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5EAF2] bg-white text-[#101D35] transition-colors hover:border-[#101D35] hover:bg-[#F5F8FC]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="border-b border-[#E5EAF2] bg-[#F5F8FC] px-6 pt-6 pb-5 pr-16 sm:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1838E8]">
            Free Strategy Consultation
          </p>
          <h2
            id="enquiry-popup-title"
            className="mt-1.5 font-heading text-xl font-extrabold tracking-tight text-[#101D35] sm:text-2xl"
          >
            Want Qualified Leads for Your Business?
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#596579] sm:text-sm">
            Share your business goal below—our team will get back to you or connect on WhatsApp.
          </p>
        </div>

        <div className="px-6 py-5 sm:px-8 sm:py-6">
          <ContactForm
            idPrefix="popup-contact"
            compact
            onSuccess={handleSubmitted}
          />
        </div>
      </div>
    </div>
  );
}
