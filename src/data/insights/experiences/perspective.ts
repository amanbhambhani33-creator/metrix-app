export interface PerspectiveEssay {
  number: string;
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  readTimeMinutes: number;
  openingThesis: string;
  paragraphs: string[];
  practicalTakeaway: {
    label: string;
    points: string[];
  };
  relatedServicePath: string;
  relatedServiceLabel: string;
  relatedSlugs: string[];
}

export const PERSPECTIVE_RECURRING_LINE =
  'We believe marketing should begin with understanding the business and its customers — not simply launching advertisements.';

export const PERSPECTIVE_ESSAYS: PerspectiveEssay[] = [
  {
    number: '01',
    slug: 'stop-asking-how-many-leads-ask-how-to-qualify',
    title: 'Stop Asking Agencies How Many Leads They Can Generate. Ask How They Will Qualify Them.',
    seoTitle: 'Ask How Leads Will Be Qualified | Supreme Metrix',
    seoDescription:
      'Founder perspective: why asking agencies for raw lead counts pushes them toward weak forms—and what qualification questions protect your sales team.',
    excerpt:
      'Any agency can manufacture cheap form fills tomorrow. Serious marketing asks who those enquiries actually are and whether they fit your offer.',
    readTimeMinutes: 4,
    openingThesis:
      'When the first question in an agency pitch is "how many leads will you give us for ₹30,000?", you accidentally invite the wrong behaviour.',
    paragraphs: [
      'A high lead count is remarkably easy to generate on Meta Ads. Remove every qualifying question, leave autofill wide open, write a broad tempting headline, and hide the starting price. Form submissions pour in—and by Wednesday afternoon your sales team stops trusting the spreadsheet.',
      'The better question is simple: how will your ads and forms filter for people who actually match our city, budget range, and readiness to buy? Sometimes that means intentionally generating 80 well-screened enquiries instead of 300 random taps.',
      'Fewer, clearer conversations respect your sales team’s time, train the ad platform on better buyer signals, and give founders numbers they can actually plan revenue around.',
    ],
    practicalTakeaway: {
      label: 'Ask This Instead in Your Next Agency Call',
      points: [
        'Which details should be stated openly inside the ad so poor-fit clicks step aside?',
        'What 2–3 qualifying questions will sit inside the form or WhatsApp prompt?',
        'How will we feed real sales-qualified status back to the ad account each week?',
      ],
    },
    relatedServicePath: '/services/lead-generation',
    relatedServiceLabel: 'Explore Qualified Lead Funnels',
    relatedSlugs: [
      'why-more-leads-do-not-mean-more-business',
      'your-agency-cannot-fix-your-sales-team',
    ],
  },
  {
    number: '02',
    slug: 'your-agency-cannot-fix-your-sales-team',
    title: 'Your Marketing Agency Cannot Fix Your Sales Team.',
    seoTitle: 'Why Agencies Cant Fix Sales Teams | Supreme Metrix',
    seoDescription:
      'Direct founder view on the honest boundary between marketing and sales—why fast follow-up, tone, and offer clarity decide whether leads close.',
    excerpt:
      'Good marketing creates qualified conversations. Turning those conversations into revenue still requires responsive, thoughtful follow-up on your side.',
    readTimeMinutes: 4,
    openingThesis:
      'Blaming ads for every unclosed deal is just as unhelpful as blaming sales for every bad lead. Both sides own a distinct half of the bridge.',
    paragraphs: [
      'Suppose an agency targets the right city, builds clear transparent creatives, screens buyer budget cleanly, and delivers enquiries straight into your CRM. That campaign did its job honestly.',
      'Now watch what happens if calls go out 36 hours later, the opening sentence sounds robotic, nobody sends a helpful WhatsApp summary, or prospects are marked "dead" after one missed ring. No tweak inside Meta Ads Manager can rescue that gap.',
      'Equally, a sharp sales team cannot close out-of-city, out-of-budget enquiries sent by lazy marketing. The healthiest partnerships sit around one shared table inspecting both halves honestly—lead quality on one side, response speed and closing notes on the other.',
    ],
    practicalTakeaway: {
      label: 'Healthy Marketing + Sales Alignment',
      points: [
        'Marketing owns targeting clarity, honest creative filtering, tracking, and fast lead delivery.',
        'Sales owns timely contact, polite discovery, structured follow-up, and honest tagging.',
        'Weekly feedback connects both teams so blaming turns into fixing.',
      ],
    },
    relatedServicePath: '/services/crm-sales-automation',
    relatedServiceLabel: 'Connect Ads to Your CRM',
    relatedSlugs: [
      'stop-asking-how-many-leads-ask-how-to-qualify',
      'why-advertising-should-begin-with-business-understanding',
    ],
  },
  {
    number: '03',
    slug: 'if-agency-doesnt-understand-customer',
    title: "If Your Agency Doesn't Understand Your Customer, It Doesn't Understand Your Business.",
    seoTitle: 'Know the Customer Before Running Ads | Supreme Metrix',
    seoDescription:
      'Founder essay explaining why knowing buyer motivations, hesitations, and family dynamics matters far more than copying Meta Ads campaign templates.',
    excerpt:
      'Templates copy buttons and ad-set structures. They never understand why a real Indian buyer pauses, hesitates, or finally says yes.',
    readTimeMinutes: 4,
    openingThesis:
      'Anyone can watch a 20-minute video on setting up an Advantage+ campaign. Understanding what stops a customer from trusting you takes actual curiosity.',
    paragraphs: [
      'Think about how different real buying conversations are. A couple choosing a wedding venue negotiates aesthetics with parents checking parking and catering. A factory owner sourcing equipment asks about reliability and turnaround. A family evaluating a 3 BHK checks school routes and builder delivery.',
      'When an agency rushes straight to launching ads without listening to real sales calls, objections, or customer questions, the creatives end up filled with hollow adjectives—"best," "premium," "trusted," "exclusive." Buyers scroll right past them.',
      'Customer understanding is not a marketing buzzword. It is the foundation that dictates every hook, landing page section, and qualifying question that follows.',
    ],
    practicalTakeaway: {
      label: 'Signals an Agency Truly Listens',
      points: [
        'They ask who usually joins the buying decision—not just age and city.',
        'They ask what the top three reasons are when prospects hesitate or walk away.',
        'They read your actual WhatsApp chats or sales call objections before drafting copy.',
      ],
    },
    relatedServicePath: '/about',
    relatedServiceLabel: 'How Supreme Metrix Thinks',
    relatedSlugs: [
      'campaign-designed-around-customer-not-agency',
      'why-advertising-should-begin-with-business-understanding',
    ],
  },
  {
    number: '04',
    slug: 'not-every-business-needs-bigger-ad-budget',
    title: "Why We Don't Believe Every Business Needs a Bigger Advertising Budget.",
    seoTitle: 'You May Not Need a Bigger Ad Budget | Supreme Metrix',
    seoDescription:
      'Why pouring more money into leaky landing pages, weak follow-up, or untested offers wastes capital—and what to fix first before scaling spend.',
    excerpt:
      'More spend amplifies whatever already exists. If the funnel leaks at ₹40,000, spending ₹1,50,000 simply buys larger leaks faster.',
    readTimeMinutes: 4,
    openingThesis:
      'The easiest recommendation in digital marketing is always "increase the budget." It is also frequently the laziest one.',
    paragraphs: [
      'Before putting another rupee into paid media, ask a calmer question: are we converting the traffic and enquiries we are already paying for?',
      'If a website takes six seconds to load on mobile, if Pixel tracking is broken, if WhatsApp replies sit unanswered for hours, or if ads fail to explain why the offer fits—more budget will not fix a single one of those problems.',
      'Tightening the basics first respects cash flow. Once conversion clarity, creative consistency, and follow-up discipline hold steady, growing spend becomes a calculated decision rather than a gamble.',
    ],
    practicalTakeaway: {
      label: 'Check These Three Basics Before Increasing Spend',
      points: [
        'Tracking is accurate and verified against actual CRM or order records.',
        'Enquiries receive prompt, helpful follow-up without backlog.',
        'Unit economics support scaling even if cold CAC edges higher.',
      ],
    },
    relatedServicePath: '/insights/cost-of-marketing-mistakes',
    relatedServiceLabel: 'Read Cost of Marketing Mistakes',
    relatedSlugs: [
      'why-more-leads-do-not-mean-more-business',
      'marketing-not-judged-only-by-monthly-fee',
    ],
  },
  {
    number: '05',
    slug: 'campaign-designed-around-customer-not-agency',
    title: "A Campaign Should Be Designed Around the Customer, Not the Agency's Convenience.",
    seoTitle: 'Customer-First Campaign Design | Supreme Metrix',
    seoDescription:
      'Why cookie-cutter agency packages fail real businesses—and how campaign format, funnel, and follow-up should adapt to actual buyer behaviour.',
    excerpt:
      'Forcing every client into the exact same Instant Form or Reel package saves the agency time, not the business money.',
    readTimeMinutes: 4,
    openingThesis:
      'Just because an agency runs one favourite campaign format well does not mean every buyer on earth wants to convert that way.',
    paragraphs: [
      'Some businesses benefit from quick Click-to-WhatsApp discovery. Others need a calm mobile landing page laying out specifications, floor plans, or honest pricing before asking for a phone number. Some audiences respond strongly to talking-head videos; others read crisp comparison graphics faster.',
      'When an agency standardizes everything rigidly for internal efficiency—same template, same form, same reporting slide regardless of industry—strategy quietly disappears.',
      'Real craft means matching the creative, capture flow, and follow-up rhythm to how that specific customer prefers to learn and decide.',
    ],
    practicalTakeaway: {
      label: 'Signs a Campaign Fits Your Buyer',
      points: [
        'Capture flow matches decision weight (quick chat vs detailed landing page).',
        'Formats fit the platform and viewer habit rather than agency habit.',
        'Reporting tracks the milestone your business actually values.',
      ],
    },
    relatedServicePath: '/insights/industry-growth-playbooks',
    relatedServiceLabel: 'Explore Industry Playbooks',
    relatedSlugs: [
      'if-agency-doesnt-understand-customer',
      'before-hiring-meet-person-designing-campaigns',
    ],
  },
  {
    number: '06',
    slug: 'marketing-not-judged-only-by-monthly-fee',
    title: 'Marketing Is Not an Expense You Should Judge Only by Its Monthly Fee.',
    seoTitle: 'Judge Marketing Beyond Monthly Fee | Supreme Metrix',
    seoDescription:
      'Founder view on evaluating agency retainer fees alongside media spend, decision quality, deliverables, and long-term business economics.',
    excerpt:
      'Neither the cheapest fee nor the highest fee tells you what you are getting. Value lives inside total spend, execution depth, and real decisions.',
    readTimeMinutes: 4,
    openingThesis:
      'Comparing two agency retainers without inspecting the work inside them is like comparing two quotations for a house without reading the floor plan.',
    paragraphs: [
      'The retainer fee is the visible line on the invoice, so it naturally receives the most scrutiny. Yet for almost every growing business, the much larger stake sits right beside it: your ad spend, your sales team’s time, and your seasonal market window.',
      'At the same time, paying a large fee blindly is no guarantee of smart work either. Expensive retainers must still prove concrete deliverables, honest tracking, creative thinking, and direct accountability.',
      'Judge the complete picture calmly: fee plus media spend, work included, ownership kept by you, and clarity on who executes every week.',
    ],
    practicalTakeaway: {
      label: 'Compare Proposals on Total Value',
      points: [
        'Combine management fee + planned ad spend into one total investment view.',
        'Inspect exact monthly deliverables and testing cadence side by side.',
        'Confirm you retain 100% ownership of accounts, data, and creative assets.',
      ],
    },
    relatedServicePath: '/insights/agency-pricing',
    relatedServiceLabel: 'Explore Agency Pricing Guides',
    relatedSlugs: [
      'before-hiring-meet-person-designing-campaigns',
      'not-every-business-needs-bigger-ad-budget',
    ],
  },
  {
    number: '07',
    slug: 'why-more-leads-do-not-mean-more-business',
    title: 'Why More Leads Do Not Always Mean More Business.',
    seoTitle: 'Why More Leads ≠ More Business | Supreme Metrix',
    seoDescription:
      'Why doubling enquiry volume with weak intent often lowers closing rate, exhausts sales teams, and raises real Cost Per Customer.',
    excerpt:
      'Volume feels reassuring until you look closely at how many conversations actually turn into visits, quotes, and paying customers.',
    readTimeMinutes: 4,
    openingThesis:
      'Growth is never measured by how full your inbox looks on Monday morning. It is measured by healthy customers acquired cleanly.',
    paragraphs: [
      'When enquiry volume surges without intent filtering, three hidden things happen fast: sales reps rush through calls to clear the queue, serious buyers waiting in the pile get slower attention, and team morale erodes after hearing "I never filled this form" repeatedly.',
      'More noise rarely creates more revenue. Better alignment between ad promise, buyer readiness, and follow-up capacity usually delivers far healthier growth even with smaller raw lead counts.',
    ],
    practicalTakeaway: {
      label: 'Look Past Volume',
      points: [
        'Track qualified percentage alongside total enquiries.',
        'Protect response speed for high-intent prospects instead of chasing raw count.',
        'Judge campaign health on downstream visits, orders, and CAC.',
      ],
    },
    relatedServicePath: '/insights/lead-generation/why-cheap-leads-are-expensive',
    relatedServiceLabel: 'Read Cheap Leads vs CAC',
    relatedSlugs: [
      'stop-asking-how-many-leads-ask-how-to-qualify',
      'your-agency-cannot-fix-your-sales-team',
    ],
  },
  {
    number: '08',
    slug: 'before-hiring-meet-person-designing-campaigns',
    title: 'Before Hiring an Agency, Meet the Person Who Will Actually Design Your Campaigns.',
    seoTitle: 'Meet Your Campaign Strategist First | Supreme Metrix',
    seoDescription:
      'Founder perspective on why speaking with the execution strategist alongside sales helps clarify real thinking before signing any marketing retainer.',
    excerpt:
      'Sales teams help clarify scope and fit honestly. Before signing, still take 15 minutes to speak directly with the person running the work.',
    readTimeMinutes: 4,
    openingThesis:
      'You are not hiring a presentation deck. You are hiring the judgment of the person opening your ad account every week.',
    paragraphs: [
      'Good business development teams play a real role—they organize proposals, align commercial scope, and keep onboarding clear. That is normal and healthy.',
      'What creates disappointment months later is when the business owner signs after hearing sharp strategic promises, only to discover the actual campaign builder never heard the original conversation.',
      'Asking to meet the strategist early is never disrespectful. It simply verifies how they think about your buyer, your creative tests, your tracking, and what they would fix first if performance dips.',
    ],
    practicalTakeaway: {
      label: 'What to Listen For in That Call',
      points: [
        'Thoughtful questions about your margins, buyers, and follow-up—not rehearsed scripts.',
        'Calm honesty about unknowns and realistic testing timelines.',
        'Clear explanation of who executes weekly and how feedback loops run.',
      ],
    },
    relatedServicePath: '/insights/agency-selection-test',
    relatedServiceLabel: 'Take Agency Selection Test',
    relatedSlugs: [
      'marketing-not-judged-only-by-monthly-fee',
      'campaign-designed-around-customer-not-agency',
    ],
  },
  {
    number: '09',
    slug: 'why-customer-retention-belongs-in-growth-strategy',
    title: 'Why Customer Retention Should Be Part of Your Growth Strategy.',
    seoTitle: 'Why Retention Belongs in Growth | Supreme Metrix',
    seoDescription:
      'Direct view on why treating ads as a one-time acquisition faucet wastes earned trust—and how post-sale care strengthens long-term growth.',
    excerpt:
      'Paying to win strangers every month while ignoring people who already trusted you leaves your hardest-earned equity untouched.',
    readTimeMinutes: 4,
    openingThesis:
      'The most expensive sale a business ever makes is the very first one to a stranger who barely knows your name.',
    paragraphs: [
      'Paid ads excel at introducing new buyers to your business. What turns that initial spend into durable growth is everything that happens afterward: honest fulfilment, polite follow-up, clear support, and staying thoughtfully relevant over time.',
      'Even non-subscription businesses—real estate, weddings, clinics, B2B suppliers, showrooms—grow dramatically stronger when happy clients remember them and recommend them to family or colleagues.',
      'Retention is not a guarantee of repeat sales, yet neglecting existing customers almost guarantees higher pressure on cold ad spend forever.',
    ],
    practicalTakeaway: {
      label: 'Simple Starting Habits',
      points: [
        'Keep one organized, consent-respecting list of past customers.',
        'Follow up calmly after fulfilment to catch any issues early.',
        'Share genuinely helpful seasonal reminders rather than noisy spam.',
      ],
    },
    relatedServicePath: '/insights/business-growth/customer-acquisition-is-only-the-beginning',
    relatedServiceLabel: 'Read Customer Economics Guide',
    relatedSlugs: [
      'not-every-business-needs-bigger-ad-budget',
      'why-advertising-should-begin-with-business-understanding',
    ],
  },
  {
    number: '10',
    slug: 'why-advertising-should-begin-with-business-understanding',
    title: 'Why Advertising Strategy Should Begin With Business Understanding.',
    seoTitle: 'Start Ads With Business Clarity | Supreme Metrix',
    seoDescription:
      'Why Supreme Metrix starts every engagement by studying business model, margins, buyers, and sales flow before drafting ad creatives.',
    excerpt:
      'Pressing "publish" inside Ads Manager is the easy part. Knowing what deserves to be advertised, to whom, and at what margin comes first.',
    readTimeMinutes: 4,
    openingThesis:
      'An advertisement is simply the final visible expression of a dozen business decisions made before anyone designed the graphic.',
    paragraphs: [
      'Before choosing Reels versus static cards or picking a daily budget, smart teams ask grounded questions: which product actually carries healthy margin? Who makes the final buying decision? How long does closing take? What trust gaps stop a cautious buyer today?',
      'Skipping that conversation forces advertising to carry weight it cannot carry—promoting thin-margin offers, routing leads into unprepared teams, or celebrating clicks that cannot pay bills.',
      'Taking a week upfront to understand the business properly does not slow growth down. It saves months of guesswork afterward.',
    ],
    practicalTakeaway: {
      label: 'The Order That Protects Your Budget',
      points: [
        '1. Business model, margins, and realistic sales capacity.',
        '2. Buyer behaviour, core objections, and trust gaps.',
        '3. Offer framing, creative hypotheses, tracking, and launch.',
      ],
    },
    relatedServicePath: '/insights/first-30-days-with-an-agency',
    relatedServiceLabel: 'Explore First 30 Days Blueprint',
    relatedSlugs: [
      'if-agency-doesnt-understand-customer',
      'before-hiring-meet-person-designing-campaigns',
    ],
  },
];

export function getPerspectiveEssayBySlug(slug?: string): PerspectiveEssay | undefined {
  if (!slug) return undefined;
  return PERSPECTIVE_ESSAYS.find((e) => e.slug === slug);
}
