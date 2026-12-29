import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, MessageCircle, Search, X } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import TypewriterText from '../components/TypewriterText';
import { SITE_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';

import { ALL_FAQS, FAQ_CATEGORIES, type FaqCategory } from '../data/faqsData';

export default function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All Topics');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(ALL_FAQS[0].id);

  const filteredFaqs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return ALL_FAQS.filter((item) => {
      const categoryMatch =
        selectedCategory === 'All Topics' || item.category === selectedCategory;
      const searchMatch =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return categoryMatch && searchMatch;
    });
  }, [selectedCategory, searchQuery]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: 'Frequently Asked Questions — Supreme Metrix',
        url: `${SITE_URL}/faqs`,
        description:
          'Answers to common questions about Meta Ads, performance marketing, real estate lead generation, D2C e-commerce growth, pricing, and tracking at Supreme Metrix.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'FAQs', item: `${SITE_URL}/faqs` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: ALL_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="FAQs — Meta Ads, Lead Generation & Pricing | Supreme Metrix"
        description="Straight answers about Meta Ads, Facebook & Instagram campaigns, real estate buyer leads, D2C e-commerce, pricing structure, and reporting at Supreme Metrix."
        path="/faqs"
        schema={faqSchema}
      />

      <section className="border-b border-[#E5EAF2] bg-white pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-xs font-medium text-[#596579] sm:text-sm"
          >
            <Link to="/" className="hover:text-[#1838E8]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#1838E8]">FAQs</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#FF6548] sm:text-sm">
              Knowledge Base &amp; Honest Answers
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              <TypewriterText
                text="FREQUENTLY ASKED"
                speedMs={24}
                cursorColorClass="bg-[#1838E8]"
              />{' '}
              <span className="highlight-lime inline-block text-[#101D35]">QUESTIONS.</span>
            </h1>
            <p className="type-body mt-4 text-[#596579]">
              Everything Indian business owners ask before starting Meta Ads, real estate
              campaigns, e-commerce scaling, social media management, or CRM systems with Supreme
              Metrix.
            </p>
          </div>

          {/* Search Input */}
          <div className="mt-8 max-w-xl">
            <label htmlFor="faq-search" className="sr-only">
              Search questions
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-4 h-4 w-4 text-[#596579]"
                aria-hidden="true"
              />
              <input
                id="faq-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics (e.g. Meta Ads, real estate, budget, D2C, tracking)..."
                className="min-h-[48px] w-full rounded-full border border-[#E5EAF2] bg-[#F5F8FC] pl-11 pr-10 text-sm text-[#101D35] placeholder:text-[#596579]/75 focus:border-[#1838E8] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#596579] hover:text-[#101D35]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filters */}
          <div className="mt-6 flex flex-wrap gap-2">
            {FAQ_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'border-[#1838E8] bg-[#1838E8] text-white'
                      : 'border-[#E5EAF2] bg-[#F5F8FC] text-[#202431] hover:border-[#202431] hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold">
            <span className="text-[#596579]">Looking for deeper search-intent answers?</span>
            <Link
              to="/questions"
              className="inline-flex items-center gap-1 text-[#1838E8] hover:underline"
            >
              <span>Explore the 10-Category Marketing Questions Hub</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
            <Link
              to="/meta-ads-updates"
              className="text-[#202431] hover:text-[#1838E8] hover:underline"
            >
              Meta Ads Updates &amp; Policy News
            </Link>
          </div>
        </div>
      </section>

      {/* Accordion List */}
      <section className="bg-[#F5F8FC] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex items-center justify-between text-xs font-semibold text-[#596579]">
            <span>
              Showing {filteredFaqs.length} of {ALL_FAQS.length} answers
            </span>
            {(selectedCategory !== 'All Topics' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All Topics');
                  setSearchQuery('');
                }}
                className="font-bold text-[#1838E8] hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="rounded-3xl border border-[#E5EAF2] bg-white p-10 text-center">
              <p className="font-heading text-xl font-bold text-[#202431]">
                No matching question found
              </p>
              <p className="mt-2 text-sm text-[#596579]">
                Try clearing your search term or reach out directly on WhatsApp for a quick answer.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-7 sm:py-5"
                    >
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#1838E8]">
                          {faq.category}
                        </p>
                        <h2 className="mt-1 font-heading text-base font-bold text-[#202431] sm:text-lg">
                          {faq.question}
                        </h2>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#596579] transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#1838E8]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#E5EAF2] bg-[#F5F8FC]/40 px-5 py-5 sm:px-7">
                        <p className="text-[15px] leading-relaxed text-[#202431]">{faq.answer}</p>
                        <div className="mt-4">
                          <Link
                            to={faq.relatedPath}
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1838E8] hover:underline"
                          >
                            <span>{faq.relatedLabel}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Direct Support Strip */}
          <div className="mt-12 rounded-3xl bg-[#202431] p-7 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#A5E65A]">
                  Still Have a Question?
                </p>
                <h2 className="mt-1.5 font-heading text-xl font-extrabold text-white sm:text-2xl">
                  Ask our team directly before committing a budget.
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl('Hello Supreme Metrix, I have a question from your FAQ page.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#A5E65A] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-white/20"
                >
                  <span>Contact Form</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
