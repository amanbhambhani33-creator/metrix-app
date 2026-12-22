import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Calculator, Compass, Sparkles, X } from 'lucide-react';

const STORAGE_KEY = 'sm_growth_spotlight_dismissed_v1';

const SPOTLIGHT_ITEMS = [
  {
    title: 'Agency Selection Test',
    subtitle: '8-question check before hiring any agency',
    path: '/insights/agency-selection-test',
    accent: '#1838E8',
    tag: 'Interactive',
  },
  {
    title: 'First 30 Days Blueprint',
    subtitle: 'Week 1–4 execution roadmap explained',
    path: '/insights/first-30-days-with-an-agency',
    accent: '#8657E8',
    tag: 'Timeline',
  },
  {
    title: 'Cost of Marketing Mistakes',
    subtitle: '10 traps with illustrative ₹ math & fixes',
    path: '/insights/cost-of-marketing-mistakes',
    accent: '#FF6548',
    tag: 'Series',
  },
  {
    title: 'Business Growth Calculators',
    subtitle: 'CPL, CPQL, CAC, fee value & LTV tools',
    path: '/insights/tools',
    accent: '#101D35',
    tag: '4 Tools',
  },
  {
    title: 'Industry Growth Playbooks',
    subtitle: 'Real Estate, D2C, Retail & Events',
    path: '/insights/industry-growth-playbooks',
    accent: '#1838E8',
    tag: 'Playbooks',
  },
] as const;

export default function GrowthSpotlightDrawer() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  // Close popup automatically when navigating to a new page
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Gently auto-reveal once per session after reading pause or scroll (never on legal/contact pages)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isQuietRoute =
      pathname === '/privacy-policy' ||
      pathname === '/terms-and-conditions' ||
      pathname === '/cookie-policy' ||
      pathname === '/contact' ||
      pathname.startsWith('/insights/');

    if (isQuietRoute) return;

    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === '1') return;
    } catch {
      return;
    }

    let triggered = false;
    const triggerOnce = () => {
      if (triggered) return;
      triggered = true;
      setOpen(true);
      try {
        window.sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {
        // ignore storage restrictions
      }
      window.clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };

    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 300 && window.scrollY / scrollable > 0.35) {
        triggerOnce();
      }
    };

    const timer = window.setTimeout(triggerOnce, 11000);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pathname]);

  // Allow closing with Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const handleDismiss = () => {
    setOpen(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // ignore storage unavailability
    }
  };

  return (
    <div className="pointer-events-none fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6 max-w-[calc(100vw-2rem)]">
      <AnimatePresence mode="wait">
        {open ? (
          <motion.aside
            key="spotlight-card"
            role="dialog"
            aria-modal="false"
            aria-label="New Growth Intelligence Highlights"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="pointer-events-auto w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white shadow-2xl shadow-[#101D35]/20"
          >
            {/* Header Band */}
            <div className="flex items-start justify-between gap-3 bg-[#101D35] px-5 py-4 text-white">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>New on Supreme Metrix</span>
                </p>
                <p className="mt-1 font-heading text-base font-extrabold leading-snug text-white">
                  Explore Growth Intelligence
                </p>
              </div>
              <button
                type="button"
                onClick={handleDismiss}
                aria-label="Close highlights"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Highlight List */}
            <div className="divide-y divide-[#E5EAF2] p-2">
              {SPOTLIGHT_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={handleDismiss}
                  className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F5F8FC]"
                >
                  <div className="min-w-0 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-8 w-1 shrink-0 rounded-full"
                      style={{ backgroundColor: item.accent }}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="truncate font-heading text-sm font-bold text-[#101D35] group-hover:text-[#1838E8]">
                          {item.title}
                        </p>
                        <span className="shrink-0 rounded bg-[#F5F8FC] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#596579] group-hover:bg-white">
                          {item.tag}
                        </span>
                      </div>
                      <p className="truncate text-xs text-[#596579]">{item.subtitle}</p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-[#596579] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1838E8]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>

            {/* Footer Action */}
            <div className="flex items-center justify-between gap-3 border-t border-[#E5EAF2] bg-[#F5F8FC] px-5 py-3">
              <Link
                to="/insights/tools"
                onClick={handleDismiss}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#596579] hover:text-[#101D35]"
              >
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tools</span>
              </Link>
              <Link
                to="/insights"
                onClick={handleDismiss}
                className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wide text-[#1838E8] hover:underline"
              >
                <span>Open Full Hub</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.aside>
        ) : (
          <motion.button
            key="spotlight-pill"
            type="button"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            aria-label="Open new Growth Intelligence highlights"
            className="pointer-events-auto inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-white/15 bg-[#101D35] px-4 py-2 text-xs font-bold text-white shadow-lg shadow-[#101D35]/25 transition-colors hover:bg-[#1838E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1838E8]"
          >
            <span
              aria-hidden="true"
              className="relative inline-flex h-2.5 w-2.5 shrink-0 items-center justify-center"
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A5E65A] opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A5E65A]" />
            </span>
            <Compass className="h-3.5 w-3.5 text-[#A5E65A]" aria-hidden="true" />
            <span className="whitespace-nowrap">New · Growth Guides</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
