import { Suspense, lazy, useEffect, type ComponentType } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import {
  captureAttributionContext,
  initTrackingScripts,
  trackPageView,
} from './lib/analytics';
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
const InsightsHubPage = lazyWithRetry(() => import('./pages/InsightsHubPage'));
const InsightsToolsPage = lazyWithRetry(() => import('./pages/InsightsToolsPage'));
const InsightsCategoryPage = lazyWithRetry(() => import('./pages/InsightsCategoryPage'));
const InsightsArticlePage = lazyWithRetry(() => import('./pages/InsightsArticlePage'));
const AgencySelectionTestPage = lazyWithRetry(() => import('./pages/AgencySelectionTestPage'));
const First30DaysPage = lazyWithRetry(() => import('./pages/First30DaysPage'));
const MarketingMistakesPage = lazyWithRetry(() => import('./pages/MarketingMistakesPage'));
const MarketingMistakeArticlePage = lazyWithRetry(
  () => import('./pages/MarketingMistakeArticlePage')
);
const IndustryPlaybooksPage = lazyWithRetry(() => import('./pages/IndustryPlaybooksPage'));
const IndustryPlaybookDetailPage = lazyWithRetry(
  () => import('./pages/IndustryPlaybookDetailPage')
);
const PerspectiveHubPage = lazyWithRetry(() => import('./pages/PerspectiveHubPage'));
const PerspectiveArticlePage = lazyWithRetry(() => import('./pages/PerspectiveArticlePage'));
const ClientsPage = lazyWithRetry(() => import('./pages/ClientsPage'));
const SeoRouteResolver = lazyWithRetry(() => import('./pages/SeoRouteResolver'));
const FaqPage = lazyWithRetry(() => import('./pages/FaqPage'));
const QuestionsHubPage = lazyWithRetry(() => import('./pages/QuestionsHubPage'));
const PrivacyPolicyPage = lazyWithRetry(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazyWithRetry(() => import('./pages/TermsPage'));
const CookiePolicyPage = lazyWithRetry(() => import('./pages/CookiePolicyPage'));
const SeoHealthDashboardPage = lazyWithRetry(() => import('./pages/SeoHealthDashboardPage'));
const MetaAdsUpdatesPage = lazyWithRetry(() => import('./pages/MetaAdsUpdatesPage'));
const MetaAdsUpdateDetailPage = lazyWithRetry(() => import('./pages/MetaAdsUpdateDetailPage'));
const MetaAdsGlossaryPage = lazyWithRetry(() => import('./pages/MetaAdsGlossaryPage'));
const SolutionsDirectoryPage = lazyWithRetry(() => import('./pages/SolutionsDirectoryPage'));
const NewLaunchProjectsPage = lazyWithRetry(() => import('./pages/NewLaunchProjectsPage'));
const NotFoundPage = lazyWithRetry(() => import('./pages/NotFoundPage'));
const GrowthSpotlightDrawer = lazyWithRetry(
  () => import('./components/insights/GrowthSpotlightDrawer')
);
const FloatingSearchButton = lazyWithRetry(() => import('./components/FloatingSearchButton'));
const EnquiryPopupModal = lazyWithRetry(() => import('./components/EnquiryPopupModal'));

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
    captureAttributionContext();
    trackPageView(pathname);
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
    captureAttributionContext();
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
                <Route path="/insights" element={<InsightsHubPage />} />
                <Route path="/insights/tools" element={<InsightsToolsPage />} />
                <Route
                  path="/insights/agency-selection-test"
                  element={<AgencySelectionTestPage />}
                />
                <Route
                  path="/insights/first-30-days-with-an-agency"
                  element={<First30DaysPage />}
                />
                <Route
                  path="/insights/cost-of-marketing-mistakes"
                  element={<MarketingMistakesPage />}
                />
                <Route
                  path="/insights/cost-of-marketing-mistakes/:slug"
                  element={<MarketingMistakeArticlePage />}
                />
                <Route
                  path="/insights/industry-growth-playbooks"
                  element={<IndustryPlaybooksPage />}
                />
                <Route
                  path="/insights/industry-growth-playbooks/:industrySlug"
                  element={<IndustryPlaybookDetailPage />}
                />
                <Route
                  path="/insights/supreme-metrix-perspective"
                  element={<PerspectiveHubPage />}
                />
                <Route
                  path="/insights/supreme-metrix-perspective/:slug"
                  element={<PerspectiveArticlePage />}
                />
                <Route path="/insights/:category" element={<InsightsCategoryPage />} />
                <Route path="/insights/:category/:slug" element={<InsightsArticlePage />} />
                <Route path="/work" element={<WorkPage />} />
                <Route path="/industries" element={<IndustriesPage />} />
                <Route path="/faqs" element={<FaqPage />} />
                <Route path="/questions" element={<QuestionsHubPage />} />
                <Route path="/contact" element={<ContactPage />} />

                {/* DPDP & Legal Pages */}
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms-and-conditions" element={<TermsPage />} />
                <Route path="/cookie-policy" element={<CookiePolicyPage />} />

                {/* Private Noindex SEO Health Dashboard */}
                <Route path="/seo-dashboard" element={<SeoHealthDashboardPage />} />

                {/* Meta Ads News, Updates & Policy Intelligence */}
                <Route path="/meta-ads-updates" element={<MetaAdsUpdatesPage />} />
                <Route path="/meta-ads-updates/:slug" element={<MetaAdsUpdateDetailPage />} />
                <Route path="/meta-ads-glossary-india" element={<MetaAdsGlossaryPage />} />
                <Route path="/solutions-directory" element={<SolutionsDirectoryPage />} />
                <Route path="/new-launch-projects" element={<NewLaunchProjectsPage />} />

                {/* Search-Intent SEO / AEO / GEO Landing Pages & 404 */}
                <Route path="/:seoSlug" element={<SeoRouteResolver />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <Suspense fallback={null}>
            <GrowthSpotlightDrawer />
            <FloatingSearchButton />
            <EnquiryPopupModal />
          </Suspense>
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
