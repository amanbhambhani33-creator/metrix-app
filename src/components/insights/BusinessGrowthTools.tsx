import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, Check, Layers, Target, TrendingUp } from 'lucide-react';

type ToolTabId =
  | 'meta-performance'
  | 'agency-fee-value'
  | 'lead-budget-planner'
  | 'customer-economics';

interface BusinessGrowthToolsProps {
  initialTab?: ToolTabId;
  compact?: boolean;
}

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

function formatInr(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return '—';
  return inr.format(Math.round(value));
}

function formatPct(value: number | null, digits = 1): string {
  if (value === null || !Number.isFinite(value)) return '—';
  return `${value.toFixed(digits)}%`;
}

function parseNonNeg(raw: string): number {
  const cleaned = Number.parseFloat(raw);
  if (!Number.isFinite(cleaned) || cleaned < 0) return 0;
  return cleaned;
}

const SERVICE_DELIVERABLE_OPTIONS = [
  { id: 'strategy', label: 'Audience & Offer Strategy' },
  { id: 'creative', label: 'Ad Creative Design / Reels Briefs' },
  { id: 'tracking', label: 'Pixel & Conversion API Setup' },
  { id: 'testing', label: 'Structured Weekly Ad Testing' },
  { id: 'qualification', label: 'Lead Form / Landing Page Alignment' },
  { id: 'crm', label: 'WhatsApp / CRM Quality Feedback' },
  { id: 'reporting', label: 'Weekly Business-Level Reporting' },
] as const;

const TOOL_TABS: {
  id: ToolTabId;
  label: string;
  shortLabel: string;
  icon: typeof Calculator;
  accent: string;
}[] = [
  {
    id: 'meta-performance',
    label: 'Meta Ads Performance',
    shortLabel: 'Performance',
    icon: Calculator,
    accent: '#1838E8',
  },
  {
    id: 'agency-fee-value',
    label: 'Agency Fee Value',
    shortLabel: 'Agency Fee',
    icon: Layers,
    accent: '#101D35',
  },
  {
    id: 'lead-budget-planner',
    label: 'Lead Budget Planner',
    shortLabel: 'Budget Plan',
    icon: Target,
    accent: '#FF6548',
  },
  {
    id: 'customer-economics',
    label: 'Customer Economics',
    shortLabel: 'LTV & CAC',
    icon: TrendingUp,
    accent: '#8657E8',
  },
];

