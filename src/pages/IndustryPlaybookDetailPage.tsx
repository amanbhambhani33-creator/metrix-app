import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import {
  INDUSTRY_PLAYBOOKS,
  getIndustryPlaybookBySlug,
} from '../data/insights/experiences/industryPlaybooks';
import { SITE_URL } from '../data/siteData';

export default function IndustryPlaybookDetailPage() {
  const { industrySlug } = useParams<{ industrySlug: string }>();
  const playbook = getIndustryPlaybookBySlug(industrySlug);

  if (!playbook) {
    return <Navigate to="/insights/industry-growth-playbooks" replace />;
  }

  const canonicalPath = `/insights/industry-growth-playbooks/${playbook.slug}`;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: `${playbook.name} Growth Playbook — Supreme Metrix`,
        description: playbook.seoDescription,
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        inLanguage: 'en-IN',
        author: { '@type': 'Organization', name: 'Supreme Metrix', url: SITE_URL },
        publisher: { '@type': 'Organization', name: 'Supreme Metrix', url: SITE_URL },
        articleSection: 'Industry Growth Playbooks',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Growth Intelligence', item: `${SITE_URL}/insights` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Industry Playbooks',
            item: `${SITE_URL}/insights/industry-growth-playbooks`,
          },
          { '@type': 'ListItem', position: 4, name: playbook.name, item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title={playbook.seoTitle}
        description={playbook.seoDescription}
        path={canonicalPath}
        schema={schema}
      />

      <section className="border-b border-[#E5EAF2] bg-white pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#596579] sm:text-sm"
          >
            <Link to="/" className="hover:text-[#1838E8]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/insights" className="hover:text-[#1838E8]">
              Growth Intelligence
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to="/insights/industry-growth-playbooks"
              className="font-semibold hover:underline"
              style={{ color: playbook.accent }}
            >
              Industry Playbooks
            </Link>
          </nav>

          <div className="max-w-3xl">
            <p
              className="text-xs font-bold uppercase tracking-[0.14em] sm:text-sm"
              style={{ color: playbook.accent }}
            >
              Industry Growth Playbook
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">{playbook.name}</h1>
            <p className="mt-2 font-heading text-xl font-bold text-[#101D35] sm:text-2xl">
              {playbook.headline}
            </p>
            <p className="type-body mt-4 text-[#596579]">{playbook.summary}</p>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {INDUSTRY_PLAYBOOKS.map((p) => (
              <Link
                key={p.slug}
                to={`/insights/industry-growth-playbooks/${p.slug}`}
                className={`inline-flex min-h-[38px] items-center rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                  p.slug === playbook.slug
                    ? 'border-[#101D35] bg-[#101D35] text-white'
                    : 'border-[#E5EAF2] bg-[#F5F8FC] text-[#202431] hover:border-[#202431]'
                }`}
              >
                {p.shortName}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#F5F8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] space-y-10 px-5 sm:px-6 lg:px-8">
          {/* Challenges + Customer Behaviour */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-7 sm:p-8">
              <p
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: playbook.accent }}
              >
                Industry Challenges
              </p>
              <h2 className="type-h3 mt-2 text-[#202431]">What makes this sector distinct</h2>
              <ul className="mt-4 space-y-3">
                {playbook.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm leading-relaxed text-[#202431]">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: playbook.accent }}
                    />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#101D35] p-7 text-white sm:p-8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#A5E65A]">
                Customer Behaviour
              </p>
              <h2 className="type-h3 mt-2 text-white">How buyers actually evaluate options</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-white/85">
                {playbook.customerBehaviour}
              </p>
            </div>
          </div>

          {/* Buying Journey */}
          <section className="rounded-2xl border border-[#E5EAF2] bg-white p-7 sm:p-9">
            <p
              className="text-xs font-bold uppercase tracking-[0.14em]"
              style={{ color: playbook.accent }}
            >
              Buying Journey
            </p>
            <h2 className="type-h2 mt-2 text-[#202431]">From first scroll to decision</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-5">
              {playbook.buyingJourney.map((step) => (
                <div
                  key={step.stage}
                  className="rounded-xl border border-[#E5EAF2] bg-[#F5F8FC] p-4"
                >
                  <p className="font-heading text-xs font-extrabold text-[#101D35]">
                    {step.stage}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#596579]">{step.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Audience / Creative / Conversion Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <ListCard
              label="Audience Strategy"
              accent={playbook.accent}
              items={playbook.audienceStrategy}
            />
            <ListCard
              label="Creative Strategy"
              accent={playbook.accent}
              items={playbook.creativeStrategy}
            />
            <ListCard
              label="Lead / Sales Conversion Process"
              accent={playbook.accent}
              items={playbook.conversionProcess}
            />
          </div>

          {/* Metrics + Common Mistakes */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-7 sm:p-8 lg:col-span-7">
              <p
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: playbook.accent }}
              >
                Relevant Performance Metrics
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {playbook.metrics.map((m) => (
                  <div
                    key={m.name}
                    className="rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/70 p-4"
                  >
                    <p className="font-heading text-sm font-bold text-[#101D35]">{m.name}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#596579]">{m.why}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5EAF2] bg-white p-7 sm:p-8 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FF6548]">
                Common Marketing Mistakes
              </p>
              <ul className="mt-4 space-y-3">
                {playbook.commonMistakes.map((mistake) => (
                  <li key={mistake} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#202431]">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6548]" />
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Deep Industry Topics */}
          <section className="pt-4">
            <p
              className="text-xs font-bold uppercase tracking-[0.14em]"
              style={{ color: playbook.accent }}
            >
              Core Strategic Guides
            </p>
            <h2 className="type-h2 mt-2 text-[#202431]">
              {playbook.topics.length} essential topics for {playbook.name}
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
              {playbook.topics.map((topic, idx) => (
                <article
                  key={topic.title}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5EAF2] bg-white p-7"
                >
                  <div>
                    <span
                      className="font-heading text-xs font-extrabold tabular-nums"
                      style={{ color: playbook.accent }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="type-h3 mt-2 text-[#202431]">{topic.title}</h3>
                    <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#596579]">
                      {topic.body.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 rounded-xl bg-[#F5F8FC] p-4 text-xs font-medium text-[#101D35]">
                    <strong className="uppercase tracking-wider" style={{ color: playbook.accent }}>
                      Practical Focus:{' '}
                    </strong>
                    {topic.actionTip}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Service Link & CTA */}
          <div className="rounded-3xl bg-[#101D35] p-8 text-white sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
              Next Practical Step
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-white">
              Build an Industry-Specific Growth Strategy With Supreme Metrix.
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#A5E65A] px-7 py-3 text-xs font-extrabold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a]"
              >
                <span>Build Your Strategy</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={playbook.servicePath}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-bold text-white hover:bg-white/20"
              >
                <span>{playbook.serviceLabel}</span>
              </Link>
              {playbook.secondaryServicePath && playbook.secondaryServiceLabel && (
                <Link
                  to={playbook.secondaryServicePath}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-bold text-white hover:bg-white/10"
                >
                  <span>{playbook.secondaryServiceLabel}</span>
                </Link>
              )}
            </div>
          </div>

          <Link
            to="/insights/industry-growth-playbooks"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1838E8] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Industry Playbooks</span>
          </Link>
        </div>
      </div>
    </>
  );
}

function ListCard({
  label,
  accent,
  items,
}: {
  label: string;
  accent: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-[#E5EAF2] bg-white p-7">
      <p className="text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>
        {label}
      </p>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#202431]">
            <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
