import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Search, X } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import TypewriterText from '../components/TypewriterText';
import { GLOSSARY_CATEGORIES, GLOSSARY_TERMS, type GlossaryCategory } from '../data/glossaryData';
import { SITE_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';

export default function MetaAdsGlossaryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GlossaryCategory>('All Terms');
  const [query, setQuery] = useState('');

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const catMatch = selectedCategory === 'All Terms' || item.category === selectedCategory;
      const textMatch =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.indiaContext.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, query]);

  const letters = useMemo(() => {
    const set = new Set<string>();
    filteredTerms.forEach((t) => set.add(t.term.charAt(0).toUpperCase()));
    return Array.from(set).sort();
  }, [filteredTerms]);

  const canonicalUrl = `${SITE_URL}/meta-ads-glossary-india`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'DefinedTermSet',
        '@id': `${canonicalUrl}#termset`,
        name: 'Supreme Metrix Meta Ads & Lead Generation Glossary (India)',
        description:
          'Plain-English reference glossary defining 52 Meta Ads, Facebook Ads, Instagram Ads, lead generation, tracking, unit economics, and Indian compliance terms.',
        url: canonicalUrl,
        inLanguage: 'en-IN',
        publisher: { '@id': `${SITE_URL}/#organization` },
        hasDefinedTerm: GLOSSARY_TERMS.map((t) => ({
          '@type': 'DefinedTerm',
          '@id': `${canonicalUrl}#${t.id}`,
          name: t.term,
          description: t.definition,
          url: `${canonicalUrl}#${t.id}`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Growth Intelligence', item: `${SITE_URL}/insights` },
          { '@type': 'ListItem', position: 3, name: 'Meta Ads Glossary India', item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="Meta Ads Glossary India (52 Terms Explained) | Supreme Metrix"
        description="Complete plain-English Meta Ads, Facebook & Instagram Ads, lead generation, tracking (Pixel/CAPI), GST, RERA, and unit economics glossary by Supreme Metrix India."
        path="/meta-ads-glossary-india"
        schema={schema}
        publishedTime="2026-12-30"
        modifiedTime="2026-12-30"
      />

      <section className="border-b border-[#E5EAF2] bg-white pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#596579] sm:text-sm"
          >
            <Link to="/" className="hover:text-[#1838E8]">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/insights" className="hover:text-[#1838E8]">Growth Intelligence</Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#1838E8]">Meta Ads Glossary</span>
          </nav>

          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#FF6548] sm:text-sm">
              Supreme Metrix Reference Library · {GLOSSARY_TERMS.length} Terms
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              <TypewriterText
                text="META ADS &amp; LEAD GEN"
                speedMs={20}
                cursorColorClass="bg-[#1838E8]"
              />{' '}
              <span className="highlight-lime inline-block text-[#101D35]">GLOSSARY INDIA.</span>
            </h1>
            <p className="type-body mt-4 max-w-3xl text-[#596579]">
              Straight, jargon-free definitions for every Facebook Ads, Instagram Ads, tracking,
              unit economics, and Indian compliance term business owners run into—curated by{' '}
              <strong className="font-semibold text-[#101D35]">Supreme Metrix</strong> so founders,
              sales teams, and marketers share the exact same vocabulary.
            </p>
          </div>

          {/* Search & Category Filter */}
          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full max-w-lg">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#596579]"
                aria-hidden="true"
              />
              <input
                id="glossary-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search CAPI, CPQL, GST, RERA, Advantage+, ROAS, WhatsApp..."
                aria-label="Search Meta Ads glossary terms"
                className="min-h-[48px] w-full rounded-full border border-[#E5EAF2] bg-[#F5F8FC] pl-11 pr-10 text-sm text-[#101D35] placeholder:text-[#596579]/75 focus:border-[#1838E8] focus:bg-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#596579] hover:text-[#101D35]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <Link
                to="/insights/tools"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E5EAF2] bg-white px-4 text-[#202431] hover:border-[#1838E8] hover:text-[#1838E8]"
              >
                <span>Growth Calculators</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/questions"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E5EAF2] bg-white px-4 text-[#202431] hover:border-[#1838E8] hover:text-[#1838E8]"
              >
                <span>Marketing Questions</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter glossary by topic"
            className="mt-6 flex flex-wrap gap-2"
          >
            {GLOSSARY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[#1838E8] bg-[#1838E8] text-white'
                      : 'border-[#E5EAF2] bg-[#F5F8FC] text-[#202431] hover:border-[#202431]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* A-Z Jump Index */}
          {letters.length > 1 && (
            <div className="mt-6 flex flex-wrap items-center gap-1.5 border-t border-[#E5EAF2] pt-5">
              <span className="mr-2 text-xs font-bold uppercase tracking-wider text-[#596579]">
                Jump:
              </span>
              {letters.map((letter) => (
                <a
                  key={letter}
                  href={`#letter-${letter}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5EAF2] bg-[#F5F8FC] text-xs font-bold text-[#101D35] transition-colors hover:border-[#1838E8] hover:bg-[#1838E8] hover:text-white"
                >
                  {letter}
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#F5F8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <p className="mb-6 text-xs font-semibold uppercase tracking-wider text-[#596579]">
            Showing {filteredTerms.length} definition{filteredTerms.length === 1 ? '' : 's'} ·
            Updated <time dateTime="2026-12-30">2026-12-30</time>
          </p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredTerms.map((item, idx) => {
              const firstLetter = item.term.charAt(0).toUpperCase();
              const prevLetter =
                idx > 0 ? filteredTerms[idx - 1].term.charAt(0).toUpperCase() : null;
              const isNewLetter = firstLetter !== prevLetter;

              return (
                <article
                  key={item.id}
                  id={item.id}
                  className="scroll-mt-24 rounded-2xl border border-[#E5EAF2] bg-white p-6 transition-colors hover:border-[#1838E8]/40"
                >
                  {isNewLetter && (
                    <span id={`letter-${firstLetter}`} className="sr-only">
                      Terms starting with {firstLetter}
                    </span>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1838E8]">
                      {item.category}
                    </span>
                    <a
                      href={`#${item.id}`}
                      className="text-xs font-medium text-[#596579] hover:text-[#1838E8]"
                      aria-label={`Link directly to ${item.term}`}
                    >
                      #
                    </a>
                  </div>
                  <h2 className="mt-2 font-heading text-xl font-extrabold text-[#101D35]">
                    {item.term}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#202431] sm:text-[15px]">
                    {item.definition}
                  </p>
                  <p className="mt-3 rounded-xl bg-[#F5F8FC] px-4 py-3 text-xs leading-relaxed text-[#596579] sm:text-sm">
                    <strong className="text-[#101D35]">India Context: </strong>
                    {item.indiaContext}
                  </p>
                  <Link
                    to={item.relatedPath}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1838E8] hover:underline sm:text-sm"
                  >
                    <span>{item.relatedLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>

          {filteredTerms.length === 0 && (
            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-10 text-center">
              <p className="text-base font-bold text-[#101D35]">
                No glossary terms matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All Terms');
                }}
                className="mt-4 inline-flex min-h-[42px] items-center rounded-full bg-[#1838E8] px-5 text-xs font-bold text-white"
              >
                Reset filters
              </button>
            </div>
          )}

          {/* Bottom brand & conversion strip */}
          <div className="mt-14 rounded-3xl bg-[#101D35] p-8 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
                  Citeable Resource · Supreme Metrix India
                </p>
                <h2 className="type-h3 mt-2 text-white">
                  Need help turning these metrics into qualified business enquiries?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
                  You are free to link to or quote any definition above with credit to Supreme
                  Metrix (suprememetrix.com). Want a practical Meta Ads, tracking, or lead-quality
                  review for your own account? Reach out directly.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/services/meta-ads"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#A5E65A] px-6 text-xs font-extrabold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a]"
                >
                  <span>Meta Ads Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Supreme Metrix, I read your Meta Ads Glossary India and want to discuss lead generation for my business.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-xs font-bold uppercase tracking-wide text-white hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4 text-[#A5E65A]" aria-hidden="true" />
                  <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
