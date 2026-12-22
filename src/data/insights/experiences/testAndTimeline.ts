export interface SelectionQuestion {
  id: string;
  number: string;
  question: string;
  shortLabel: string;
  recommendationIfWeak: string;
  whyItMatters: string;
}

export const AGENCY_SELECTION_QUESTIONS: SelectionQuestion[] = [
  {
    id: 'met-manager',
    number: '01',
    question: 'Have you met the person who will actually manage your campaigns?',
    shortLabel: 'Met the campaign manager',
    recommendationIfWeak:
      'Request a 15–20 minute call with the strategist or media buyer who will handle your account weekly—not only the salesperson closing the retainer.',
    whyItMatters:
      'Salespeople clarify commercial fit effectively, while execution quality depends on the person planning audiences, creatives, and optimizations every week.',
  },
  {
    id: 'understands-audience',
    number: '02',
    question: 'Does the agency understand your target audience and customer behaviour?',
    shortLabel: 'Understands your audience',
    recommendationIfWeak:
      'Ask the team to describe who buys from you, what hesitations delay a purchase, and which city or budget differences affect your market.',
    whyItMatters:
      'Effective campaigns start from buyer psychology and objections, not generic interest lists copied across unrelated businesses.',
  },
  {
    id: 'explained-strategy',
    number: '03',
    question: 'Has the agency explained its campaign and creative strategy?',
    shortLabel: 'Clear campaign & creative plan',
    recommendationIfWeak:
      'Ask for a clear outline of initial campaign structure, creative testing angles, ad formats, and how messaging aligns with your landing page or WhatsApp flow.',
    whyItMatters:
      'If strategy stays vague ("we will run Meta Ads and scale"), you cannot judge what you are paying for during the first 30–60 days.',
  },
  {
    id: 'qualified-leads',
    number: '04',
    question: 'Does the agency discuss qualified leads or only total lead volume?',
    shortLabel: 'Focuses on qualified leads',
    recommendationIfWeak:
      'Align on how qualified leads will be defined (budget, location, intent, reachability) and tracked inside your CRM or sales sheet alongside CPL.',
    whyItMatters:
      'Raw lead count is easy to inflate with weak autofill forms. Real efficiency comes from qualified enquiries and Cost Per Customer (CAC).',
  },
  {
    id: 'sales-process',
    number: '05',
    question: 'Does the agency understand your sales process?',
    shortLabel: 'Understands your sales process',
    recommendationIfWeak:
      'Walk the agency through how enquiries are contacted, follow-up response times, closing cycles, and common reasons prospects say no.',
    whyItMatters:
      'An agency that ignores your follow-up speed, calling workflow, or store-visit journey cannot align ads with how deals actually close.',
  },
  {
    id: 'underperformance-plan',
    number: '06',
    question: 'Does the agency explain what happens when campaigns underperform?',
    shortLabel: 'Plan for underperformance',
    recommendationIfWeak:
      'Ask what specific diagnostic steps they take when CPL spikes or quality drops—creative refresh, offer check, landing page friction, or tracking audit.',
    whyItMatters:
      'Every campaign hits slow weeks or fatigue. Honest partners explain how they diagnose and respond instead of promising effortless results.',
  },
  {
    id: 'clear-deliverables',
    number: '07',
    question: 'Are the deliverables, reporting and responsibilities clearly defined?',
    shortLabel: 'Clear deliverables & reporting',
    recommendationIfWeak:
      'Put exact monthly deliverables, separate ad spend vs fee billing, reporting frequency, account ownership, and your own responsibilities in writing.',
    whyItMatters:
      'Written clarity prevents frustration on both sides and keeps reviews focused on business execution rather than guesswork.',
  },
  {
    id: 'accountable-person',
    number: '08',
    question: 'Do you know who is accountable for campaign execution?',
    shortLabel: 'Clear execution accountability',
    recommendationIfWeak:
      'Confirm one named owner for day-to-day campaign execution, how often you will review performance together, and how feedback reaches them directly.',
    whyItMatters:
      'Shared vague responsibility often slows down fixes. Clear ownership ensures decisions move quickly when numbers shift.',
  },
];

