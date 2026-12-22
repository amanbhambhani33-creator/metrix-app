import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ClipboardCheck, RotateCcw } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import GrowthExperiencesNav from '../components/insights/GrowthExperiencesNav';
import { AGENCY_SELECTION_QUESTIONS } from '../data/insights/experiences/testAndTimeline';
import { SITE_URL } from '../data/siteData';

type AnswerChoice = 'yes' | 'partial' | 'no' | 'unsure';

const ANSWER_OPTIONS: { value: AnswerChoice; label: string; score: number }[] = [
  { value: 'yes', label: 'Yes', score: 2 },
  { value: 'partial', label: 'Partially', score: 1 },
  { value: 'no', label: 'No', score: 0 },
  { value: 'unsure', label: 'Not Sure', score: 0 },
];

export default function AgencySelectionTestPage() {
  const [answers, setAnswers] = useState<Record<string, AnswerChoice>>({});
  const [showResult, setShowResult] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === AGENCY_SELECTION_QUESTIONS.length;

  const evaluation = useMemo(() => {
    const scoreMap = new Map(ANSWER_OPTIONS.map((o) => [o.value, o.score]));
    let totalScore = 0;
    const weakItems = [];

    for (const q of AGENCY_SELECTION_QUESTIONS) {
      const choice = answers[q.id];
      const pts = choice ? (scoreMap.get(choice) ?? 0) : 0;
      totalScore += pts;
      if (!choice || pts < 2) {
        weakItems.push({ ...q, choice: choice ?? 'unsure' });
      }
    }

    const maxScore = AGENCY_SELECTION_QUESTIONS.length * 2;
    let category: {
      title: string;
      accent: string;
      summary: string;
    };

    if (totalScore >= 13) {
      category = {
        title: 'Strong Agency Selection Process.',
        accent: '#A5E65A',
        summary:
          'You have already clarified most of the core questions that separate structured execution from vague sales promises. Focus on keeping those commitments documented in writing.',
      };
    } else if (totalScore >= 8) {
      category = {
        title: 'Some Important Questions Still Need Answers.',
        accent: '#1838E8',
        summary:
          'You have a solid starting base, yet a few important gaps remain around strategy, qualification, or accountability. Clarify these points before signing any agreement.',
      };
    } else {
      category = {
        title: 'Your Agency Selection Needs More Clarity.',
        accent: '#FF6548',
        summary:
          'Several essential areas are still unanswered or unclear. Taking one extra conversation to verify execution ownership and qualification will protect your budget and time.',
      };
    }

    return { totalScore, maxScore, category, weakItems };
  }, [answers]);

  const handleSelect = (questionId: string, value: AnswerChoice) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleReset = () => {
    setAnswers({});
    setShowResult(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: 'Are You Hiring the Right Marketing Agency? — Agency Selection Test',
        url: `${SITE_URL}/insights/agency-selection-test`,
        description:
          'Interactive 8-question educational self-assessment helping business owners check strategy, lead quality, accountability, and deliverables before hiring a marketing agency.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Growth Intelligence', item: `${SITE_URL}/insights` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Agency Selection Test',
            item: `${SITE_URL}/insights/agency-selection-test`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <PageSEO
        title="Agency Selection Test — 8 Questions | Supreme Metrix"
        description="Take our 8-question educational self-assessment to check strategy, lead qualification, deliverables, and accountability before hiring a marketing agency."
        path="/insights/agency-selection-test"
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
            <span className="font-bold text-[#1838E8]">Agency Selection Test</span>
          </nav>

          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8] sm:text-sm">
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              <span>The Agency Selection Test</span>
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              Are You Hiring the Right{' '}
              <span className="highlight-lime inline-block text-[#101D35]">Marketing Agency?</span>
            </h1>
            <p className="type-body mt-4 text-[#596579]">
              Answer eight honest questions about your current or shortlisted agency to uncover
              gaps in strategy, lead qualification, reporting, and accountability before committing
              budget.
            </p>
            <p className="mt-3 text-xs font-medium text-[#596579]">
              Educational decision-support tool only — not a scientific agency rating or guarantee.
            </p>
          </div>

          <div className="mt-8">
            <GrowthExperiencesNav activeSlug="agency-selection-test" />
          </div>
        </div>
      </section>

      <section className="bg-[#F5F8FC] py-12 sm:py-16">
        <div className="mx-auto max-w-[960px] px-5 sm:px-6 lg:px-8">
          {/* Progress Bar */}
          <div className="mb-6 rounded-2xl border border-[#E5EAF2] bg-white p-5">
            <div className="flex items-center justify-between text-xs font-bold text-[#202431]">
              <span>
                Progress: {answeredCount} of {AGENCY_SELECTION_QUESTIONS.length} questions answered
              </span>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-[#1838E8] hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E5EAF2]">
              <div
                className="h-full rounded-full bg-[#1838E8] transition-all duration-300"
                style={{
                  width: `${(answeredCount / AGENCY_SELECTION_QUESTIONS.length) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Questions List */}
          <div className="space-y-4">
            {AGENCY_SELECTION_QUESTIONS.map((item) => {
              const current = answers[item.id];
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#E5EAF2] bg-white p-6 sm:p-7"
                >
                  <div className="flex items-start gap-3">
                    <span className="font-heading text-base font-extrabold tabular-nums text-[#1838E8]">
                      {item.number}.
                    </span>
                    <div className="flex-1">
                      <h2 className="font-heading text-lg font-bold leading-snug text-[#202431]">
                        {item.question}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#596579]">
                        {item.whyItMatters}
                      </p>

                      <div
                        role="radiogroup"
                        aria-label={item.question}
                        className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                      >
                        {ANSWER_OPTIONS.map((opt) => {
                          const selected = current === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => handleSelect(item.id, opt.value)}
                              className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-bold transition-colors sm:text-sm ${
                                selected
                                  ? 'border-[#1838E8] bg-[#1838E8] text-white'
                                  : 'border-[#E5EAF2] bg-[#F5F8FC] text-[#202431] hover:border-[#202431]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Submit Assessment Button */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E5EAF2] bg-white p-6 sm:flex-row sm:items-center">
            <p className="text-sm text-[#596579]">
              {allAnswered
                ? 'All 8 questions answered. View your personalised educational summary.'
                : `Please answer all ${AGENCY_SELECTION_QUESTIONS.length} questions to generate your full summary.`}
            </p>
            <button
              type="button"
              onClick={() => setShowResult(true)}
              disabled={!allAnswered}
              className={`inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full px-7 py-3 text-xs font-extrabold uppercase tracking-wide transition-colors ${
                allAnswered
                  ? 'bg-[#101D35] text-white hover:bg-[#1838E8]'
                  : 'cursor-not-allowed bg-[#E5EAF2] text-[#596579]'
              }`}
            >
              <span>See My Result</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Personalised Educational Result */}
          {showResult && allAnswered && (
            <div className="mt-8 overflow-hidden rounded-3xl border border-[#E5EAF2] bg-white shadow-sm">
              <div className="bg-[#101D35] p-7 text-white sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
                  Your Educational Assessment Result
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                  {evaluation.category.title}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                  {evaluation.category.summary}
                </p>
                <div className="mt-6 flex items-center gap-3 text-xs font-semibold text-white/75">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: evaluation.category.accent }}
                    aria-hidden="true"
                  />
                  <span>
                    Clarity checkpoints met: {evaluation.totalScore} / {evaluation.maxScore}{' '}
                    (decision-support score, not an agency guarantee)
                  </span>
                </div>
              </div>

              <div className="p-7 sm:p-10">
                {evaluation.weakItems.length > 0 ? (
                  <>
                    <h3 className="type-h3 text-[#202431]">
                      Practical recommendations based on your answers
                    </h3>
                    <div className="mt-5 space-y-4">
                      {evaluation.weakItems.map((weak) => (
                        <div
                          key={weak.id}
                          className="rounded-xl border border-[#E5EAF2] bg-[#F5F8FC] p-5"
                        >
                          <p className="text-xs font-bold uppercase tracking-wider text-[#FF6548]">
                            Question {weak.number} · {weak.shortLabel}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#202431]">
                            {weak.recommendationIfWeak}
                          </p>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="flex items-start gap-3 rounded-xl border border-[#E5EAF2] bg-[#F5F8FC] p-5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1838E8]" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-[#202431]">
                      You answered &ldquo;Yes&rdquo; across all eight checkpoints. Next step: make
                      sure account ownership, deliverables, reporting rhythm, and exit terms are
                      documented clearly in your agreement before launching spend.
                    </p>
                  </div>
                )}

                <div className="mt-8 border-t border-[#E5EAF2] pt-7">
                  <p className="font-heading text-lg font-extrabold text-[#101D35]">
                    &ldquo;Before you sign an agency agreement, understand who will actually be
                    responsible for your growth.&rdquo;
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      to="/contact"
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#1838E8] px-7 py-3 text-xs font-extrabold uppercase tracking-wide text-white hover:bg-[#101D35]"
                    >
                      <span>Discuss Your Marketing Strategy With Supreme Metrix</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/insights/first-30-days-with-an-agency"
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#202431] px-6 py-3 text-xs font-bold uppercase tracking-wide text-[#202431] hover:bg-[#F5F8FC]"
                    >
                      <span>See First 30 Days Blueprint</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Persistent Closing Statement & Helpful Links */}
          {!showResult && (
            <div className="mt-8 rounded-2xl bg-[#101D35] p-7 text-white sm:p-9">
              <p className="font-heading text-lg font-extrabold leading-snug text-white sm:text-xl">
                Before you sign an agency agreement, understand who will actually be responsible
                for your growth.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#A5E65A] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a]"
                >
                  <span>Discuss Your Marketing Strategy With Supreme Metrix</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/insights/founder-insights/before-hiring-marketing-agency-talk-to-strategist"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10"
                >
                  <span>Read 5 Strategist Questions</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
