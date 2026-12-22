import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarRange, Check } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import GrowthExperiencesNav from '../components/insights/GrowthExperiencesNav';
import { FIRST_30_DAYS_STAGES } from '../data/insights/experiences/testAndTimeline';
import { SITE_URL } from '../data/siteData';

export default function First30DaysPage() {
  const [selectedWeekIndex, setSelectedWeekIndex] = useState(0);
  const activeStage = FIRST_30_DAYS_STAGES[selectedWeekIndex];

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: 'What Should Happen in Your First 30 Days With a Marketing Agency?',
        url: `${SITE_URL}/insights/first-30-days-with-an-agency`,
        description:
          'A week-by-week blueprint showing business owners what structured research, strategy, launch, tracking, and review should happen in the first 30 days with an agency.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Growth Intelligence', item: `${SITE_URL}/insights` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'First 30 Days With an Agency',
            item: `${SITE_URL}/insights/first-30-days-with-an-agency`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="First 30 Days With a Marketing Agency | Supreme Metrix"
        description="See week by week what should happen in your first 30 days with a marketing agency—from research and tracking setup to campaign launch and review."
        path="/insights/first-30-days-with-an-agency"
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
            <span className="font-bold text-[#8657E8]">First 30 Days</span>
          </nav>

          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8657E8] sm:text-sm">
              <CalendarRange className="h-4 w-4" aria-hidden="true" />
              <span>The First 30 Days With an Agency</span>
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              What Should Happen in Your First{' '}
              <span className="highlight-lime inline-block text-[#101D35]">30 Days</span> With a
              Marketing Agency?
            </h1>
            <p className="type-body mt-4 text-[#596579]">
              A transparent look at the four stages that turn business understanding into structured
              campaigns, verified tracking, and steady learning.
            </p>
          </div>

          <div className="mt-8">
            <GrowthExperiencesNav activeSlug="first-30-days-with-an-agency" />
          </div>
        </div>
      </section>

      {/* Interactive 4-Week Timeline Selector */}
      <section className="bg-[#F5F8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="First 30 Days Timeline"
            className="grid grid-cols-2 gap-3 lg:grid-cols-4"
          >
            {FIRST_30_DAYS_STAGES.map((stage, idx) => {
              const isSelected = idx === selectedWeekIndex;
              return (
                <button
                  key={stage.week}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedWeekIndex(idx)}
                  className={`rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? 'border-[#101D35] bg-[#101D35] text-white shadow-sm'
                      : 'border-[#E5EAF2] bg-white text-[#202431] hover:border-[#202431]'
                  }`}
                >
                  <p
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ color: isSelected ? '#A5E65A' : stage.accent }}
                  >
                    {stage.week}
                  </p>
                  <p className="mt-1.5 font-heading text-base font-bold leading-snug">
                    {stage.stageTitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Highlighted Active Stage Card */}
          <div className="mt-6 rounded-3xl border border-[#E5EAF2] bg-white p-7 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p
                  className="text-xs font-bold uppercase tracking-[0.14em]"
                  style={{ color: activeStage.accent }}
                >
                  {activeStage.week} Focus
                </p>
                <h2 className="type-h2 mt-2 text-[#202431]">{activeStage.stageTitle}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#596579]">
                  {activeStage.summary}
                </p>
                <div className="mt-6 rounded-xl bg-[#F5F8FC] p-5 border border-[#E5EAF2]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#101D35]">
                    What You Should See Delivered
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#596579]">
                    {activeStage.whatYouShouldSee}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-wider text-[#596579]">
                  Key Workstreams in {activeStage.week}
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeStage.activities.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-start gap-3 rounded-xl border border-[#E5EAF2] bg-[#F5F8FC]/60 p-4 text-sm font-medium text-[#202431]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: activeStage.accent }}
                        aria-hidden="true"
                      />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Complete 4-Stage Printable/Scrollable Overview */}
          <div className="mt-14">
            <h2 className="type-h2 text-[#202431]">Full 4-week overview at a glance</h2>
            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
              {FIRST_30_DAYS_STAGES.map((stage) => (
                <div
                  key={stage.week}
                  className="relative overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white p-7"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-1.5"
                    style={{ backgroundColor: stage.accent }}
                  />
                  <p
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ color: stage.accent }}
                  >
                    {stage.week}
                  </p>
                  <h3 className="type-h3 mt-1.5 text-[#202431]">{stage.stageTitle}</h3>
                  <ul className="mt-4 space-y-2">
                    {stage.activities.map((act) => (
                      <li key={act} className="flex items-start gap-2.5 text-sm text-[#596579]">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: stage.accent }}
                        />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Realistic Timeline Disclaimer */}
          <p className="mt-8 rounded-xl border border-[#E5EAF2] bg-white px-5 py-4 text-xs leading-relaxed text-[#596579]">
            <strong className="text-[#202431]">Timeline Note: </strong>
            Exact pacing depends on business complexity, available brand and photo/video assets,
            approval speed, tracking access, and campaign requirements. No agency can honestly
            promise specific lead or revenue results within the first 30 days.
          </p>

          {/* Key Message & CTA */}
          <div className="mt-10 rounded-3xl bg-[#101D35] p-8 text-white sm:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
              How Real Execution Works
            </p>
            <p className="mt-3 max-w-3xl font-heading text-xl font-extrabold leading-snug text-white sm:text-2xl">
              &ldquo;Professional marketing is not just about launching campaigns. It is about
              understanding the business, building a strategy, executing it and continuously
              learning from the data.&rdquo;
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#A5E65A] px-7 py-3 text-xs font-extrabold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a]"
              >
                <span>Let&apos;s Plan Your First 30 Days</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/insights/agency-selection-test"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-wide text-white hover:bg-white/10"
              >
                <span>Take Agency Selection Test</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