export interface AgencyWeekStage {
  week: string;
  stageTitle: string;
  accent: string;
  summary: string;
  activities: string[];
  whatYouShouldSee: string;
}

export const FIRST_30_DAYS_STAGES: AgencyWeekStage[] = [
  {
    week: 'Week 1',
    stageTitle: 'Business Understanding & Research',
    accent: '#1838E8',
    summary:
      'Before spending a rupee on ads, a structured agency learns how your business makes money, who actually buys from you, and what has already been tried.',
    activities: [
      'Understand the business model.',
      'Understand the product or service.',
      'Identify the target customer.',
      'Study the competition.',
      'Review previous marketing performance.',
      'Understand the sales and conversion process.',
    ],
    whatYouShouldSee:
      'Focused discovery questions, access verification on your own ad account, and a shared summary of customer reality and past learnings.',
  },
  {
    week: 'Week 2',
    stageTitle: 'Strategy & Campaign Preparation',
    accent: '#8657E8',
    summary:
      'Insights become concrete plans: campaign objectives, audience boundaries, ad angles, landing page or form checks, and clean conversion tracking.',
    activities: [
      'Define campaign objectives.',
      'Develop audience strategy.',
      'Plan creative concepts.',
      'Develop advertising messaging.',
      'Review landing pages and enquiry flows.',
      'Establish tracking and measurement requirements.',
    ],
    whatYouShouldSee:
      'Approved creative briefs and ad assets, tested lead forms or landing pages, verified Pixel/Conversion API events, and a clear launch plan.',
  },
  {
    week: 'Week 3',
    stageTitle: 'Campaign Launch & Initial Analysis',
    accent: '#FF6548',
    summary:
      'Approved campaigns go live cleanly inside your ad account. Early focus is verifying tracking, lead routing, delivery health, and first buyer signals.',
    activities: [
      'Launch approved campaigns.',
      'Monitor delivery and performance.',
      'Review incoming leads.',
      'Identify early audience and creative patterns.',
      'Check tracking and lead flow.',
    ],
    whatYouShouldSee:
      'Confirmation that leads land inside your CRM or WhatsApp cleanly, early creative/hook engagement trends, and immediate fixes for any friction.',
  },
  {
    week: 'Week 4',
    stageTitle: 'Optimisation & Performance Review',
    accent: '#101D35',
    summary:
      'With real early data and sales feedback in hand, the team inspects lead quality honestly, retires weak ideas, and plans next month’s testing priorities.',
    activities: [
      'Review campaign performance.',
      'Analyse lead quality.',
      'Identify improvement opportunities.',
      'Review creative performance.',
      'Discuss next steps and testing priorities.',
    ],
    whatYouShouldSee:
      'A plain-language review connecting spend to lead quality, documented lessons from early tests, and clear priorities for Month 2.',
  },
];

export const GROWTH_EXPERIENCES_NAV = [
  {
    slug: 'agency-selection-test',
    label: 'Agency Selection Test',
    path: '/insights/agency-selection-test',
    accent: '#1838E8',
    shortDesc: '8-question assessment to check whether you are choosing the right agency.',
  },
  {
    slug: 'first-30-days-with-an-agency',
    label: 'First 30 Days',
    path: '/insights/first-30-days-with-an-agency',
    accent: '#8657E8',
    shortDesc: 'Week-by-week blueprint of what professional onboarding should look like.',
  },
  {
    slug: 'cost-of-marketing-mistakes',
    label: 'Cost of Marketing Mistakes',
    path: '/insights/cost-of-marketing-mistakes',
    accent: '#FF6548',
    shortDesc: '10 avoidable mistakes explained with illustrative INR math and fixes.',
  },
  {
    slug: 'industry-growth-playbooks',
    label: 'Industry Growth Playbooks',
    path: '/insights/industry-growth-playbooks',
    accent: '#101D35',
    shortDesc: 'Dedicated strategies for Real Estate, D2C, Retail & Events.',
  },
  {
    slug: 'supreme-metrix-perspective',
    label: 'Supreme Metrix Perspective',
    path: '/insights/supreme-metrix-perspective',
    accent: '#1838E8',
    shortDesc: '10 direct founder-led viewpoints challenging marketing myths.',
  },
] as const;
