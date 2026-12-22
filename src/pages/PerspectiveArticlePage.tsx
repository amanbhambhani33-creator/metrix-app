import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import {
  PERSPECTIVE_ESSAYS,
  PERSPECTIVE_RECURRING_LINE,
  getPerspectiveEssayBySlug,
} from '../data/insights/experiences/perspective';
import { SITE_URL } from '../data/siteData';

export default function PerspectiveArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const essay = getPerspectiveEssayBySlug(slug);

  if (!essay) {
    return <Navigate to="/insights/supreme-metrix-perspective" replace />;
  }

  const canonicalPath = `/insights/supreme-metrix-perspective/${essay.slug}`;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const related = essay.relatedSlugs
    .map((s) => getPerspectiveEssayBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: essay.title,
        description: essay.seoDescription,
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        inLanguage: 'en-IN',
        image: `${SITE_URL}/assets/aistudio/Supreme_Metrix_Neon_Brand_Identity_734e8ff7.png`,
        datePublished: '2026-12-22',
        dateModified: '2026-12-22',
        author: { '@type': 'Organization', name: 'Supreme Metrix', url: SITE_URL },
        publisher: { '@type': 'Organization', name: 'Supreme Metrix', url: SITE_URL },
        articleSection: 'The Supreme Metrix Perspective',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Growth Intelligence', item: `${SITE_URL}/insights` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Supreme Metrix Perspective',
            item: `${SITE_URL}/insights/supreme-metrix-perspective`,
          },
          { '@type': 'ListItem', position: 4, name: essay.title, item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title={essay.seoTitle}
        description={essay.seoDescription}
        path={canonicalPath}
        schema={schema}
      />

      <article className="bg-white">
        <header className="border-b border-[#E5EAF2] pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="mx-auto max-w-[820px] px-5 sm:px-6 lg:px-8">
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
                to="/insights/supreme-metrix-perspective"
                className="font-semibold text-[#1838E8] hover:underline"
              >
                Perspective
              </Link>
            </nav>

            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8]">
              The Supreme Metrix Perspective · #{essay.number}
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">{essay.title}</h1>
            <p className="mt-4 text-xs font-medium text-[#596579]">
              Supreme Metrix Editorial · {essay.readTimeMinutes} min read
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-[820px] px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="font-heading text-xl font-bold leading-snug text-[#101D35] sm:text-2xl">
            {essay.openingThesis}
          </p>

          <div className="mt-7 space-y-5 text-base leading-relaxed text-[#202431]/90 sm:text-[17px]">
            {essay.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8]">
              {essay.practicalTakeaway.label}
            </p>
            <ul className="mt-4 space-y-3">
              {essay.practicalTakeaway.points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#202431]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#1838E8]" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 rounded-2xl bg-[#101D35] p-7 text-white sm:p-9">
            <p className="font-heading text-lg font-extrabold leading-snug text-white sm:text-xl">
              &ldquo;{PERSPECTIVE_RECURRING_LINE}&rdquo;
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#A5E65A] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a]"
              >
                <span>Let&apos;s Understand Your Business Before We Scale Your Marketing</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={essay.relatedServicePath}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10"
              >
                <span>{essay.relatedServiceLabel}</span>
              </Link>
            </div>
          </div>

          <div className="mt-8">
            <Link
              to="/insights/supreme-metrix-perspective"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1838E8] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All {PERSPECTIVE_ESSAYS.length} Perspectives</span>
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-[#E5EAF2] bg-[#F5F8FC] py-14">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
            <h2 className="type-h2 text-[#202431]">More from The Supreme Metrix Perspective</h2>
            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/insights/supreme-metrix-perspective/${rel.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5EAF2] bg-white p-6 hover:border-[#202431]"
                >
                  <div>
                    <span className="text-xs font-bold text-[#1838E8]">
                      Perspective {rel.number}
                    </span>
                    <h3 className="mt-2 font-heading text-lg font-bold text-[#202431] group-hover:text-[#1838E8]">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#596579]">{rel.excerpt}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#101D35] group-hover:text-[#1838E8]">
                    Read Essay <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
