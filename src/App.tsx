import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesIndexPage from './pages/ServicesIndexPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import WorkPage from './pages/WorkPage';
import IndustriesPage from './pages/IndustriesPage';
import ContactPage from './pages/ContactPage';
import RealEstatePortalComparisonPage from './pages/RealEstatePortalComparisonPage';
import ClientsPage from './pages/ClientsPage';
import SeoLandingPage from './pages/SeoLandingPage';
import FaqPage from './pages/FaqPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import CookiePolicyPage from './pages/CookiePolicyPage';
import NotFoundPage from './pages/NotFoundPage';
import { SEO_LANDING_LIST } from './data/seoLandingPages';
import { initTrackingScripts } from './lib/analytics';
import { registerWebMcpTools } from './lib/webmcp';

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

              {/* 13 Search-Intent SEO / AEO / GEO Landing Pages */}
              {SEO_LANDING_LIST.map((seoPage) => (
                <Route
                  key={seoPage.path}
                  path={seoPage.path}
                  element={<SeoLandingPage page={seoPage} />}
                />
              ))}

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

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
