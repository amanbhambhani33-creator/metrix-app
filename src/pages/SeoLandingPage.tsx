import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, MapPin, MessageCircle, Phone } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import MediaFrame from '../components/MediaFrame';
import RevealSection from '../components/RevealSection';
import TypewriterText from '../components/TypewriterText';
import ContactForm from '../components/ContactForm';
import GrowthIntelligenceStrip from '../components/insights/GrowthIntelligenceStrip';
import CityNewLaunchesSection from '../components/CityNewLaunchesSection';
import type { SeoLandingPageContent } from '../data/seoLandingPages';
import { SITE_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';
import { trackConsultationRequest, trackPhoneClick, trackWhatsAppClick } from '../lib/analytics';

const YouTubeVideosSection = lazy(() => import('../components/YouTubeVideosSection'));

interface SeoLandingPageProps {
  page: SeoLandingPageContent;
}

export default function SeoLandingPage({ page }: SeoLandingPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}${page.path}#webpage`,
        name: page.seoTitle,
        description: page.seoDescription,
        url: `${SITE_URL}${page.path}`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'Service',
        name: page.title,
        serviceType: page.title,
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
        areaServed: page.path.startsWith('/digital-marketing-agency-')
          ? [
              {
                '@type': 'City',
                name: page.slug.replace(/^digital-marketing-agency-/, '').replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
                containedInPlace: { '@type': 'Country', name: 'India' },
              },
              { '@type': 'Country', name: 'India' },
            ]
          : [
              { '@type': 'Country', name: 'India' },
              { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
              { '@type': 'AdministrativeArea', name: 'Punjab' },
              { '@type': 'City', name: 'New Delhi' },
              { '@type': 'City', name: 'Gurugram' },
              { '@type': 'City', name: 'Noida' },
              { '@type': 'City', name: 'Chandigarh' },
              { '@type': 'City', name: 'Mumbai' },
              { '@type': 'City', name: 'Bengaluru' },
              { '@type': 'City', name: 'Hyderabad' },
              { '@type': 'City', name: 'Pune' },
              { '@type': 'City', name: 'Chennai' },
              { '@type': 'City', name: 'Kolkata' },
              { '@type': 'City', name: 'Ahmedabad' },
            ],
        description: page.seoDescription,
        url: `${SITE_URL}${page.path}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: page.title, item: `${SITE_URL}${page.path}` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.aeoQuestions.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
      {
        '@type': 'HowTo',
        name: `How Supreme Metrix executes ${page.title}`,
        description: page.aeoSummaryAnswer,
        step: page.executionPillars.map((pillar, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: pillar.heading,
          text: pillar.detail,
        })),
      },
    ],
  };

  return (
    <>
      <PageSEO
        title={page.seoTitle}
        description={page.seoDescription}
        path={page.path}
        schema={schema}
      />

      {/* Hero Section */}
      <section className="bg-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#596579] sm:text-sm"
          >
            <Link to="/" className="hover:text-[#1838E8]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/services" className="hover:text-[#1838E8]">
              Solutions
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold" style={{ color: page.accentColor }}>
              {page.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p
                className="text-xs font-bold uppercase tracking-[0.15em] sm:text-sm"
                style={{ color: page.accentColor }}
              >
                {page.categoryLabel}
              </p>
              <h1 className="type-h1-page mt-3 text-[#202431]">
                <TypewriterText
                  text={page.h1Main}
                  speedMs={24}
                  cursorColorClass="bg-[#1838E8]"
                />{' '}
                <span className="highlight-lime inline-block text-[#101D35]">
                  {page.h1Highlight}
                </span>
              </h1>
              <p className="type-body mt-5 text-[#596579]">{page.heroIntro}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#consultation-form"
                  onClick={() => trackConsultationRequest(`seo_${page.slug}`, page.title)}
                  className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-full px-7 py-3 text-xs font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: page.accentColor }}
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Supreme Metrix, I am interested in ${page.title} for my business.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(`seo_${page.slug}`)}
                  className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#202431] bg-white px-5 py-3 text-xs font-bold uppercase tracking-wide text-[#202431] hover:bg-[#F5F8FC]"
                >
                  <MessageCircle className="h-4 w-4 text-[#1838E8]" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href="tel:+919667173693"
                  onClick={() => trackPhoneClick(`seo_${page.slug}`)}
                  className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#E5EAF2] bg-[#F5F8FC] px-5 py-3 text-xs font-bold text-[#101D35] hover:border-[#1838E8]"
                >
                  <Phone className="h-4 w-4 text-[#1838E8]" aria-hidden="true" />
                  <span>{WHATSAPP_NUMBER_DISPLAY}</span>
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 -right-4 h-64 w-64 rounded-full opacity-55 blur-3xl"
                style={{
                  background: `radial-gradient(circle, ${page.accentColor} 0%, #A5E65A 70%, transparent 100%)`,
                }}
              />
              <MediaFrame
                src={page.image}
                alt={page.imageAlt}
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[400px]"
                className="relative z-10 rounded-3xl border-2 border-white shadow-xl shadow-[#101D35]/10"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Answer-First AEO & Customer Reality Strip */}
      <RevealSection className="bg-[#F5F8FC] py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12" data-reveal>
            {/* AEO Quick Answer Card */}
            <div className="rounded-3xl bg-[#202431] p-7 text-white sm:p-9 lg:col-span-7">
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
                Direct Answer
              </div>
              <h2 className="type-h3 mt-3 text-white">{page.aeoSummaryHeading}</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-white/90 sm:text-base">
                {page.aeoSummaryAnswer}
              </p>
              <div className="mt-6 border-t border-white/15 pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#A5E65A]">
                  Indian Market Context
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {page.indianMarketNuance}
                </p>
              </div>
            </div>

            {/* Reality & Perspective Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#E5EAF2] bg-white p-7 sm:p-9 lg:col-span-5">
              <div>
                <p
                  className="text-xs font-bold uppercase tracking-[0.14em]"
                  style={{ color: page.accentColor }}
                >
                  Strategy Perspective
                </p>
                <h2 className="type-h3 mt-3 text-[#202431]">{page.customerRealityHeading}</h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#596579]">
                  {page.customerRealityCopy}
                </p>
              </div>

              <div className="mt-7 border-t border-[#E5EAF2] pt-5">
                <Link
                  to="/clients"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1838E8] hover:underline"
                >
                  <span>Explore Brands We Partner With</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Execution Pillars */}
      <RevealSection className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl" data-reveal>
            <p
              className="text-xs font-bold uppercase tracking-[0.14em] sm:text-sm"
              style={{ color: page.accentColor }}
            >
              Execution Architecture
            </p>
            <h2 className="type-h2 mt-3 text-[#202431]">
              How Supreme Metrix executes{' '}
              <span className="highlight-lime inline-block text-[#101D35]">{page.title}.</span>
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {page.executionPillars.map((pillar) => (
              <div
                key={pillar.step}
                data-reveal
                className="rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC]/65 p-7"
              >
                <span
                  className="font-mono text-base font-bold tabular-nums"
                  style={{ color: page.accentColor }}
                >
                  {pillar.step}.
                </span>
                <h3 className="type-h3 mt-2 text-[#202431]">{pillar.heading}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#596579]">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {page.localContextSections && page.localContextSections.length > 0 && (
        <RevealSection className="border-t border-[#E5EAF2] bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl" data-reveal>
              <p
                className="text-xs font-bold uppercase tracking-[0.14em] sm:text-sm"
                style={{ color: page.accentColor }}
              >
                Practical Context &amp; Execution Notes
              </p>
              <h2 className="type-h2 mt-3 text-[#202431]">
                What shapes performance for{' '}
                <span className="highlight-lime inline-block text-[#101D35]">{page.title}.</span>
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {page.localContextSections.map((section) => (
                <div
                  key={section.heading}
                  data-reveal
                  className="rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC]/65 p-7"
                >
                  <h3 className="font-heading text-lg font-bold leading-snug text-[#202431]">
                    {section.heading}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#596579]">{section.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      )}

      {/* AEO Questions & Internal Cross-Links */}
      <RevealSection className="bg-[#F5F8FC] py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5" data-reveal>
              <p
                className="text-xs font-bold uppercase tracking-[0.14em]"
                style={{ color: page.accentColor }}
              >
                Common Questions
              </p>
              <h2 className="type-h2 mt-3 text-[#202431]">
                Clear answers about {page.title}.
              </h2>
              <p className="mt-3 text-[15px] text-[#596579]">
                Transparent expectations—never inflated promises or artificial guarantees.
              </p>

              <div className="mt-8 border-t border-[#E5EAF2] pt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#202431]">
                  Explore Related Pages
                </p>
                <div className="mt-3 flex flex-col gap-2.5">
                  {page.relatedLinks.map((rel) => (
                    <Link
                      key={rel.path}
                      to={rel.path}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#1838E8] hover:underline"
                    >
                      <span>{rel.label}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7" data-reveal>
              {page.aeoQuestions.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="rounded-xl border border-[#E5EAF2] bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left font-heading text-base font-bold text-[#202431]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#596579] transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#1838E8]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E5EAF2] px-6 py-4 text-[15px] leading-relaxed text-[#596579]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Structured 3-Link Internal Architecture: Parent Service, Guide & Proof */}
      {(() => {
        const isRealEstate = page.formDefaultService === 'Real Estate Marketing';
        const isEvents =
          page.formDefaultService === 'Event & Wedding Marketing' ||
          page.formDefaultService === 'Wedding Singer & Event Artist Marketing' ||
          page.formDefaultService === 'Event & Birthday Party Marketing' ||
          page.formDefaultService === 'Corporate Event & Party Lead Generation';
        const isD2C =
          page.formDefaultService === 'D2C & E-commerce Growth' ||
          page.formDefaultService === 'Product Launch Campaigns';

        const parentService = isRealEstate
          ? {
              label: 'Meta Ads management for real estate developers & brokers',
              path: '/services/real-estate-marketing',
              detail: 'Site-visit funnels, buyer screening, and micro-market campaign setup.',
            }
          : isEvents
            ? {
                label: 'Event & wedding marketing services across India',
                path: '/services/wedding-lead-generation',
                detail: 'Qualified date-check enquiries for venues, planners, and artists.',
              }
            : isD2C
              ? {
                  label: 'D2C & e-commerce Meta Ads growth services',
                  path: '/services/d2c-ecommerce',
                  detail: 'Creative hook testing, Advantage+ catalogs, and storefront conversion.',
                }
              : {
                  label: 'Meta Ads & lead generation services across India',
                  path: '/services/meta-ads',
                  detail: 'Full-funnel Facebook & Instagram ads, tracking, and CRM qualification.',
                };

        const guideLink = isRealEstate
          ? {
              label: 'Read the real estate lead-quality & site-visit guide',
              path: '/insights/industry-growth-playbooks/real-estate',
              detail: 'How to filter window shoppers and track verified property visits.',
            }
          : isEvents
            ? {
                label: 'Read the events & hospitality growth playbook',
                path: '/insights/industry-growth-playbooks/events-hospitality',
                detail: 'Seasonal pacing, guest-count screening, and fast WhatsApp handoff.',
              }
            : {
                label: 'Read the Meta Ads lead-quality & agency selection test',
                path: '/insights/agency-selection-test',
                detail: '8 practical checks covering Pixel/CAPI tracking, pricing, and lead ownership.',
              };

        const proofLink = {
          label: 'Review selected work & client industries showcase',
          path: isRealEstate ? '/clients' : '/work',
          detail: isRealEstate
            ? 'Brand partnerships, real estate market coverage, and active launch tracking.'
            : 'Campaign objectives, execution scope, and sector-by-sector deliverables.',
        };

        const trio = [
          { tag: 'Parent Service', ...parentService },
          { tag: 'Relevant Guide', ...guideLink },
          { tag: 'Proof & Work', ...proofLink },
        ];

        return (
          <section
            aria-label="Related service, guide, and proof links"
            className="border-t border-[#E5EAF2] bg-white pt-10 pb-2 sm:pt-12"
          >
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {trio.map((item) => (
                  <Link
                    key={item.tag}
                    to={item.path}
                    className="group flex flex-col justify-between rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] p-5 transition-colors hover:border-[#1838E8] hover:bg-white"
                  >
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1838E8]">
                        {item.tag}
                      </p>
                      <p className="mt-2 font-heading text-base font-extrabold leading-snug text-[#202431] group-hover:text-[#1838E8]">
                        {item.label}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#596579]">{item.detail}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1838E8]">
                      <span>Open page</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      {/* Conversion Form */}
      <RevealSection id="consultation-form" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start" data-reveal>
            <div className="lg:col-span-5">
              <p
                className="text-xs font-bold uppercase tracking-[0.14em]"
                style={{ color: page.accentColor }}
              >
                Start Your Strategy
              </p>
              <h2 className="type-h2 mt-3 text-[#202431]">
                Build your {page.title} roadmap with Supreme Metrix.
              </h2>
              <p className="type-body mt-4 text-[#596579]">
                Share your business name, city, and current goals. Our team will follow up via call
                or WhatsApp with an actionable, transparent assessment.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ContactForm defaultService={page.formDefaultService} />
            </div>
          </div>
        </div>
      </RevealSection>

      {page.formDefaultService === 'Real Estate Marketing' && (
        <section className="border-t border-[#E5EAF2] bg-[#F5F8FC] py-12 sm:py-14">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8]">
                  Tier-1 Indian Property Corridors
                </p>
                <h2 className="mt-1.5 font-heading text-xl font-extrabold text-[#202431] sm:text-2xl">
                  Real Estate Lead Generation Across Tier-1 Cities
                </h2>
              </div>
              <Link
                to="/real-estate-leads"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1838E8] hover:underline"
              >
                <span>Pan-India Real Estate Leads</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {[
                { city: 'Delhi NCR', path: '/delhi-ncr-real-estate-leads' },
                { city: 'Mumbai', path: '/mumbai-real-estate-leads' },
                { city: 'Bengaluru', path: '/bangalore-real-estate-leads' },
                { city: 'Hyderabad', path: '/hyderabad-real-estate-leads' },
                { city: 'Pune', path: '/pune-real-estate-leads' },
                { city: 'Chennai', path: '/chennai-real-estate-leads' },
                { city: 'Kolkata', path: '/kolkata-real-estate-leads' },
                { city: 'Ahmedabad', path: '/ahmedabad-real-estate-leads' },
              ].map((hub) => {
                const isCurrent = page.path === hub.path;
                return (
                  <Link
                    key={hub.path}
                    to={hub.path}
                    className={`flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-center text-xs font-bold transition-colors sm:text-sm ${
                      isCurrent
                        ? 'border-[#1838E8] bg-[#1838E8] text-white'
                        : 'border-[#E5EAF2] bg-white text-[#202431] hover:border-[#1838E8] hover:text-[#1838E8]'
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{hub.city}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {page.formDefaultService === 'Event & Wedding Marketing' && (
        <section className="border-t border-[#E5EAF2] bg-[#F5F8FC] py-12 sm:py-14">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6548]">
                  Weddings, Entertainment &amp; Matchmaking
                </p>
                <h2 className="mt-1.5 font-heading text-xl font-extrabold text-[#202431] sm:text-2xl">
                  Specialized Lead Systems for Wedding &amp; Event Partners
                </h2>
              </div>
              <Link
                to="/clients"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1838E8] hover:underline"
              >
                <span>View Wedding &amp; Event Clients</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: 'Wedding Planners (Big Fat Weddings)', path: '/wedding-planner-marketing' },
                { label: 'Destination Weddings (India & NRI)', path: '/destination-wedding-marketing' },
                { label: 'Singers, Artists & Event Talent', path: '/artist-booking-event-marketing' },
                { label: 'Wedding Decorators & Mandap Production', path: '/wedding-decorator-marketing' },
                { label: 'Marriage Bureaus & Matchmaking', path: '/marriage-bureau-marketing' },
                { label: 'Event & Entertainment Marketing', path: '/event-marketing' },
              ].map((hub) => {
                const isCurrent = page.path === hub.path;
                return (
                  <Link
                    key={hub.path}
                    to={hub.path}
                    className={`flex min-h-[50px] items-center justify-between gap-2 rounded-xl border px-4 py-3 text-xs font-bold transition-colors sm:text-sm ${
                      isCurrent
                        ? 'border-[#FF6548] bg-[#FF6548] text-white'
                        : 'border-[#E5EAF2] bg-white text-[#202431] hover:border-[#FF6548] hover:text-[#FF6548]'
                    }`}
                  >
                    <span>{hub.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {(page.path.startsWith('/digital-marketing-agency-') ||
        page.formDefaultService === 'Meta Ads & Performance Marketing') && (
        <section className="border-t border-[#E5EAF2] bg-[#F5F8FC] py-12 sm:py-14">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8]">
                  Tier-1 Indian Metro Coverage
                </p>
                <h2 className="mt-1.5 font-heading text-xl font-extrabold text-[#202431] sm:text-2xl">
                  Digital Marketing &amp; Meta Ads Agency Hubs Across India
                </h2>
              </div>
              <Link
                to="/meta-ads-agency"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1838E8] hover:underline"
              >
                <span>Pan-India Meta Ads Agency</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {[
                { city: 'Delhi', path: '/digital-marketing-agency-delhi' },
                { city: 'Noida', path: '/digital-marketing-agency-noida' },
                { city: 'Gurugram', path: '/digital-marketing-agency-gurugram' },
                { city: 'Delhi NCR', path: '/digital-marketing-agency-delhi-ncr' },
                { city: 'Punjab', path: '/digital-marketing-agency-punjab' },
                { city: 'Chandigarh', path: '/digital-marketing-agency-chandigarh' },
                { city: 'Ludhiana', path: '/digital-marketing-agency-ludhiana' },
                { city: 'Jalandhar', path: '/digital-marketing-agency-jalandhar' },
                { city: 'Amritsar', path: '/digital-marketing-agency-amritsar' },
                { city: 'Mumbai', path: '/digital-marketing-agency-mumbai' },
                { city: 'Bengaluru', path: '/digital-marketing-agency-bangalore' },
                { city: 'Hyderabad', path: '/digital-marketing-agency-hyderabad' },
                { city: 'Pune', path: '/digital-marketing-agency-pune' },
                { city: 'Chennai', path: '/digital-marketing-agency-chennai' },
                { city: 'Kolkata', path: '/digital-marketing-agency-kolkata' },
                { city: 'Ahmedabad', path: '/digital-marketing-agency-ahmedabad' },
              ].map((hub) => {
                const isCurrent = page.path === hub.path;
                return (
                  <Link
                    key={hub.path}
                    to={hub.path}
                    className={`flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-center text-xs font-bold transition-colors sm:text-sm ${
                      isCurrent
                        ? 'border-[#1838E8] bg-[#1838E8] text-white'
                        : 'border-[#E5EAF2] bg-white text-[#202431] hover:border-[#1838E8] hover:text-[#1838E8]'
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{hub.city}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
      {(() => {
        const realEstateFeedMap: Record<string, { cityId?: string; cityIds?: string[]; label: string }> = {
          '/real-estate-leads': { cityId: 'all', label: 'India & Dubai' },
          '/real-estate-marketing': { cityId: 'all', label: 'India & Dubai' },
          '/real-estate-meta-ads': { cityId: 'all', label: 'India & Dubai' },
          '/delhi-ncr-real-estate-leads': { cityIds: ['delhi', 'gurugram', 'noida'], label: 'Delhi, Gurugram & Noida' },
          '/mumbai-real-estate-leads': { cityId: 'mumbai', label: 'Mumbai & MMR' },
          '/bangalore-real-estate-leads': { cityId: 'bengaluru', label: 'Bengaluru' },
          '/hyderabad-real-estate-leads': { cityId: 'hyderabad', label: 'Hyderabad' },
          '/pune-real-estate-leads': { cityId: 'pune', label: 'Pune' },
          '/chennai-real-estate-leads': { cityId: 'chennai', label: 'Chennai' },
          '/kolkata-real-estate-leads': { cityId: 'kolkata', label: 'Kolkata' },
          '/ahmedabad-real-estate-leads': { cityId: 'ahmedabad', label: 'Ahmedabad' },
          '/dubai-real-estate-leads': { cityId: 'dubai', label: 'Dubai & UAE' },
          '/digital-marketing-agency-dubai': { cityId: 'dubai', label: 'Dubai & UAE' },
        };
        const cfg = realEstateFeedMap[page.path];
        if (!cfg) return null;
        return (
          <CityNewLaunchesSection
            cityId={cfg.cityId}
            cityIds={cfg.cityIds}
            heading={`Live New Launch Announcements — ${cfg.label}`}
            eyebrow="Auto-Updated Every 6 Hours · Public Press Feed"
            limit={6}
            surface="tint"
            showHubLink
          />
        );
      })()}
      <Suspense fallback={null}>
        <YouTubeVideosSection
          topic={page.title}
          keywords={[
            page.formDefaultService,
            page.path.replace(/[/-]/g, ' '),
            page.seoDescription,
          ]}
          limit={3}
          compact
          surface="tint"
        />
      </Suspense>
      <GrowthIntelligenceStrip
        eyebrow="Growth Intelligence & Playbooks"
        heading={
          page.formDefaultService === 'Real Estate Marketing'
            ? 'Further reading for Indian real estate marketers.'
            : page.formDefaultService === 'Event & Wedding Marketing'
              ? 'How high-value event & wedding enquiries are built.'
              : 'Practical Meta Ads guides before you scale.'
        }
        description="Explore honest breakdowns of lead quality, creative strategy, agency selection, and customer economics before committing campaign budgets."
        articleSlugs={
          page.formDefaultService === 'Real Estate Marketing'
            ? [
                'meta-ads-for-real-estate-lead-quality',
                'creative-breakdown-real-estate-site-visit-ad',
                'why-cheap-leads-are-expensive',
                'cpl-vs-cpql-vs-cac',
              ]
            : page.formDefaultService === 'Event & Wedding Marketing'
              ? [
                  'creative-breakdown-wedding-venue-enquiry-ad',
                  'why-cheap-leads-are-expensive',
                  'before-hiring-marketing-agency-talk-to-strategist',
                  'cpl-vs-cpql-vs-cac',
                ]
              : [
                  'how-meta-ads-actually-work-for-businesses',
                  'why-creative-is-the-new-targeting-on-meta',
                  'cpl-vs-cpql-vs-cac',
                  'before-hiring-marketing-agency-talk-to-strategist',
                ]
        }
        ctaLabel={
          page.formDefaultService === 'Real Estate Marketing'
            ? 'Real Estate Playbook'
            : page.formDefaultService === 'Event & Wedding Marketing'
              ? 'Events & Hospitality Playbook'
              : 'Agency Selection Test'
        }
        ctaPath={
          page.formDefaultService === 'Real Estate Marketing'
            ? '/insights/industry-growth-playbooks/real-estate'
            : page.formDefaultService === 'Event & Wedding Marketing'
              ? '/insights/industry-growth-playbooks/events-hospitality'
              : '/insights/agency-selection-test'
        }
        secondaryLink={{ label: 'Business Growth Calculators', path: '/insights/tools' }}
        surface="white"
      />
    </>
  );
}
