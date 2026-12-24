import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import MediaFrame from '../components/MediaFrame';
import RevealSection from '../components/RevealSection';
import TypewriterText from '../components/TypewriterText';
import GrowthIntelligenceStrip from '../components/insights/GrowthIntelligenceStrip';
import { IMAGES, INDIAN_CITIES, TIER_2_CITIES, SITE_URL } from '../data/siteData';

const SECTOR_PLAYBOOKS = [
  {
    title: 'Real Estate',
    accent: '#1838E8',
    image: IMAGES.realEstate,
    imageAlt: 'Luxury Indian residential real estate development',
    buyerMindset:
      'High-consideration family or investor decision involving location commute, builder track record, possession timelines, and budget clarity.',
    howWeHelp:
      'Micro-market Meta Ads, RERA-clear project landing pages, budget qualification forms, and structured CRM site-visit pipelines.',
    path: '/services/real-estate-marketing',
  },
  {
    title: 'Events & Entertainment',
    accent: '#A5E65A',
    image: IMAGES.weddingVenue,
    imageAlt: 'Evening outdoor event venue illuminated with architectural lights',
    buyerMindset:
      'Time-bound registrations for ticketed consumer shows and high-value B2B exhibitor or sponsor bookings.',
    howWeHelp:
      'Phased early-bird to final-week ad bursts, fast mobile schedule pages, and automated WhatsApp attendance reminders.',
    path: '/services/event-marketing',
  },
  {
    title: 'Weddings',
    accent: '#FF6548',
    image: IMAGES.weddingVenue,
    imageAlt: 'Upscale Indian wedding courtyard venue with floral mandap',
    buyerMindset:
      'Seasonal calendar windows where couples seek aesthetic appeal while parents evaluate capacity, hospitality, catering, and budget fit.',
    howWeHelp:
      'Reels & carousel venue showcases, guest-count & date qualification forms, and instant WhatsApp brochure delivery.',
    path: '/services/wedding-lead-generation',
  },
  {
    title: 'Private Theatres',
    accent: '#8657E8',
    image: IMAGES.privateTheatre,
    imageAlt: 'Luxury boutique private theatre room for celebrations',
    buyerMindset:
      'Occasion-driven local bookings for birthdays, proposals, anniversaries, and friend-group screenings.',
    howWeHelp:
      'Hyper-local radius targeting by celebration occasion, fast mobile package pages, and weekday occupancy offers.',
    path: '/services/private-theatre-marketing',
  },
  {
    title: 'B2B',
    accent: '#1838E8',
    image: IMAGES.b2bFacility,
    imageAlt: 'Modern Indian B2B corporate and manufacturing workspace',
    buyerMindset:
      'Longer multi-stakeholder purchase cycles centered on technical reliability, compliance, capacity, and timely quotations.',
    howWeHelp:
      'Decision-maker targeting, spec-driven corporate websites, and structured CRM deal-stage follow-up systems.',
    path: '/services/b2b-marketing',
  },
  {
    title: 'B2C',
    accent: '#8657E8',
    image: IMAGES.heroStudio,
    imageAlt: 'Modern brand team structuring local B2C consumer growth campaigns',
    buyerMindset:
      'Local buyers comparing proximity, specialist credibility, and effortless appointment or showroom visit booking.',
    howWeHelp:
      'Pin-code Meta Ads, Click-to-WhatsApp appointment funnels, and front-desk lead tracking.',
    path: '/services/b2c-marketing',
  },
  {
    title: 'D2C & E-commerce',
    accent: '#FF6548',
    image: IMAGES.d2cProduct,
    imageAlt: 'Indian D2C personal care products on white travertine pedestal',
    buyerMindset:
      'Mobile shoppers looking for genuine product proof, ingredient or quality clarity, and seamless checkout.',
    howWeHelp:
      'Creative hook testing, Meta Advantage+ catalog scaling, storefront UX fixes, and repeat-purchase flows.',
    path: '/services/d2c-ecommerce',
  },
  {
    title: 'Retail & Local Businesses',
    accent: '#A5E65A',
    image: IMAGES.d2cProduct,
    imageAlt: 'Retail product presentation and commercial launch photography',
    buyerMindset:
      'Neighbourhood shoppers and new-launch buyers deciding whether a store or product is worth visiting or ordering today.',
    howWeHelp:
      'Hyper-local showroom footfall ads, pre-launch demand capture, and high-converting launch pages.',
    path: '/services/product-launch',
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageSEO
        title="Industries & Indian Markets We Serve — Supreme Metrix"
        description="Industry-specific Meta Ads, lead generation, and CRM strategies for Real Estate, Events, Weddings, Private Theatres, B2B, B2C, D2C, and Retail across major Indian cities."
        path="/industries"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Industries Served by Supreme Metrix',
          url: `${SITE_URL}/industries`,
          description:
            'Tailored customer research, Meta Ads, and CRM sales systems across Indian business sectors and metro markets.',
        }}
      />

      <section className="bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8657E8] sm:text-sm">
              Industries &amp; Markets
            </p>
            <h1 className="type-h1-page mt-3 text-[#202431]">
              <TypewriterText
                text="EVERY BUSINESS HAS A"
                speedMs={24}
                cursorColorClass="bg-[#8657E8]"
              />{' '}
              <span className="highlight-lime inline-block text-[#101D35]">
                DIFFERENT CUSTOMER.
              </span>
            </h1>
            <p className="type-body mt-5 max-w-2xl text-[#596579]">
              A campaign that works for a D2C skincare bottle will fail for a residential tower or a
              private theatre lounge. We tailor creative hooks, landing experiences, and CRM
              follow-ups to the exact customer you serve.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SECTOR_PLAYBOOKS.map((sector) => (
              <Link
                key={sector.title}
                to={sector.path}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#202431]"
              >
                <div className="relative h-56 overflow-hidden">
                  <MediaFrame
                    src={sector.image}
                    alt={sector.imageAlt}
                    aspectClass="h-full w-full"
                    className="border-0"
                  />
                  <div
                    className="absolute inset-x-0 top-0 z-10 h-1.5"
                    style={{ backgroundColor: sector.accent }}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h2 className="type-h3 text-[#202431] group-hover:text-[#1838E8]">
                      {sector.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#596579]">
                      <strong className="text-[#202431]">How your customer thinks: </strong>
                      {sector.buyerMindset}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#596579]">
                      <strong className="text-[#202431]">How Supreme Metrix helps: </strong>
                      {sector.howWeHelp}
                    </p>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#1838E8]">
                    <span>Explore {sector.title}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* GEO / Indian Metro Coverage */}
      <RevealSection className="bg-[#202431] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A] sm:text-sm">
              Pan-India Market Understanding
            </p>
            <h2 className="type-h2 mt-3 text-white">
              Built for how Indian cities search, enquire, and buy.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/75">
              Every city corridor has its own buyer expectations, languages, and neighbourhood
              radius patterns.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
            {INDIAN_CITIES.map((city) => (
              <Link
                key={city.name}
                to={city.path}
                data-reveal
                className="group rounded-xl border border-white/12 bg-white/[0.04] p-5 transition-colors hover:border-[#A5E65A] hover:bg-white/[0.08]"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#A5E65A]" aria-hidden="true" />
                  <h3 className="font-heading text-base font-bold text-white group-hover:text-[#A5E65A]">
                    {city.name}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-white/75 sm:text-sm">
                  {city.focus}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-12 border-t border-white/12 pt-10" data-reveal>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
                  North India, Punjab &amp; Tier-1 Metro Coverage
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-extrabold text-white sm:text-2xl">
                  Digital Marketing &amp; Meta Ads Hubs Across India
                </h3>
              </div>
              <Link
                to="/meta-ads-agency"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#A5E65A] hover:underline"
              >
                <span>Pan-India Meta Ads Agency</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {[
                { city: 'Delhi', path: '/digital-marketing-agency-delhi' },
                { city: 'Noida', path: '/digital-marketing-agency-noida' },
                { city: 'Gurugram', path: '/digital-marketing-agency-gurugram' },
                { city: 'Delhi NCR', path: '/digital-marketing-agency-delhi-ncr' },
                { city: 'Punjab', path: '/digital-marketing-agency-punjab' },
                { city: 'Chandigarh', path: '/digital-marketing-agency-chandigarh' },
                { city: 'Ludhiana', path: '/digital-marketing-agency-ludhiana' },
                { city: 'Jalandhar', path: '/digital-marketing-agency-jalandhar' },
                { city: 'Amritsar', path: '/digital-marketing-agency-amritsar' },
                { city: 'Mumbai', path: '/digital-marketing-agency-mumbai' },
                { city: 'Bengaluru', path: '/digital-marketing-agency-bangalore' },
                { city: 'Hyderabad', path: '/digital-marketing-agency-hyderabad' },
                { city: 'Pune', path: '/digital-marketing-agency-pune' },
                { city: 'Chennai', path: '/digital-marketing-agency-chennai' },
                { city: 'Kolkata', path: '/digital-marketing-agency-kolkata' },
                { city: 'Ahmedabad', path: '/digital-marketing-agency-ahmedabad' },
              ].map((hub) => (
                <Link
                  key={hub.path}
                  to={hub.path}
                  className="flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-bold text-white transition-colors hover:border-[#A5E65A] hover:bg-[#A5E65A] hover:text-[#101D35] sm:text-sm"
                >
                  {hub.city}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10 border-t border-white/12 pt-10" data-reveal>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
                  Tier-2 India Growth Markets
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-extrabold text-white sm:text-2xl">
                  High-Growth Tier-2 Cities We Scale Across India
                </h3>
              </div>
              <Link
                to="/digital-marketing-agency-tier-2-india"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#A5E65A] hover:underline"
              >
                <span>Tier-2 India Growth Hub</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6 lg:grid-cols-9">
              {TIER_2_CITIES.map((hub) => (
                <Link
                  key={hub.path}
                  to={hub.path}
                  className="flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-center text-xs font-bold text-white transition-colors hover:border-[#A5E65A] hover:bg-[#A5E65A] hover:text-[#101D35] sm:text-sm"
                >
                  {hub.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10 border-t border-white/12 pt-10" data-reveal>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A5E65A]">
                  Tier-1 Real Estate Lead Guides
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-extrabold text-white sm:text-2xl">
                  Dedicated City Playbooks for Builders &amp; Channel Partners
                </h3>
              </div>
              <Link
                to="/real-estate-leads"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#A5E65A] hover:underline"
              >
                <span>Pan-India Property Leads</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {[
                { city: 'Delhi NCR', path: '/delhi-ncr-real-estate-leads' },
                { city: 'Mumbai', path: '/mumbai-real-estate-leads' },
                { city: 'Bengaluru', path: '/bangalore-real-estate-leads' },
                { city: 'Hyderabad', path: '/hyderabad-real-estate-leads' },
                { city: 'Pune', path: '/pune-real-estate-leads' },
                { city: 'Chennai', path: '/chennai-real-estate-leads' },
                { city: 'Kolkata', path: '/kolkata-real-estate-leads' },
                { city: 'Ahmedabad', path: '/ahmedabad-real-estate-leads' },
              ].map((hub) => (
                <Link
                  key={hub.path}
                  to={hub.path}
                  className="flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-bold text-white transition-colors hover:border-[#A5E65A] hover:bg-[#A5E65A] hover:text-[#101D35] sm:text-sm"
                >
                  {hub.city}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10 border-t border-white/12 pt-10" data-reveal>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF6548]">
                  Weddings, Entertainment &amp; Matchmaking
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-extrabold text-white sm:text-2xl">
                  Big Fat Wedding Planners, Singers, Decorators &amp; Marriage Bureaus
                </h3>
              </div>
              <Link
                to="/clients"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF6548] hover:underline"
              >
                <span>View Featured Brands</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: 'Wedding Planners', path: '/wedding-planner-marketing' },
                { label: 'Destination Weddings', path: '/destination-wedding-marketing' },
                { label: 'Wedding Singers & Sufi Bands', path: '/wedding-singer-sufi-band-leads' },
                { label: 'Singers & Event Artists', path: '/artist-booking-event-marketing' },
                { label: 'Birthday & Private Parties', path: '/birthday-party-event-marketing' },
                { label: 'Corporate Events & Galas', path: '/corporate-event-party-lead-generation' },
                { label: 'Wedding Decorators', path: '/wedding-decorator-marketing' },
                { label: 'Marriage Bureaus', path: '/marriage-bureau-marketing' },
                { label: 'Multi-Business Owners', path: '/multi-business-growth-marketing-agency' },
              ].map((hub) => (
                <Link
                  key={hub.path}
                  to={hub.path}
                  className="flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-center text-xs font-bold text-white transition-colors hover:border-[#FF6548] hover:bg-[#FF6548] hover:text-white sm:text-sm"
                >
                  {hub.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10 border-t border-white/12 pt-10" data-reveal>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8657E8]">
                  Local High-Intent Verticals
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-extrabold text-white sm:text-2xl">
                  Education Admissions, Fitness Studios &amp; Healthcare Clinics
                </h3>
              </div>
              <Link
                to="/services/lead-generation"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#A5E65A] hover:underline"
              >
                <span>Lead Generation Systems</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { label: 'Schools & Coaching Admissions', path: '/school-admission-lead-generation' },
                { label: 'Gyms, Pilates & Fitness Studios', path: '/gym-fitness-lead-generation' },
                { label: 'Dental, Derma & Healthcare Clinics', path: '/clinic-healthcare-marketing' },
              ].map((hub) => (
                <Link
                  key={hub.path}
                  to={hub.path}
                  className="flex min-h-[48px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-center text-xs font-bold text-white transition-colors hover:border-[#A5E65A] hover:bg-[#A5E65A] hover:text-[#101D35] sm:text-sm"
                >
                  {hub.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      <GrowthIntelligenceStrip
        eyebrow="Industry Playbooks"
        heading="Sector-specific strategy guides for Real Estate, D2C & Local Businesses."
        description="Inspect original Creative Breakdowns and lead-quality frameworks built around how different Indian buyers actually make decisions."
        articleSlugs={[
          'meta-ads-for-real-estate-lead-quality',
          'creative-breakdown-real-estate-site-visit-ad',
          'creative-breakdown-d2c-skincare-problem-solution',
          'creative-breakdown-local-clinic-appointment-ad',
        ]}
        ctaLabel="Explore Creative Breakdowns"
        ctaPath="/insights/ad-creative"
        secondaryLink={{
          label: 'Industry Growth Playbooks',
          path: '/insights/industry-growth-playbooks',
        }}
        surface="white"
      />
    </>
  );
}
