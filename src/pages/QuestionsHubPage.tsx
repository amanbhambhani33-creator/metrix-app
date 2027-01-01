import { lazy, Suspense, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, MessageCircle, Search, X } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import TypewriterText from '../components/TypewriterText';
import { SITE_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';

import { HUB_QUESTIONS, QUESTION_CATEGORIES, type QuestionCategory } from '../data/questionsData';

const YouTubeVideosSection = lazy(() => import('../components/YouTubeVideosSection'));

export default function QuestionsHubPage() {
  const [selectedCategory, setSelectedCategory] = useState<QuestionCategory>('All Categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(HUB_QUESTIONS[0].id);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HUB_QUESTIONS.filter((item) => {
      const catMatch =
        selectedCategory === 'All Categories' || item.category === selectedCategory;
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.directAnswer.toLowerCase().includes(q) ||
        item.indiaExample.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, searchQuery]);

  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/questions#webpage`,
        name: 'Marketing Questions Answered | Supreme Metrix',
        description:
          'Plain-English answers to real Google searches by Indian businesses about Meta Ads, budgets, GST, CPL, lead quality, real estate, D2C, and CRM tracking.',
        url: `${SITE_URL}/questions`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Marketing Questions', item: `${SITE_URL}/questions` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: HUB_QUESTIONS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `${item.directAnswer} Example: ${item.indiaExample} Important caveat: ${item.limitation}`,
          },
        })),
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="Marketing Questions Answered | Supreme Metrix"
        description="Direct answers to common Indian business questions on Meta Ads, Facebook & Instagram ads, daily budgets, GST, CPL, lead quality, real estate, D2C & CRM."
        path="/questions"
        schema={pageSchema}
      />

      <section className="bg-white pt-12 pb-10 sm:pt-16 sm:pb-12">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#596579]"
          >
            <Link to="/" className="hover:text-[#1838E8]">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#1838E8]">Marketing Questions</span>
          </nav>

          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
              Search Questions Hub · 10 Core Topics
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              <TypewriterText
                text="MARKETING QUESTIONS"
                speedMs={22}
                cursorColorClass="bg-[#1838E8]"
              />{' '}
              <span className="highlight-lime inline-block text-[#101D35]">ANSWERED.</span>
            </h1>
            <p className="type-body mt-4 max-w-2xl text-[#596579]">
              Straightforward, research-backed answers to the exact questions Indian founders ask
              about Meta Ads budgets, cost per lead, fake enquiries, placements, real estate, D2C
              margins, and CRM follow-ups. No jargon, no unrealistic guarantees.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full max-w-md">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#596579]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search budget, CPL, WhatsApp, D2C, real estate..."
                aria-label="Search marketing questions"
                className="min-h-[48px] w-full rounded-full border border-[#E5EAF2] bg-[#F5F8FC] pl-11 pr-10 text-sm text-[#101D35] placeholder:text-[#596579]/75 focus:border-[#1838E8] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#596579] hover:bg-[#E5EAF2] hover:text-[#101D35]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              <Link
                to="/faqs"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E5EAF2] bg-white px-4 text-[#202431] hover:border-[#1838E8] hover:text-[#1838E8]"
              >
                <span>Agency &amp; Onboarding FAQs</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/meta-ads-updates"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E5EAF2] bg-white px-4 text-[#202431] hover:border-[#1838E8] hover:text-[#1838E8]"
              >
                <span>Meta Ads Updates</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter questions by topic"
            className="mt-6 flex flex-wrap gap-2"
          >
            {QUESTION_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'border-[#1838E8] bg-[#1838E8] text-white'
                    : 'border-[#E5EAF2] bg-[#F5F8FC] text-[#202431] hover:border-[#202431]'
                }`}
              >
                {cat.replace(' Questions', '')}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-6 lg:px-8">
          <p className="mb-6 text-xs font-semibold uppercase tracking-wider text-[#596579]">
            Showing {filteredQuestions.length} answer{filteredQuestions.length === 1 ? '' : 's'}
          </p>

          {filteredQuestions.length === 0 ? (
            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-10 text-center">
              <p className="font-heading text-lg font-bold text-[#101D35]">
                No matching questions found.
              </p>
              <p className="mt-2 text-sm text-[#596579]">
                Try clearing your search term or selecting another topic category.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredQuestions.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <article
                    key={item.id}
                    id={item.id}
                    className="overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white transition-colors hover:border-[#C7D6FF]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full items-start justify-between gap-4 p-6 text-left"
                    >
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#1838E8]">
                          {item.category}
                        </p>
                        <h2 className="mt-1.5 font-heading text-lg font-extrabold leading-snug text-[#202431] sm:text-xl">
                          {item.question}
                        </h2>
                      </div>
                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-[#596579] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#1838E8]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#E5EAF2] px-6 pb-6 pt-5 text-[15px] leading-relaxed text-[#202431]">
                        <p className="font-medium text-[#101D35]">{item.directAnswer}</p>

                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div className="rounded-xl bg-[#F5F8FC] p-4">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1838E8]">
                              Indian Business Example
                            </p>
                            <p className="mt-1.5 text-sm text-[#596579]">{item.indiaExample}</p>
                          </div>
                          <div className="rounded-xl bg-[#FFF7F5] p-4">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#C2410C]">
                              Important Limitation
                            </p>
                            <p className="mt-1.5 text-sm text-[#596579]">{item.limitation}</p>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
                          <Link
                            to={item.linkPath}
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1838E8] hover:underline"
                          >
                            <span>Read deeper: {item.linkLabel}</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                          <Link
                            to="/contact"
                            className="text-xs font-semibold text-[#596579] hover:text-[#101D35] hover:underline"
                          >
                            Discuss your account &rarr;
                          </Link>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          <div className="mt-12 rounded-3xl bg-[#101D35] p-8 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <h2 className="font-heading text-2xl font-extrabold text-white">
                  Still have a question about your ad account or leads?
                </h2>
                <p className="mt-2 text-sm text-white/80">
                  Share your industry, target city, and current funnel—we respond directly with
                  honest, practical feedback.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={buildWhatsAppUrl('Hi Supreme Metrix, I have a question about Meta Ads for my business.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#A5E65A] px-6 py-3 text-sm font-bold text-[#101D35] hover:bg-[#95d64a]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{WHATSAPP_NUMBER_DISPLAY}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <span>Book a Call</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        <YouTubeVideosSection
          topic={
            selectedCategory === 'All Categories'
              ? searchQuery || 'Meta Ads Lead Generation'
              : `${selectedCategory} ${searchQuery}`
          }
          limit={3}
          compact
          surface="tint"
        />
      </Suspense>
    </>
  );
}
