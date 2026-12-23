import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, ShieldAlert } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import { SITE_URL } from '../data/siteData';
import type { PublicMetaUpdate } from './MetaAdsUpdatesPage';

export default function MetaAdsUpdateDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [item, setItem] = useState<PublicMetaUpdate | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setLoading(true);
    setNotFound(false);
    fetch(`/api/meta-updates/${encodeURIComponent(slug)}`)
      .then((res) => {
        if (!res.ok) throw new Error('not found');
        return res.json();
      })
      .then((json) => {
        if (!active) return;
        if (json.ok && json.item) {
          setItem(json.item);
        } else {
          setNotFound(true);
        }
      })
      .catch(() => {
        if (active) setNotFound(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-[920px] px-5 py-20 text-center text-sm font-medium text-[#596579]">
        Loading verified update...
      </div>
    );
  }

  if (notFound || !item) {
    return (
      <div className="mx-auto max-w-[920px] px-5 py-20 text-center">
        <PageSEO
          title="Update Not Found | Supreme Metrix"
          description="The requested Meta Ads update could not be found."
          path={`/meta-ads-updates/${slug || ''}`}
        />
        <h1 className="font-heading text-2xl font-extrabold text-[#202431]">Update Not Found</h1>
        <p className="mt-3 text-sm text-[#596579]">
          This update may have been archived or is still awaiting verification.
        </p>
        <Link
          to="/meta-ads-updates"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1838E8] px-6 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#101D35]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Updates</span>
        </Link>
      </div>
    );
  }

  const canonicalPath = `/meta-ads-updates/${item.slug}`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: item.headline,
        description: item.whatChanged.slice(0, 160),
        datePublished: item.publishedAt,
        dateModified: item.verifiedAt || item.publishedAt,
        inLanguage: 'en-IN',
        mainEntityOfPage: `${SITE_URL}${canonicalPath}`,
        author: { '@type': 'Organization', name: 'Supreme Metrix', url: SITE_URL },
        publisher: {
          '@type': 'Organization',
          name: 'Supreme Metrix',
          url: SITE_URL,
          logo: { '@type': 'ImageObject', url: `${SITE_URL}/favicon.svg` },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Meta Ads Updates', item: `${SITE_URL}/meta-ads-updates` },
          { '@type': 'ListItem', position: 3, name: item.headline, item: `${SITE_URL}${canonicalPath}` },
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title={`${item.headline.slice(0, 44).trim()} | Supreme Metrix`}
        description={item.whatChanged.slice(0, 155)}
        path={canonicalPath}
        schema={schema}
      />

      <article className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[920px] px-5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#596579]"
          >
            <Link to="/" className="hover:text-[#1838E8]">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/meta-ads-updates" className="hover:text-[#1838E8]">Meta Ads Updates</Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#1838E8]">{item.category}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="rounded-full border border-[#C7D6FF] bg-[#E8EEFF] px-3 py-1 text-[#1838E8]">
              {item.status}
            </span>
            <span className="rounded-full bg-[#F5F8FC] px-3 py-1 text-[#101D35]">
              {item.adoptionType}
            </span>
            <span className="rounded-full bg-[#F5F8FC] px-3 py-1 text-[#596579]">
              {item.legalStage}
            </span>
          </div>

          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-[#202431] sm:text-4xl">
            {item.headline}
          </h1>

          <div className="mt-5 grid grid-cols-2 gap-4 rounded-2xl border border-[#E5EAF2] bg-[#F8FAFD] p-4 text-xs sm:grid-cols-4">
            <div>
              <p className="font-bold uppercase tracking-wider text-[#596579]">Published</p>
              <p className="mt-1 font-semibold text-[#101D35]">{item.publishedAt}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-wider text-[#596579]">Verified</p>
              <p className="mt-1 font-semibold text-[#101D35]">{item.verifiedAt || 'Pending'}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-wider text-[#596579]">Effective</p>
              <p className="mt-1 font-semibold text-[#101D35]">{item.effectiveDate}</p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-wider text-[#596579]">Jurisdiction</p>
              <p className="mt-1 font-semibold text-[#101D35]">{item.jurisdiction}</p>
            </div>
          </div>

          <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-[#202431]">
            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">What Has Changed?</h2>
              <p className="mt-2.5 text-[#596579]">{item.whatChanged}</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                What Does This Mean for Advertisers?
              </h2>
              <p className="mt-2.5 text-[#596579]">{item.meaningForAdvertisers}</p>
            </section>

            <section className="rounded-2xl border border-[#C7D6FF] bg-[#F4F7FF] p-6">
              <h2 className="font-heading text-lg font-extrabold text-[#1838E8]">
                Practical Impact for Indian Businesses
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#101D35]">{item.indiaContext}</p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                Who Should Care About This Change?
              </h2>
              <p className="mt-2.5 text-[#596579]">{item.whoShouldCare}</p>
            </section>

            {item.recommendedActions.length > 0 && (
              <section>
                <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                  Recommended Actions for Agencies &amp; Businesses
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {item.recommendedActions.map((act, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#101D35]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1838E8]"
                        aria-hidden="true"
                      />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="rounded-2xl border border-[#E5EAF2] bg-[#F8FAFD] p-5 text-xs text-[#596579]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={item.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-[#1838E8] hover:underline"
                >
                  <span>Official Source: {item.sourceName}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span>Discovered: {item.discoveredAt}</span>
              </div>
              <p className="mt-3 flex items-start gap-2 leading-relaxed">
                <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6548]" aria-hidden="true" />
                <span>{item.editorialDisclaimer}</span>
              </p>
            </section>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5EAF2] pt-6">
            <Link
              to="/meta-ads-updates"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#101D35] hover:text-[#1838E8]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Meta Ads Updates</span>
            </Link>
            <Link
              to="/insights"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1838E8] px-6 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#101D35]"
            >
              <span>Explore Growth Intelligence</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
