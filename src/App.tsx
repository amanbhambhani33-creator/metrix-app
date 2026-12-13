import { Suspense, lazy, useEffect, type ComponentType } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import { initTrackingScripts } from './lib/analytics';
import { registerWebMcpTools } from './lib/webmcp';

function lazyWithRetry<T extends ComponentType<any>>(
  importer: () => Promise<{ default: T }>
) {
  return lazy(async () => {
    const reloadKey = 'sm_chunk_reload_attempted';
    try {
      const mod = await importer();
      if (typeof window !== 'undefined') {
        try {
          window.sessionStorage.removeItem(reloadKey);
        } catch {
          // ignore storage unavailability
        }
      }
      return mod;
    } catch (error) {
      if (typeof window !== 'undefined') {
        try {
          const alreadyReloaded = window.sessionStorage.getItem(reloadKey);
          if (!alreadyReloaded) {
            window.sessionStorage.setItem(reloadKey, '1');
            window.location.reload();
            return new Promise<{ default: T }>(() => {});
          }
        } catch {
          // fall through and let ErrorBoundary handle
        }
      }
      throw error;
    }
  });
}

const AboutPage = lazyWithRetry(() => import('./pages/AboutPage'));
const ServicesIndexPage = lazyWithRetry(() => import('./pages/ServicesIndexPage'));
const ServiceDetailPage = lazyWithRetry(() => import('./pages/ServiceDetailPage'));
const WorkPage = lazyWithRetry(() => import('./pages/WorkPage'));
const IndustriesPage = lazyWithRetry(() => import('./pages/IndustriesPage'));
const ContactPage = lazyWithRetry(() => import('./pages/ContactPage'));
const RealEstatePortalComparisonPage = lazyWithRetry(
  () => import('./pages/RealEstatePortalComparisonPage')
);
const ClientsPage = lazyWithRetry(() => import('./pages/ClientsPage'));
const SeoRouteResolver = lazyWithRetry(() => import('./pages/SeoRouteResolver'));
const FaqPage = lazyWithRetry(() => import('./pages/FaqPage'));
const PrivacyPolicyPage = lazyWithRetry(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazyWithRetry(() => import('./pages/TermsPage'));
const CookiePolicyPage = lazyWithRetry(() => import('./pages/CookiePolicyPage'));
const NotFoundPage = lazyWithRetry(() => import('./pages/NotFoundPage'));

function RouteLoadingShell() {
  return (
    <div
      className="mx-auto flex min-h-[60vh] max-w-[1320px] items-center justify-center px-4 py-20"
      aria-busy="true"
      aria-label="Loading page"
    >
      <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#E5EAF2] border-t-[#1838E8]" />
    </div>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  useEffect(() => {
    initTrackingScripts();
    return registerWebMcpTools();
  }, []);

  return (
    <MotionConfig reducedMotion="never">
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-white text-[#101D35]">
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<RouteLoadingShell />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/clients" element={<ClientsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesIndexPage />} />
                <Route
                  path="/services/zoho-crm"
                  element={<Navigate to="/services/crm-sales-automation" replace />}
                />
                <Route path="/services/:slug" element={<ServiceDetailPage />} />

                <Route
                  path="/insights/property-portals-vs-facebook-instagram-ads"
                  element={<RealEstatePortalComparisonPage />}
                />
                <Route path="/work" element={<WorkPage />} />
                <Route path="/industries" element={<IndustriesPage />} />
                <Route path="/faqs" element={<FaqPage />} />
                <Route path="/contact" element={<ContactPage />} />

                {/* DPDP & Legal Pages */}
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms-and-conditions" element={<TermsPage />} />
                <Route path="/cookie-policy" element={<CookiePolicyPage />} />

                {/* Search-Intent SEO / AEO / GEO Landing Pages & 404 */}
                <Route path="/:seoSlug" element={<SeoRouteResolver />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