export default function BusinessGrowthTools({
  initialTab = 'meta-performance',
  compact = false,
}: BusinessGrowthToolsProps) {
  const [activeTab, setActiveTab] = useState<ToolTabId>(initialTab);

  // Tool 1: Meta Ads Performance Calculator
  const [adSpend, setAdSpend] = useState('50000');
  const [totalLeads, setTotalLeads] = useState('120');
  const [qualifiedLeads, setQualifiedLeads] = useState('42');
  const [customersAcquired, setCustomersAcquired] = useState('6');

  const perfMetrics = useMemo(() => {
    const spend = parseNonNeg(adSpend);
    const leads = parseNonNeg(totalLeads);
    const qual = Math.min(parseNonNeg(qualifiedLeads), leads > 0 ? leads : parseNonNeg(qualifiedLeads));
    const cust = parseNonNeg(customersAcquired);
    return {
      cpl: spend > 0 && leads > 0 ? spend / leads : null,
      cpql: spend > 0 && qual > 0 ? spend / qual : null,
      cac: spend > 0 && cust > 0 ? spend / cust : null,
      qualRate: leads > 0 ? (qual / leads) * 100 : null,
      leadToCustomer: leads > 0 ? (cust / leads) * 100 : null,
      qualifiedToCustomer: qual > 0 ? (cust / qual) * 100 : null,
    };
  }, [adSpend, totalLeads, qualifiedLeads, customersAcquired]);

  // Tool 2: Agency Fee Value Calculator
  const [agencyFee, setAgencyFee] = useState('20000');
  const [agencyAdBudget, setAgencyAdBudget] = useState('80000');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'strategy',
    'creative',
    'tracking',
    'testing',
    'reporting',
  ]);
  const [expectedDeliverables, setExpectedDeliverables] = useState('8');

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const feeMetrics = useMemo(() => {
    const fee = parseNonNeg(agencyFee);
    const budget = parseNonNeg(agencyAdBudget);
    const total = fee + budget;
    const deliverables = parseNonNeg(expectedDeliverables);
    const feeToSpendPct = budget > 0 ? (fee / budget) * 100 : null;
    const feeShareTotalPct = total > 0 ? (fee / total) * 100 : null;
    const costPerDeliverable = deliverables > 0 ? fee / deliverables : null;
    return {
      fee,
      budget,
      total,
      feeToSpendPct,
      feeShareTotalPct,
      costPerDeliverable,
      includedCount: selectedServices.length,
      deliverables,
    };
  }, [agencyFee, agencyAdBudget, expectedDeliverables, selectedServices]);

  // Tool 3: Lead Generation Budget Planner
  const [desiredLeads, setDesiredLeads] = useState('150');
  const [assumedCpl, setAssumedCpl] = useState('350');
  const [expectedQualPct, setExpectedQualPct] = useState('35');

  const plannerMetrics = useMemo(() => {
    const leads = parseNonNeg(desiredLeads);
    const cpl = parseNonNeg(assumedCpl);
    const qualPct = Math.min(100, parseNonNeg(expectedQualPct));
    const estBudget = leads * cpl;
    const estQualified = leads * (qualPct / 100);
    const estCpql = estQualified > 0 ? estBudget / estQualified : null;
    return { estBudget, estQualified, estCpql, qualPct };
  }, [desiredLeads, assumedCpl, expectedQualPct]);

  // Tool 4: Customer Economics Calculator
  const [econCac, setEconCac] = useState('1000');
  const [econAov, setEconAov] = useState('2500');
  const [econRepeats, setEconRepeats] = useState('4');
  const [econMarginPct, setEconMarginPct] = useState('45');

  const econMetrics = useMemo(() => {
    const cac = parseNonNeg(econCac);
    const aov = parseNonNeg(econAov);
    const repeats = parseNonNeg(econRepeats);
    const margin = Math.min(100, parseNonNeg(econMarginPct));
    const lifetimeRevenue = aov * repeats;
    const lifetimeContribution = lifetimeRevenue * (margin / 100);
    const netEconomics = lifetimeContribution - cac;
    const firstOrderContribution = aov * (margin / 100);
    const ltvCacContribution = cac > 0 ? lifetimeContribution / cac : null;
    const revCacRatio = cac > 0 ? lifetimeRevenue / cac : null;
    return {
      cac,
      lifetimeRevenue,
      lifetimeContribution,
      netEconomics,
      firstOrderContribution,
      ltvCacContribution,
      revCacRatio,
    };
  }, [econCac, econAov, econRepeats, econMarginPct]);

  const activeMeta = TOOL_TABS.find((t) => t.id === activeTab) || TOOL_TABS[0];

  return (
    <div className="rounded-3xl border border-[#E5EAF2] bg-white shadow-sm overflow-hidden">
      {/* Tab Bar */}
      <div
        role="tablist"
        aria-label="Business Growth Calculators"
        className="grid grid-cols-2 border-b border-[#E5EAF2] bg-[#F5F8FC] lg:grid-cols-4"
      >
        {TOOL_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`flex min-h-[58px] items-center justify-center gap-2 border-b-2 px-3 py-3 text-xs font-bold transition-colors sm:px-5 sm:text-sm ${
                isActive
                  ? 'border-[#1838E8] bg-white text-[#101D35]'
                  : 'border-transparent text-[#596579] hover:bg-white/70 hover:text-[#101D35]'
              }`}
            >
              <Icon
                className="h-4 w-4 shrink-0"
                style={{ color: isActive ? tab.accent : undefined }}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Panel Body */}
      <div className={compact ? 'p-5 sm:p-7' : 'p-6 sm:p-9 lg:p-10'}>
        {activeTab === 'meta-performance' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8]">
                  Tool 01 · Performance Diagnostics
                </p>
                <h3 className="type-h3 mt-1.5 text-[#202431]">
                  Meta Ads Performance Calculator
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#596579]">
                  Enter your campaign spend, enquiries, qualified leads, and closed customers to
                  inspect true funnel efficiency beyond headline CPL.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField
                  id="perf-spend"
                  label="Ad Spend (₹)"
                  value={adSpend}
                  onChange={setAdSpend}
                  hint="Direct media spend"
                />
                <InputField
                  id="perf-leads"
                  label="Total Leads"
                  value={totalLeads}
                  onChange={setTotalLeads}
                  hint="All enquiries received"
                />
                <InputField
                  id="perf-qualified"
                  label="Qualified Leads"
                  value={qualifiedLeads}
                  onChange={setQualifiedLeads}
                  hint="Right city, budget & intent"
                />
                <InputField
                  id="perf-customers"
                  label="Customers Acquired"
                  value={customersAcquired}
                  onChange={setCustomersAcquired}
                  hint="Actual paying customers"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#101D35] p-6 text-white sm:p-7 lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#A5E65A]">
                Calculated Funnel Metrics (Estimate)
              </p>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <ResultTile label="Cost Per Lead (CPL)" value={formatInr(perfMetrics.cpl)} />
                <ResultTile label="Cost Per Qualified Lead" value={formatInr(perfMetrics.cpql)} />
                <ResultTile
                  label="Customer Acquisition Cost"
                  value={formatInr(perfMetrics.cac)}
                  highlight
                />
                <ResultTile
                  label="Lead → Customer Rate"
                  value={formatPct(perfMetrics.leadToCustomer)}
                />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/15 pt-4 text-xs text-white/80">
                <div>
                  <span className="block text-white/60">Lead Qualification %</span>
                  <strong className="mt-0.5 block text-sm text-white">
                    {formatPct(perfMetrics.qualRate)}
                  </strong>
                </div>
                <div>
                  <span className="block text-white/60">Qualified → Customer %</span>
                  <strong className="mt-0.5 block text-sm text-white">
                    {formatPct(perfMetrics.qualifiedToCustomer)}
                  </strong>
                </div>
              </div>
              <p className="mt-4 border-t border-white/15 pt-3 text-[11px] leading-relaxed text-white/65">
                Ad-spend-only figures shown. Add agency fee, creative production, and sales costs
                for fully loaded CAC. Inputs yield estimates for planning only.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'agency-fee-value' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#101D35]">
                  Tool 02 · Scope &amp; Budget Breakdown
                </p>
                <h3 className="type-h3 mt-1.5 text-[#202431]">Agency Fee Value Calculator</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#596579]">
                  Compare total monthly investment, fee-to-spend ratio, and included deliverables
                  objectively—without assuming one fee tier fits every business.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <InputField
                  id="fee-monthly"
                  label="Agency Fee (₹)"
                  value={agencyFee}
                  onChange={setAgencyFee}
                />
                <InputField
                  id="fee-ad-budget"
                  label="Monthly Ad Spend (₹)"
                  value={agencyAdBudget}
                  onChange={setAgencyAdBudget}
                />
                <InputField
                  id="fee-deliverables"
                  label="Expected Deliverables"
                  value={expectedDeliverables}
                  onChange={setExpectedDeliverables}
                  hint="Ads/assets per month"
                />
              </div>

              <div>
                <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#202431]">
                  Services Included in Proposal
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {SERVICE_DELIVERABLE_OPTIONS.map((opt) => {
                    const checked = selectedServices.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleService(opt.id)}
                        aria-pressed={checked}
                        className={`flex min-h-[42px] items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          checked
                            ? 'border-[#1838E8] bg-[#F5F8FC] text-[#101D35]'
                            : 'border-[#E5EAF2] bg-white text-[#596579] hover:border-[#202431]/40'
                        }`}
                      >
                        <span
                          className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            checked
                              ? 'border-[#1838E8] bg-[#1838E8] text-white'
                              : 'border-[#596579]/40 bg-white'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                        </span>
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#101D35] p-6 text-white sm:p-7 lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#A5E65A]">
                Total Investment Breakdown
              </p>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <ResultTile
                  label="Total Monthly Outlay"
                  value={formatInr(feeMetrics.total)}
                  highlight
                />
                <ResultTile
                  label="Fee-to-Spend Ratio"
                  value={formatPct(feeMetrics.feeToSpendPct)}
                />
                <ResultTile
                  label="Fee Share of Total"
                  value={formatPct(feeMetrics.feeShareTotalPct)}
                />
                <ResultTile
                  label="Fee ÷ Deliverables"
                  value={formatInr(feeMetrics.costPerDeliverable)}
                />
              </div>

              <div className="mt-5 rounded-xl border border-white/15 bg-white/[0.06] p-4 text-xs leading-relaxed text-white/85">
                <p className="font-bold text-white">
                  Scope Context ({feeMetrics.includedCount} of {SERVICE_DELIVERABLE_OPTIONS.length}{' '}
                  workstreams checked)
                </p>
                <p className="mt-1.5 text-white/75">
                  At lower monthly ad budgets, management fees naturally form a higher share of
                  total spend because strategy, tracking, and creative setup still require baseline
                  hours. Compare deliverables side by side—neither a lower fee nor a higher fee is
                  automatically better without inspecting execution depth.
                </p>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-white/65">
                Illustrative breakdown only. GST, shoots, software licenses, and landing page
                development are often invoiced separately depending on scope.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'lead-budget-planner' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6548]">
                  Tool 03 · Media Budget Estimate
                </p>
                <h3 className="type-h3 mt-1.5 text-[#202431]">Lead Generation Budget Planner</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#596579]">
                  Model how much monthly media budget your target enquiry volume may require using
                  an assumed CPL and realistic qualification rate.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <InputField
                  id="plan-leads"
                  label="Desired Leads"
                  value={desiredLeads}
                  onChange={setDesiredLeads}
                  hint="Monthly goal"
                />
                <InputField
                  id="plan-cpl"
                  label="Assumed CPL (₹)"
                  value={assumedCpl}
                  onChange={setAssumedCpl}
                  hint="Estimate, not guarantee"
                />
                <InputField
                  id="plan-qual-pct"
                  label="Expected Qualified %"
                  value={expectedQualPct}
                  onChange={setExpectedQualPct}
                  hint="0–100%"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#101D35] p-6 text-white sm:p-7 lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#A5E65A]">
                Planning Estimate (Not a Guarantee)
              </p>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <ResultTile
                  label="Estimated Ad Budget"
                  value={formatInr(plannerMetrics.estBudget)}
                  highlight
                />
                <ResultTile
                  label="Est. Qualified Leads"
                  value={String(Math.round(plannerMetrics.estQualified))}
                />
                <ResultTile
                  label="Implied Est. CPQL"
                  value={formatInr(plannerMetrics.estCpql)}
                />
                <ResultTile
                  label="Qualification Assumption"
                  value={formatPct(plannerMetrics.qualPct, 0)}
                />
              </div>
              <p className="mt-5 border-t border-white/15 pt-3 text-[11px] leading-relaxed text-white/65">
                All figures are scenario estimates based solely on your assumptions. Real CPL and
                lead qualification fluctuate by city competition, creative strength, season, offer
                clarity, and follow-up speed. Agency fees are not included in ad budget above.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'customer-economics' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8657E8]">
                  Tool 04 · Unit Economics
                </p>
                <h3 className="type-h3 mt-1.5 text-[#202431]">Customer Economics Calculator</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#596579]">
                  Check whether acquiring a customer makes sense once contribution margin and
                  assumed repeat purchases are considered—not just top-line revenue.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField
                  id="econ-cac"
                  label="Customer Acquisition Cost (₹)"
                  value={econCac}
                  onChange={setEconCac}
                />
                <InputField
                  id="econ-aov"
                  label="Average Order Value (₹)"
                  value={econAov}
                  onChange={setEconAov}
                />
                <InputField
                  id="econ-repeats"
                  label="Total Purchases (Incl. 1st)"
                  value={econRepeats}
                  onChange={setEconRepeats}
                  hint="Illustrative repeat count"
                />
                <InputField
                  id="econ-margin"
                  label="Contribution Margin (%)"
                  value={econMarginPct}
                  onChange={setEconMarginPct}
                  hint="After COGS, shipping, RTO"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#101D35] p-6 text-white sm:p-7 lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#A5E65A]">
                Illustrative Lifetime Unit Economics
              </p>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <ResultTile
                  label="Est. Lifetime Revenue"
                  value={formatInr(econMetrics.lifetimeRevenue)}
                />
                <ResultTile
                  label="Est. Customer Contribution"
                  value={formatInr(econMetrics.lifetimeContribution)}
                />
                <ResultTile
                  label="Net Economics (After CAC)"
                  value={formatInr(econMetrics.netEconomics)}
                  highlight
                />
                <ResultTile
                  label="Contribution LTV : CAC"
                  value={
                    econMetrics.ltvCacContribution === null
                      ? '—'
                      : `${econMetrics.ltvCacContribution.toFixed(2)}x`
                  }
                />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/15 pt-4 text-xs text-white/80">
                <div>
                  <span className="block text-white/60">Order #1 Contribution</span>
                  <strong className="mt-0.5 block text-sm text-white">
                    {formatInr(econMetrics.firstOrderContribution)}
                  </strong>
                </div>
                <div>
                  <span className="block text-white/60">Revenue : CAC (Not Profit)</span>
                  <strong className="mt-0.5 block text-sm text-white">
                    {econMetrics.revCacRatio === null
                      ? '—'
                      : `${econMetrics.revCacRatio.toFixed(2)}x`}
                  </strong>
                </div>
              </div>
              <p className="mt-4 border-t border-white/15 pt-3 text-[11px] leading-relaxed text-white/65">
                Revenue is not profit, and repeat purchases are never guaranteed. Fixed overheads
                (salaries, rent, agency retainer) must still be covered from net contribution.
              </p>
            </div>
          </div>
        )}

        {/* Subtle footer row */}
        <div className="mt-7 flex flex-col justify-between gap-3 border-t border-[#E5EAF2] pt-5 sm:flex-row sm:items-center">
          <p className="text-xs text-[#596579]">
            All calculator outputs are educational estimates based on your inputs—never guaranteed
            campaign results.
          </p>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            {compact && (
              <Link
                to="/insights/tools"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1838E8] hover:underline"
              >
                <span>Open Full Tools Page</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101D35] hover:text-[#1838E8]"
              style={{ color: activeMeta.accent === '#101D35' ? '#1838E8' : activeMeta.accent }}
            >
              <span>Discuss Your Numbers With Us</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputField({
  id,
  label,
  value,
  onChange,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (next: string) => void;
  hint?: string;
}) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-xs font-bold text-[#202431]">
        {label}
      </label>
      <input
        id={id}
        type="number"
        min="0"
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-[44px] w-full rounded-xl border border-[#E5EAF2] bg-[#F5F8FC] px-3.5 py-2 text-sm font-semibold tabular-nums text-[#101D35] transition-colors focus:border-[#1838E8] focus:bg-white focus:outline-none"
      />
      {hint && <p className="text-[11px] text-[#596579]">{hint}</p>}
    </div>
  );
}

function ResultTile({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        highlight
          ? 'border-[#A5E65A]/60 bg-[#A5E65A]/15'
          : 'border-white/12 bg-white/[0.05]'
      }`}
    >
      <p className="text-[11px] font-semibold uppercase tracking-wide text-white/70">{label}</p>
      <p
        className={`mt-1.5 font-heading text-xl font-extrabold tabular-nums sm:text-2xl ${
          highlight ? 'text-[#A5E65A]' : 'text-white'
        }`}
      >
        {value}
      </p>
    </div>
  );
}
