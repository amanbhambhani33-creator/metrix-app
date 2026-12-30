import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ExternalLink,
  Instagram,
  Info,
  MessageCircle,
  RotateCcw,
  X,
} from 'lucide-react';
import PageSEO from '../components/PageSEO';
import TypewriterText from '../components/TypewriterText';
import CityNewLaunchesSection from '../components/CityNewLaunchesSection';
import {
  ACTUAL_CLIENTS,
  PORTFOLIO_INDUSTRIES,
  REAL_ESTATE_DEVELOPERS,
  REAL_ESTATE_PROJECTS,
  REAL_ESTATE_PROJECT_FILTERS,
  type ClientPortfolioItem,
  type PortfolioIndustry,
  type RealEstateFilterOption,
} from '../data/clientsData';
import { SITE_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function ClientsPage() {
  const [activeIndustry, setActiveIndustry] = useState<PortfolioIndustry>('All Industries');
  const [selectedClient, setSelectedClient] = useState<ClientPortfolioItem | null>(null);
  const [activeProjectFilter, setActiveProjectFilter] =
    useState<RealEstateFilterOption>('All Projects');
  const [activeNavId, setActiveNavId] = useState<string>(ACTUAL_CLIENTS[0].id);

  const boardRef = useRef<HTMLDivElement>(null);

  const filteredClients = useMemo(() => {
    if (activeIndustry === 'All Industries') return ACTUAL_CLIENTS;
    return ACTUAL_CLIENTS.filter((client) => client.filterCategories.includes(activeIndustry));
  }, [activeIndustry]);

  const filteredProjects = useMemo(() => {
    if (activeProjectFilter === 'All Projects') return REAL_ESTATE_PROJECTS;
    return REAL_ESTATE_PROJECTS.filter(
      (project) =>
        project.category === activeProjectFilter || project.city === activeProjectFilter
    );
  }, [activeProjectFilter]);

  // Animate client rows when filtered or scrolled
  useEffect(() => {
    if (!boardRef.current) return;
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>('[data-client-row]');
      rows.forEach((row, idx) => {
        gsap.fromTo(
          row,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            delay: Math.min(idx * 0.05, 0.25),
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      });
    }, boardRef);

    return () => ctx.revert();
  }, [activeIndustry]);

  // Close drawer on Escape
  useEffect(() => {
    if (!selectedClient) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setSelectedClient(null);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedClient]);

  function handleSidebarJump(clientId: string) {
    setActiveIndustry('All Industries');
    setActiveNavId(clientId);
    window.setTimeout(() => {
      const el = document.getElementById(`client-${clientId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  }

  const clientsSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Supreme Metrix Clients & Industries Showcase',
        url: `${SITE_URL}/clients`,
        description:
          'Brands and businesses partnered with Supreme Metrix across fashion, D2C, events, weddings, kids entertainment, wellness, and commercial digital growth.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Clients', item: `${SITE_URL}/clients` },
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="Clients & Industries Showcase — Brands. Growth. | Supreme Metrix"
        description="Explore brands Supreme Metrix partners with across Fashion, Weddings, Entertainment, Kids Experiences, Wellness, and D2C—plus our Real Estate market showcase."
        path="/clients"
        schema={clientsSchema}
      />

      {/* Editorial Top Strip Banner */}
      <section className="border-b border-[#E5EAF2] bg-white pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#596579] sm:text-sm">
            <Link to="/" className="hover:text-[#1838E8]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#1838E8]">Clients &amp; Portfolio Board</span>
          </div>

          <div className="grid grid-cols-1 gap-8 border-b border-[#E5EAF2] pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF6548] sm:text-sm">
                Client Portfolio Board
              </p>
              <h1 className="type-h1-page mt-3 text-[#202431]">
                <TypewriterText
                  text="BRANDS."
                  speedMs={26}
                  cursorColorClass="bg-[#1838E8]"
                />{' '}
                <span className="text-[#1838E8]">
                  <TypewriterText
                    text="INDUSTRIES."
                    startDelayMs={220}
                    speedMs={24}
                    cursorColorClass="bg-[#1838E8]"
                  />
                </span>{' '}
                <span className="highlight-lime inline-block text-[#101D35]">
                  <TypewriterText
                    text="GROWTH."
                    startDelayMs={520}
                    speedMs={26}
                    cursorColorClass="bg-[#101D35]"
                  />
                </span>
              </h1>
              <p className="type-body mt-5 max-w-2xl text-[#596579]">
                From ambitious startups to established businesses, we partner with brands across
                industries to create visibility, generate demand and build measurable business
                growth.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
              <a
                href="#industries-we-understand"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#202431] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#202431] transition-colors hover:border-[#1838E8] hover:text-[#1838E8]"
              >
                <Building2 className="h-4 w-4 text-[#1838E8]" aria-hidden="true" />
                <span>Real Estate Market</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#1838E8] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#101D35]"
              >
                <span>Work With Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Part 4: Interactive Industry Navigation Filter Bar */}
          <div className="mt-8">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#596579]">
                Filter Brands by Industry
              </p>
              {activeIndustry !== 'All Industries' && (
                <button
                  type="button"
                  onClick={() => setActiveIndustry('All Industries')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1838E8] hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset filter</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {PORTFOLIO_INDUSTRIES.map((industry) => {
                const isActive = activeIndustry === industry;
                return (
                  <button
                    key={industry}
                    type="button"
                    onClick={() => setActiveIndustry(industry)}
                    className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-150 sm:text-sm ${
                      isActive
                        ? 'border-[#1838E8] bg-[#1838E8] text-white shadow-sm'
                        : 'border-[#E5EAF2] bg-[#F5F8FC] text-[#202431] hover:border-[#202431] hover:bg-white'
                    }`}
                  >
                    {industry}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Editorial Portfolio Canvas: Sticky Desktop Vertical Index Sidebar + Large Asymmetrical Horizontal Rows */}
      <section className="bg-[#F5F8FC] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Desktop Narrow Vertical Navigation / Sidebar */}
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-[94px] rounded-2xl border border-[#E5EAF2] bg-white p-5">
                <div className="border-b border-[#E5EAF2] pb-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#596579]">
                    Brand Index
                  </p>
                  <p className="mt-1 font-heading text-sm font-extrabold text-[#101D35]">
                    Featured Client Examples
                  </p>
                </div>

                <nav aria-label="Client Roster Quick Index" className="mt-3 space-y-1">
                  {ACTUAL_CLIENTS.map((client) => {
                    const isHighlighted = activeNavId === client.id;
                    return (
                      <button
                        key={client.id}
                        type="button"
                        onClick={() => handleSidebarJump(client.id)}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                          isHighlighted
                            ? 'bg-[#F5F8FC] font-bold text-[#1838E8]'
                            : 'font-medium text-[#596579] hover:bg-[#F5F8FC] hover:text-[#101D35]'
                        }`}
                      >
                        <span className="truncate pr-2">{client.name}</span>
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: client.accentColor }}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-5 border-t border-[#E5EAF2] pt-4">
                  <a
                    href="#industries-we-understand"
                    className="flex items-center justify-between text-xs font-bold text-[#101D35] hover:text-[#1838E8]"
                  >
                    <span>Real Estate Market</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>

            {/* Editorial Horizontal Project Rows */}
            <div ref={boardRef} className="space-y-6 lg:col-span-9 lg:space-y-8">
              {filteredClients.length === 0 ? (
                <div className="rounded-3xl border border-[#E5EAF2] bg-white p-10 text-center">
                  <p className="font-heading text-xl font-bold text-[#202431]">
                    Explore our full {activeIndustry} capability playbook
                  </p>
                  <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#596579]">
                    We cover {activeIndustry} through both dedicated industry systems and market
                    benchmarks below. Scroll to the Real Estate &amp; Infrastructure showcase or
                    reset the filter to view all partnered client brands.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveIndustry('All Industries')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1838E8] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Show All Brands</span>
                    </button>
                    <a
                      href="#industries-we-understand"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#202431] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#202431]"
                    >
                      <span>View Real Estate Showcase</span>
                    </a>
                  </div>
                </div>
              ) : (
                filteredClients.map((client, idx) => {
                  const reverseRow = idx % 2 === 1;
                  return (
                    <article
                      key={client.id}
                      id={`client-${client.id}`}
                      data-client-row
                      onMouseEnter={() => setActiveNavId(client.id)}
                      className="group overflow-hidden rounded-3xl border border-[#E5EAF2] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#202431]/40 hover:shadow-xl hover:shadow-[#101D35]/8"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12">
                        {/* Visual Art-Directed Showcase Panel */}
                        <div
                          className={`relative flex min-h-[260px] flex-col justify-between overflow-hidden p-6 sm:p-8 lg:col-span-5 ${
                            reverseRow ? 'lg:order-2' : ''
                          }`}
                          style={{ backgroundColor: client.surfaceTint }}
                        >
                          <picture>
                            {client.image.endsWith('.jpg') && (
                              <source srcSet={client.image.replace(/\.jpg$/, '.webp')} type="image/webp" />
                            )}
                            <img
                              src={client.image}
                              alt={client.imageAlt}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="absolute inset-0 h-full w-full object-cover opacity-22 transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                          </picture>
                          <div
                            aria-hidden="true"
                            className="absolute inset-0"
                            style={{
                              background: `linear-gradient(135deg, ${client.surfaceTint}EE 15%, ${client.surfaceTint}B0 65%, ${client.accentColor}26 100%)`,
                            }}
                          />

                          {/* Top Row: Category Label + Authentic Typographic Crest */}
                          <div className="relative z-10 flex items-center justify-between">
                            <span
                              className="text-[11px] font-bold uppercase tracking-[0.14em]"
                              style={{ color: client.accentColor }}
                            >
                              {client.filterCategories[0]}
                            </span>
                            <span
                              className="flex h-11 min-w-[44px] items-center justify-center rounded-xl border px-3 font-heading text-xs font-extrabold tracking-wider text-white shadow-sm"
                              style={{
                                backgroundColor: client.accentColor,
                                borderColor: client.accentColor,
                              }}
                            >
                              {client.monogram}
                            </span>
                          </div>

                          {/* Center Editorial Wordmark */}
                          <div className="relative z-10 my-6">
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#596579]">
                              {client.marketContext}
                            </p>
                            <p className="mt-1.5 font-heading text-2xl font-extrabold tracking-tight text-[#101D35] sm:text-3xl">
                              {client.name}
                            </p>
                          </div>

                          {/* Quick Hover Reveal External Links */}
                          <div className="relative z-10 flex flex-wrap items-center gap-2.5">
                            {client.websiteUrl && (
                              <a
                                href={client.websiteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#202431]/20 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#101D35] transition-colors hover:border-[#1838E8] hover:text-[#1838E8]"
                              >
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Website</span>
                              </a>
                            )}
                            {client.instagramUrl && (
                              <a
                                href={client.instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#202431]/20 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#101D35] transition-colors hover:border-[#FF6548] hover:text-[#FF6548]"
                              >
                                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Instagram</span>
                              </a>
                            )}
                          </div>
                        </div>

                        {/* Content & Brand Context Column */}
                        <div
                          className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 ${
                            reverseRow ? 'lg:order-1' : ''
                          }`}
                        >
                          <div>
                            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#E5EAF2] pb-4">
                              <div>
                                <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#202431] sm:text-[28px]">
                                  {client.name}
                                </h2>
                                <p
                                  className="mt-1 text-xs font-bold uppercase tracking-[0.12em] sm:text-sm"
                                  style={{ color: client.accentColor }}
                                >
                                  {client.industryLabel}
                                </p>
                              </div>
                            </div>

                            <p className="mt-5 text-[15px] leading-relaxed text-[#202431] sm:text-base">
                              {client.positioningSummary}
                            </p>
                            <p className="mt-3 text-sm leading-relaxed text-[#596579]">
                              {client.brandFocus}
                            </p>
                          </div>

                          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5EAF2] pt-5">
                            <p className="text-xs font-medium text-[#596579]">
                              {client.filterCategories.join(' · ')}
                            </p>

                            <button
                              type="button"
                              onClick={() => setSelectedClient(client)}
                              className="inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
                              style={{ backgroundColor: client.accentColor }}
                            >
                              <span>Explore Brand</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Part 3: Separate Real Estate & Developer Benchmark Section (NO false client affiliation claim) */}
      <section id="industries-we-understand" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="border-b border-[#E5EAF2] pb-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1838E8] sm:text-sm">
              Industries We Understand
            </p>
            <h2 className="type-h2 mt-3 text-[#202431]">
              REAL ESTATE.{' '}
              <span className="highlight-lime inline-block text-[#101D35]">
                BUILT ON VISIBILITY.
              </span>
            </h2>
            <p className="type-body mt-4 max-w-3xl text-[#596579]">
              Delhi NCR is home to some of India&apos;s most recognizable residential and commercial
              real estate landmarks. We understand how buyers search, evaluate credibility, compare
              locations and convert.
            </p>

            {/* Clear Non-Client Transparency Notice */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#1838E8]/20 bg-[#F5F8FC] p-4 text-xs leading-relaxed text-[#596579] sm:p-5 sm:text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1838E8]" aria-hidden="true" />
              <p>
                <strong className="text-[#101D35]">Industry Benchmark Notice: </strong>
                The developers and residential/commercial developments below are displayed solely to
                illustrate Delhi NCR market landscape understanding. Supreme Metrix does not claim
                these developers as clients, partners, or customers.
              </p>
            </div>
          </div>

          {/* 18 Clickable Official Real Estate Developer Websites */}
          <div className="mt-10">
            <h3 className="font-heading text-lg font-extrabold text-[#202431] sm:text-xl">
              Major NCR &amp; Pan-India Developers (Official Websites)
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {REAL_ESTATE_DEVELOPERS.map((dev) => (
                <a
                  key={dev.name}
                  href={dev.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1838E8] hover:bg-white"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 min-w-[36px] items-center justify-center rounded-lg bg-[#202431] px-2 font-mono text-[11px] font-bold text-white transition-colors group-hover:bg-[#1838E8]">
                      {dev.monogram}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#596579] transition-colors group-hover:text-[#1838E8]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-4">
                    <p className="font-heading text-sm font-bold text-[#202431] group-hover:text-[#1838E8]">
                      {dev.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#596579]">{dev.primaryCorridors}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Filterable Project Showcase (Luxury Residential, Premium Residential, Commercial, Retail & Mixed Use, Cities) */}
          <div className="mt-14 border-t border-[#E5EAF2] pt-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6548]">
                  Delhi NCR Buyer Landscape
                </p>
                <h3 className="font-heading mt-1 text-xl font-extrabold text-[#202431] sm:text-2xl">
                  Notable Developments &amp; Micro-Market Buyer Context
                </h3>
              </div>
              {activeProjectFilter !== 'All Projects' && (
                <button
                  type="button"
                  onClick={() => setActiveProjectFilter('All Projects')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1838E8] hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Show all developments</span>
                </button>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {REAL_ESTATE_PROJECT_FILTERS.map((filterName) => {
                const isActive = activeProjectFilter === filterName;
                return (
                  <button
                    key={filterName}
                    type="button"
                    onClick={() => setActiveProjectFilter(filterName)}
                    className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'border-[#202431] bg-[#202431] text-white'
                        : 'border-[#E5EAF2] bg-white text-[#596579] hover:border-[#202431] hover:text-[#202431]'
                    }`}
                  >
                    {filterName}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <div
                  key={project.name}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5EAF2] bg-white p-6 transition-all duration-200 hover:border-[#202431]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span style={{ color: project.accentColor }}>{project.category}</span>
                      <span className="text-[#596579]">{project.city}</span>
                    </div>
                    <h4 className="mt-2 font-heading text-xl font-extrabold text-[#202431]">
                      {project.name}
                    </h4>
                    <p className="mt-1 text-xs font-semibold text-[#596579]">
                      {project.developer} · {project.microMarket}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#596579]">
                      {project.buyerBehaviorNote}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E5EAF2] pt-4">
                    <a
                      href={project.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1838E8] hover:underline"
                    >
                      <span>Official Portal</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <Link
                      to="/real-estate-marketing"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#202431] hover:text-[#FF6548]"
                    >
                      <span>Strategy Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CityNewLaunchesSection
        cityId="all"
        heading="Live New Launch Announcements Across Indian Cities & Dubai"
        eyebrow="Auto-Updated Every 6 Hours · Public Press Feed"
        limit={6}
        surface="tint"
        showHubLink
      />

      {/* Bottom CTA Strip */}
      <section className="bg-[#202431] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A5E65A]">
                Start Your Growth Conversation
              </p>
              <h2 className="type-h2 mt-3 text-white">
                Want a growth engine built specifically around your customer?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                Whether you run a D2C label, wedding brand, entertainment venue, or real estate
                advisory desk, let&apos;s map your next campaign step by step.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/contact"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#A5E65A] px-7 py-3 text-xs font-extrabold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a]"
              >
                <span>Book a Discovery Call</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl('Hello Supreme Metrix, I reviewed your Clients & Portfolio Board and would like to discuss growth for my brand.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-bold uppercase tracking-wide text-white hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4 text-[#A5E65A]" aria-hidden="true" />
                <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Profile Detail Modal / Drawer */}
      {selectedClient && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedClient.name} brand overview`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101D35]/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedClient(null)}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#E5EAF2] bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5EAF2] pb-5">
              <div>
                <p
                  className="text-xs font-bold uppercase tracking-[0.14em]"
                  style={{ color: selectedClient.accentColor }}
                >
                  {selectedClient.industryLabel}
                </p>
                <h3 className="mt-1.5 font-heading text-2xl font-extrabold text-[#202431] sm:text-3xl">
                  {selectedClient.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedClient(null)}
                aria-label="Close brand overview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5EAF2] text-[#202431] hover:border-[#202431]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#596579]">
                  Category Focus
                </p>
                <p className="mt-1 text-sm font-medium text-[#202431]">
                  {selectedClient.marketContext}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#596579]">
                  Brand Positioning
                </p>
                <p className="mt-1 text-[15px] leading-relaxed text-[#202431]">
                  {selectedClient.positioningSummary}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#596579]">
                  Audience &amp; Discovery Context
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#596579]">
                  {selectedClient.brandFocus}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E5EAF2] pt-5">
              {selectedClient.websiteUrl && (
                <a
                  href={selectedClient.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1838E8] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#101D35]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Visit Official Website</span>
                </a>
              )}
              {selectedClient.instagramUrl && (
                <a
                  href={selectedClient.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#202431] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#202431] hover:bg-[#F5F8FC]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#FF6548]" aria-hidden="true" />
                  <span>View Instagram</span>
                </a>
              )}
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold text-[#1838E8] hover:underline"
              >
                <span>Start a similar growth plan</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
