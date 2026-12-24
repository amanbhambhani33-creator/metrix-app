# Supreme Metrix SEO Project — Part 1: Foundation Report (All 16 Deliverables)

**Website:** `https://suprememetrix.com/`  
**Primary Market:** India (Tier-1 metros & Tier-2 growth cities)  
**Primary Specialisation:** Meta Ads (Facebook & Instagram Ads), Lead Generation & Customer Acquisition  
**Total Indexable Routes Verified:** **`201`** (`public/route-meta.json` & `public/sitemap.xml` synced `1:1`) + `1` private `noindex` utility route (`/seo-dashboard`) + `1` alias redirect (`/services/zoho-crm`)  
**Data Integrity Statement:** Zero search volumes, keyword difficulties (KD), Domain Rating (DR), Domain Authority (DA), Authority Score (AS), backlink counts, review ratings, street addresses, author personas, or guaranteed CPL/ROAS claims have been invented. External tool metrics requiring GSC, GA4, Keyword Planner, CrUX, or Ahrefs/Semrush/Moz exports are explicitly marked **`PENDING DATA`**.

---

## Executive Summary of Part 1 Status

- **Safe Part 1 Technical Fixes Already Implemented & Verified:**
  - Fixed broken internal link `/services/social-media-marketing` → `/services/social-media-management` (`src/data/insights/articlesKnowledgeSystem.ts:560`) and regenerated `public/ssr-content.json`. (**0 broken internal links remaining.**)
  - Earlier in this session: unified all 8 remaining inline `Organization` schema files to `https://suprememetrix.com/#organization`, replaced all 4 legacy `1.3 MB` PNG schema refs with `/assets/og-supreme-metrix.jpg` (`47 KB`), fixed 4 `ContactForm` `defaultService` mismatches, fixed `analytics.ts` GA4 fallback + Meta Pixel stub queue, enforced production canonical host protection in `server-seo.mjs`, generated full-body SSR semantic HTML for **`146/201` routes**, repositioned 7 overlapping route titles/descriptions, added process-based lead-assurance clarity on Homepage & Service pages, and prevented Vite dev dep cache mismatches in `server.ts`.
- **Approval-Gated Items Held (NOT Changed Yet):**
  - **7 `MERGE → 301` candidate redirects** (held until 90-day GSC Query × Page data is reviewed).
  - **Duplicate GTM container removal** (`GTM-MZPN7VR8` vs `GTM-K45D6K4V` — both currently run cleanly with canonical `gtm.js` bootstrap until you confirm which single container to keep).
  - **City page consolidation / expansion** (zero URLs deleted; zero fake offices added).

---

## Deliverable 1 — Complete Website Inventory (`201` Indexable Routes + Utility Routes)

### Category Summary

| Page Classification | Count | Key Role / Notes |
| :--- | :---: | :--- |
| **Brand / Commercial Core** | `1` | `/` (Homepage — primary brand & lead-gen assurance anchor) |
| **Commercial (Service)** | `15` | `/services` hub + `14` dedicated service detail pages |
| **Commercial (Landing)** | `9` | Standalone commercial pages (Meta Ads variants, Lead Gen, Performance, Pricing) — **high cannibalisation overlap** |
| **Industry-Specific / Commercial** | `17` | `/industries` + Real Estate, Wedding, Event, Birthday, Corporate, Fashion, D2C, Artist, Marriage Bureau, Multi-Business |
| **Location-Specific** | `35` | `/digital-marketing-agency-*` (`16` metro/Punjab + `19` Tier-2 hub/cities) |
| **Industry + Location** | `8` | `/*-real-estate-leads` (`8` Tier-1 metros) |
| **Informational / Editorial** | `109` | `/insights/*`, `/questions`, `/faqs`, `/meta-ads-updates*`, `/how-meta-ads-work`, `/meta-ads-vs-google-ads`, `/best-meta-ads-agency-india`, `/choosing-a-real-estate-marketing-agency` |
| **Brand / Proof** | `3` | `/about`, `/clients`, `/work` |
| **Conversion** | `1` | `/contact` |
| **Utility / Legal** | `3` | `/privacy-policy`, `/terms-and-conditions`, `/cookie-policy` |
| **Total Indexable (`sitemap.xml`)** | **`201`** | All `201` match `route-meta.json` `1:1` |
| **System / Private (`noindex`)** | `1` | `/seo-dashboard` (excluded from sitemap, disallowed in `robots.txt`, `X-Robots-Tag: noindex, nofollow`) |
| **Client/Server Alias Redirect** | `1` | `/services/zoho-crm` → `301` `/services/crm-sales-automation` |

### Complete Route & Purpose Inventory

- **Core & Brand / Conversion / Utility (`8`):** `/` (Brand/Commercial Core), `/about` (Brand/Proof), `/clients` (Brand/Proof), `/work` (Brand/Proof), `/contact` (Conversion), `/privacy-policy`, `/terms-and-conditions`, `/cookie-policy`.
- **Services (`15`):** `/services`, `/services/meta-ads`, `/services/lead-generation`, `/services/real-estate-marketing`, `/services/event-marketing`, `/services/wedding-lead-generation`, `/services/private-theatre-marketing`, `/services/d2c-ecommerce`, `/services/b2b-marketing`, `/services/b2c-marketing`, `/services/product-launch`, `/services/social-media-management`, `/services/crm-sales-automation`, `/services/lead-management`, `/services/website-development`.
- **Commercial Meta Ads / Perf / Lead Gen Landings (`9`):** `/meta-ads-agency` *(overlap)*, `/meta-ads-services` *(overlap)*, `/meta-ads-management` *(repositioned)*, `/meta-ads-expert` *(repositioned)*, `/facebook-ads-agency`, `/instagram-ads-agency`, `/lead-generation` *(overlap)*, `/performance-marketing` *(repositioned)*, `/meta-ads-pricing`.
- **Industry-Specific / Commercial (`17`):** `/industries`, `/real-estate-leads` *(repositioned)*, `/real-estate-marketing` *(overlap)*, `/real-estate-meta-ads` *(repositioned)*, `/wedding-marketing` *(overlap)*, `/wedding-planner-marketing`, `/destination-wedding-marketing`, `/wedding-decorator-marketing`, `/wedding-singer-sufi-band-leads`, `/birthday-party-event-marketing`, `/corporate-event-party-lead-generation`, `/event-marketing` *(overlap)*, `/artist-booking-event-marketing` *(repositioned)*, `/marriage-bureau-marketing`, `/fashion-marketing`, `/ecommerce-marketing` *(overlap)*, `/multi-business-growth-marketing-agency`.
- **Industry + Location (`8`):** `/ahmedabad-real-estate-leads`, `/bangalore-real-estate-leads`, `/chennai-real-estate-leads`, `/delhi-ncr-real-estate-leads`, `/hyderabad-real-estate-leads`, `/kolkata-real-estate-leads`, `/mumbai-real-estate-leads`, `/pune-real-estate-leads`.
- **Location-Specific (`35`):** Full list with word counts in **Deliverable 13**.
- **Informational / Editorial (`109`):** `/questions`, `/faqs`, `/how-meta-ads-work`, `/meta-ads-vs-google-ads`, `/best-meta-ads-agency-india`, `/choosing-a-real-estate-marketing-agency`, `/meta-ads-updates` + `6` update detail pages, `/insights` + `/insights/tools` + `/insights/agency-selection-test` + `/insights/first-30-days-with-an-agency` + `/insights/property-portals-vs-facebook-instagram-ads` + `6` category hubs (`meta-ads`, `agency-pricing`, `lead-generation`, `ad-creative`, `business-growth`, `founder-insights`) + all category articles + `/insights/cost-of-marketing-mistakes` (`10` articles) + `/insights/industry-growth-playbooks` (`4` playbooks) + `/insights/supreme-metrix-perspective` (`10` essays).

### Missing High-Value Pages Identified (Gaps for Part 2 — Do Not Create Without Plan)
1. **School Admission Lead Generation** (dedicated vertical page — currently zero page).
2. **Gym / Fitness Studio Lead Generation** (dedicated vertical page — currently zero page).
3. **Clinics / Healthcare / Wellness Marketing** (dedicated vertical page — currently zero page).
4. **Showroom / Local Retail Footfall Ads** (expand `/services/b2c-marketing` instead of duplicating).
5. **Real Founder / Leadership Profile Page** (genuine E-E-A-T entity linking real human team bios — zero fake personas).
6. **Organic Instagram Growth Guide** (separate pillar clearly decoupled from paid `/instagram-ads-agency`).

---

## Deliverable 2 — Technical SEO Audit

| Check Item | Verified Result | Status | Details / Evidence |
| :--- | :--- | :---: | :--- |
| **HTTP Status Codes** | `/`=`200`, `/seo-dashboard`=`200`, unknown=`404` | **PASS** | Proper HTTP `404` with `X-Robots-Tag: noindex, nofollow` (zero soft-404s). |
| **Indexability & Meta Robots** | `index, follow, max-image-preview:large, max-snippet:-1` on public routes; `noindex, nofollow` on `/seo-dashboard` & `404` | **PASS** | Verified in `index.html:28` and live HTTP `X-Robots-Tag`. |
| **Canonical URLs** | Self-referencing canonical + `en-IN` / `x-default` `hreflang`; prod host safety guard in `server-seo.mjs` | **PASS** | `NODE_ENV=production` forces `https://suprememetrix.com` even if `APP_URL` is preview/unset. |
| **Redirects & Chains** | `63` legacy redirects in `server-seo.mjs`; trailing slashes `301` → non-trailing | **PASS** | **`0` redirect chains** verified across all 63 entries (`/services/meta-ads/` → `301`, `/meta-ads` → `301 /meta-ads-agency`). |
| **Broken Internal Links** | Fixed `1` broken link (`/services/social-media-marketing` → `/services/social-media-management`) | **PASS** | `src/data/insights/articlesKnowledgeSystem.ts:560` repaired & SSR regenerated (**0 broken links**). |
| **Orphan Page Check** | Static link scan flagged `69` routes not hard-coded as literal strings | **INFO** | Virtually all are dynamic template-linked `/insights/*`, `/meta-ads-updates/*`, and `experience` routes rendered via `.map()` — **spot-check in Part 2 crawler pass (Screaming Frog / rendered crawl)** to verify click depth ≤ 3. |
| **Forms & Enquiry Tracking** | `ContactForm` supports all `17` service options; sends `eventId` + attribution (`source_page_path`, `landing_page_path`, UTMs, `fbclid`/`gclid`) | **PASS** | Verified `POST /api/contact` → `201 ok: true` preserving exact vertical service focus. |
| **Analytics / GTM Bootstrap** | **Action Needed (Owner Input)** | **WARN** | `index.html` still loads **two** GTM containers (`GTM-MZPN7VR8` & `GTM-K45D6K4V`) with proper `gtm.js` bootstrap. Confirm which single container to keep. `analytics.ts` GA4 fallback & Meta Pixel stub queue are fixed. |
| **GSC Verification Tag** | `index.html:68` commented placeholder | **ACTION** | Verify domain via DNS TXT or uncomment `google-site-verification` meta tag. |
| **Verification Files** | `/BingSiteAuth.xml` (`200`), `/2b74480169f9407f8e9f50c2597caa9f.txt` (`200`) | **PASS** | Preserved untouched. |

---

## Deliverable 3 — Rendering & Crawlability Report

- **No Empty `<div id="root"></div>` for Core Routes Anymore:** `server-seo.mjs` now injects real semantic HTML from `public/ssr-content.json` (`146/201` routes = **`72.6%` full-body coverage**, generated directly from the real TypeScript data files — zero cloaking, zero headless Chromium overhead).
- **Verified Live Initial HTML (Without JavaScript):**

| Route | HTTP | Initial HTML Inside `#root` | `<h2>` | `<li>` | `<dt>` FAQs | Coverage |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | `200` | `5,900` chars | `3` | `16` | `2` | **Full Semantic Body** |
| `/services/meta-ads` | `200` | `4,311` chars | `6` | `11` | `3` | **Full Semantic Body** |
| `/real-estate-leads` | `200` | `3,671` chars | `4` | `4` | `3` | **Full Semantic Body** |
| `/digital-marketing-agency-jaipur` | `200` | `3,084` chars | `4` | `4` | `2` | **Full Semantic Body** |
| `/insights/meta-ads/how-meta-ads-actually-work-for-businesses` | `200` | `2,681` chars | `4` | `6` | `0` | **Full Semantic Body** |
| `/best-meta-ads-agency-india` | `200` | `3,884` chars | `4` | `4` | `3` | **Full Semantic Body** |
| `/wedding-singer-sufi-band-leads` | `200` | `4,556` chars | `4` | `4` | `4` | **Full Semantic Body** |
| `/questions` | `200` | `1,392` chars | `0` | `0` | `0` | *Summary Shell Only (Next Batch)* |

- **Remaining `55` Routes Still on Lightweight `~1.4 KB` Summary Shell (Part 2 Target):**
  - Core hubs & proof pages: `/about`, `/clients`, `/work`, `/contact`, `/industries`, `/questions`, `/faqs`, `/meta-ads-updates` (+ `6` update details), `/insights` (+ `6` category hubs + `/insights/tools` + `/insights/agency-selection-test` + `/insights/first-30-days-with-an-agency` + `/insights/property-portals-vs-facebook-instagram-ads`).
  - Experience collections: `/insights/cost-of-marketing-mistakes` (`11`), `/insights/industry-growth-playbooks` (`5`), `/insights/supreme-metrix-perspective` (`11`), and `3` legal pages.
- **Recommended Next Step (Part 2):** Extend `scripts/build-ssr-content.ts` to cover those remaining `55` routes (especially `/questions`, `/faqs`, `/about`, `/clients`, `/work`, `/industries`, `/meta-ads-updates`, and the `27` experience/playbook/perspective pages) for **`201/201` (100%) full-body initial HTML parity** with zero hydration risk.

---

## Deliverable 4 — Structured Data Audit

- **Canonical Entity Verified:** `https://suprememetrix.com/#organization` (`@type: ["ProfessionalService", "Organization"]` in `index.html`).
- **Duplicate Inline `Organization` Entities:** **`0` remaining** across all files in `src/`, `index.html`, and `server-seo.mjs` (all 8 previously unlinked files now reference `{ "@id": "https://suprememetrix.com/#organization" }`).
- **Verified `@type` Inventory Across Codebase:**

| Schema `@type` | Codebase Occurrences | Notes / Validity |
| :--- | :---: | :--- |
| `["ProfessionalService", "Organization"]` | `1` | Single canonical root entity (`#organization`) in `index.html` |
| `WebSite` | `1` | Linked via `publisher: #organization` |
| `WebPage` / `AboutPage` / `ContactPage` / `CollectionPage` | `11` / `1` / `1` / `10` | Clean per-template semantic framing |
| `BreadcrumbList` / `ListItem` | `21` / `61` | Valid hierarchy matching visible breadcrumbs |
| `Service` | `12` | Linked via `provider: #organization` |
| `OfferCatalog` / `Offer` | `1` / `9` | Note: update `hasOfferCatalog` URLs after any approved 301s |
| `Article` | `6` | Templates cover insights, playbooks, mistakes, perspective, portal comparison |
| `FAQPage` / `Question` / `Answer` | `5` / `7` / `7` | Matches visible Q&As (Note: Google discontinued FAQ rich snippets May 7, 2026 — keep for semantic/AEO clarity only) |
| `HowTo` / `HowToStep` | `1` / `1` | Check visible parity on page |
| `PostalAddress` / `ContactPoint` | `1` / `1` | Strictly anchored to `Delhi NCR, India` — **zero fabricated street addresses** |
| `City` / `AdministrativeArea` / `Country` | `78` / `8` / `78` | Service areas only (`areaServed`) — honest, no fake branch offices |
| `Person` / `AggregateRating` / `Review` | `0` | Honestly omitted (add `Person` only for real named team bios in Part 2) |

---

## Deliverable 5 — Sitemap & Robots Report

- **`public/sitemap.xml`:** **`201` `<loc>` URLs**, matching `public/route-meta.json` `1:1` (`0` mismatches, `0` excluded-route leaks, `/seo-dashboard` excluded, `0` redirected legacy slugs).
- **Genuine `<lastmod>` Distribution (Verified):**
  - `2026-12-22`: `179` URLs
  - `2026-12-23`: `17` URLs
  - `2026-12-24`: `5` URLs
  - *(Recommendation for Part 2: update `<lastmod>` **only** when a page's substantive content changes — never bulk-bump dates.)*
- **`public/robots.txt` (`2,010` bytes, live `200 gzip`):**
  - Allowed: `Googlebot`, `Bingbot`, `Slurp`, `DuckDuckBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `LinkedInBot`, `facebookexternalhit`, `FacebookBot`, `meta-externalagent`, `meta-externalfetcher`, `Amazonbot`, `MistralAI-User`.
  - Disallowed (`/`): `GPTBot`, `Google-Extended`, `ClaudeBot`, `Applebot-Extended` (matches `Content-Signal: search=yes, ai-input=yes, ai-train=no`).
  - Disallowed paths: `/api/`, `/seo-dashboard`.
  - Declared feeds: `sitemap.xml`, `llms.txt`, `llms-full.txt`, `feed.xml`, `.well-known/mcp/server-card.json`.

---

## Deliverable 6 — Core Web Vitals & Performance Report

- **Field CrUX / Real-User Data (LCP, INP, CLS, TTFB):** **`PENDING DATA`** (run PageSpeed Insights on live `https://suprememetrix.com/` + GSC CWV report once verified).
- **Verified Production Build & Asset Diagnostics (`dist/`):**
  - **Total JS across all chunks:** `1,508 KB` uncompressed (route-split properly via `React.lazy`):
    - Initial shell chunk `index-*.js`: **`336 KB`** uncompressed (`~103 KB` gzip)
    - `vendor-react-*.js`: **`243 KB`** (`~77 KB` gzip)
    - `SeoRouteResolver-*.js` *(lazy)*: **`255 KB`** (`~69 KB` gzip) — candidate to code-split `seoLandingPages.ts` by cluster/city in Part 2!
    - `vendor-motion-*.js`: **`132 KB`** (`~43 KB` gzip)
    - `vendor-gsap-*.js`: **`111 KB`** (`~43 KB` gzip)
  - **Total CSS:** **`69 KB`** uncompressed (`~12 KB` gzip) — very lean.
  - **Source Hero/Work Images (`src/assets/images/`):** **`1,044 KB` total** across 6 compressed JPEGs (`hero_agency_studio`: `159 KB`, `work_b2b`: `185 KB`, `work_d2c`: `91 KB`, `work_private_theatre`: `156 KB`, `work_real_estate`: `239 KB`, `work_wedding`: `214 KB`). *Part 2 opportunity:* serve WebP/AVIF variants & explicit `width`/`height` attributes to lock CLS at `0`.
  - **OG Social Image:** `/assets/og-supreme-metrix.jpg` (`47 KB`, `1200×630` progressive JPEG). **`0` remaining `1.3 MB` PNG refs.**
  - **Compression Check:** `/robots.txt` and `/sitemap.xml` return `Content-Encoding: gzip`; dev HTML returned uncompressed (expected in Vite dev mode — verify Brotli/Gzip on live Hostinger production edge!).
  - **Font Loading:** Google Fonts (`Inter`, `Manrope`) loaded with `preconnect` + `display=swap` in `index.html`.
  - **Render-Blocking / Main-Thread Risk:** Removing the **duplicate GTM container** once confirmed will directly improve mobile INP/TBT.

---

## Deliverable 7 — Metadata Report

| Check | Result | Notes |
| :--- | :---: | :--- |
| **Unique `<title>` Tags** | **`201/201` (0 duplicates)** | All strictly `25–60` characters (`0` truncated/overlong) |
| **Unique `<meta name="description">`** | **`201/201` (0 duplicates)** | All strictly `70–160` characters |
| **Image `alt` Text** | **`0` missing, `0` empty** | Scanned across all `<img>` tags in `src/` |
| **Open Graph & Twitter Cards** | **PASS** | `og:image` unified to `47 KB` JPEG everywhere |
| **H1 Presence (Initial HTML)** | **`201/201`** | Homepage keeps exact `<h1>`: *"We Are a Lead Generation Company — With Assurance of Qualified Leads."* |
| **Breadcrumbs** | **PASS** | Present both in JSON-LD `BreadcrumbList` and initial SSR `<nav aria-label="Breadcrumb">` |

---

## Deliverable 8 — Commercial Keyword Research Report (Categories A–H)

*(Note: No GSC, Keyword Planner, Ahrefs, or Semrush accounts are connected yet. Every search volume and KD value is honestly marked **`PENDING DATA`** rather than fabricated.)*

| Group | Seed & Expanded Keywords | Type | Search Vol / KD | Intent | Competitor Strength | Existing URL | Cannib. Risk | Conv. Potential | Recommended Owner |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- | :---: | :---: | :--- |
| **A. Meta Ads Agency** | meta ads agency, meta ads agency in india, meta advertising agency, facebook and instagram marketing agency, meta ads management services | Primary | *PENDING* | Commercial | High | `/services/meta-ads`, `/meta-ads-agency`, `/meta-ads-services` | **HIGH** | Very High | `/services/meta-ads` |
| **A. Meta Ads Agency** | meta ads management, monthly meta ads management scope | Secondary | *PENDING* | Commercial | Med-High | `/meta-ads-management` | Medium | High | `/meta-ads-management` |
| **A. Meta Ads Agency** | meta ads expert, meta ads consultant, meta ads account audit | Secondary | *PENDING* | Commercial | Med-High | `/meta-ads-expert` | Medium | High | `/meta-ads-expert` |
| **A. Meta Ads Agency** | facebook ads agency india | Primary | *PENDING* | Commercial | High | `/facebook-ads-agency` | Low | Very High | `/facebook-ads-agency` |
| **A. Meta Ads Agency** | instagram ads agency india, instagram advertising agency | Primary | *PENDING* | Commercial | High | `/instagram-ads-agency` | Low | Very High | `/instagram-ads-agency` |
| **A. Meta Ads Agency** | performance marketing agency india | Primary | *PENDING* | Commercial | High | `/performance-marketing` | Medium | Very High | `/performance-marketing` |
| **A. Meta Ads Agency** | meta ads agency for small businesses, meta ads for D2C brands, meta ads for real estate | Long-tail | *PENDING* | Commercial | Med | `/services/meta-ads`, `/services/d2c-ecommerce`, `/real-estate-meta-ads` | Low | High | Respective vertical URL |
| **B. Growth via Meta Ads** | how to grow a business with meta ads, how to grow business through facebook ads, how to scale a business using meta ads | Long-tail | *PENDING* | Informational | Med | `/how-meta-ads-work`, `/insights/meta-ads/*` | Medium | Medium | `/how-meta-ads-work` |
| **B. Growth via Meta Ads** | how to get customers through facebook, how to increase sales using facebook ads, how to generate enquiries for my business, how to get more customers online in india | Conversational | *PENDING* | Informational / Commercial Inv. | Med | `/questions`, `/insights/*` | Low | High | `/questions` + pillar guides |
| **C. Facebook Ads for Business** | facebook ads for business, facebook advertising for small business, facebook ads for local businesses, facebook ads for service businesses, facebook ads for showrooms, facebook ads for events | Secondary / Long-tail | *PENDING* | Commercial / Info | Med | `/facebook-ads-agency`, `/services/b2c-marketing`, `/services/event-marketing` | Low | High | `/facebook-ads-agency` (hub) |
| **D1. Instagram — ORGANIC (Separate!)** | how to grow on instagram, how to grow a business on instagram, how to increase instagram reach, how to get more instagram engagement, instagram reels marketing, how to turn instagram followers into customers | Informational | *PENDING* | Informational | High | *Missing dedicated organic pillar* | Low | Medium (TOFU) | **New Part 2 guide** `/insights/social-media/...` |
| **D2. Instagram — PAID (Separate!)** | instagram ads for business, instagram ads management, instagram lead generation ads, instagram ads for small businesses, instagram ads for real estate, instagram ads for ecommerce, instagram ads cost in india | Commercial / Long-tail | *PENDING* | Commercial | Med-High | `/instagram-ads-agency`, `/meta-ads-pricing` | Low | Very High | `/instagram-ads-agency` |
| **E. Lead Generation** | lead generation agency, lead generation services in india, facebook lead generation agency, meta ads lead generation, online lead generation services, customer acquisition agency | Primary | *PENDING* | Commercial | High | `/services/lead-generation`, `/lead-generation` | **HIGH** | Very High | `/services/lead-generation` |
| **E. Lead Generation** | qualified leads for business, lead generation for small businesses, lead generation through social media | Secondary | *PENDING* | Commercial / Info | Med | `/services/lead-generation`, `/insights/lead-generation/*` | Low | High | `/services/lead-generation` |
| **E. Lead Generation** | b2b lead generation agency, b2c lead generation | Primary | *PENDING* | Commercial | High | `/services/b2b-marketing`, `/services/b2c-marketing` | Low | Very High | Respective service URL |
| **F. Real Estate Lead Gen** | real estate lead generation, real estate lead generation agency, real estate marketing agency, property lead generation, real estate marketing for builders/developers | Primary | *PENDING* | Commercial | High | `/services/real-estate-marketing`, `/real-estate-marketing` | **HIGH** | Very High | `/services/real-estate-marketing` |
| **F. Real Estate Lead Gen** | real estate leads in india, property buyer leads, luxury property lead generation, lead generation for property dealers | Secondary | *PENDING* | Commercial | Med-High | `/real-estate-leads` | Medium | Very High | `/real-estate-leads` |
| **F. Real Estate Lead Gen** | real estate meta ads, facebook ads for real estate, instagram ads for real estate | Secondary | *PENDING* | Commercial | Med | `/real-estate-meta-ads` | Low | Very High | `/real-estate-meta-ads` |
| **G. Industry-Specific** | event lead generation, wedding lead generation, birthday party lead generation, wedding singer & sufi band leads, corporate event leads | Niche Commercial | *PENDING* | Commercial | Low-Med | `/services/event-marketing`, `/services/wedding-lead-generation`, `/birthday-party-event-marketing`, `/wedding-singer-sufi-band-leads`, `/corporate-event-party-lead-generation` | Med (see D11) | Very High | Distinct vertical pages |
| **G. Industry-Specific** | d2c lead generation, e-commerce customer acquisition, fashion marketing | Commercial | *PENDING* | Commercial | High | `/services/d2c-ecommerce`, `/ecommerce-marketing`, `/fashion-marketing` | **HIGH** | High | `/services/d2c-ecommerce` |
| **G. Industry-Specific** | school admission lead generation, gym lead generation, wellness brand marketing | Opportunity | *PENDING* | Commercial | Low-Med | *Gap (no dedicated page)* | None | High | Part 2 new pages |
| **H. Business Growth & Selection** | how to choose a meta ads agency, how to choose a digital marketing agency, meta ads agency vs freelancer, what should a meta ads agency deliver, how much does a meta ads agency charge in india | Commercial Inv. | *PENDING* | Commercial Inv. | Med | `/best-meta-ads-agency-india`, `/meta-ads-pricing`, `/insights/agency-pricing/*` | Low | Very High | `/best-meta-ads-agency-india` & `/meta-ads-pricing` |

---

## Deliverable 9 — Commercial Keyword Prioritisation (Enquiry Impact Order)

1. **Tier P0 — Highest Immediate Enquiry Intent:**
   - `meta ads agency in india`, `facebook ads agency`, `instagram ads agency`, `lead generation agency india`, `real estate lead generation agency`, `real estate meta ads`, `meta ads pricing india`.
2. **Tier P1 — High-Margin Differentiated Verticals (Lower Competition, Strong Fit):**
   - `wedding singer & sufi band leads`, `birthday party event marketing`, `corporate event lead generation`, `destination wedding marketing`, `private theatre marketing`, `multi-business marketing agency`, `crm & sales automation india`.
3. **Tier P2 — High-Ticket Metro Geo-Commercial Terms:**
   - `meta ads agency in delhi ncr / gurugram / noida / mumbai / bangalore / hyderabad / pune`, plus `8` `*-real-estate-leads` corridors.
4. **Tier P3 — Authority & Trust Builders (Commercial Investigation → Assisted Conversions):**
   - `how to choose a meta ads agency`, `meta ads vs google ads india`, `property portals vs meta ads`, `cpl vs cpql vs cac`, `organic instagram growth guide` *(gap)*.

---

## Deliverable 10 — Search Intent Map

- **Transactional / Direct Hire:** `/services/meta-ads`, `/services/lead-generation`, `/services/real-estate-marketing`, `/services/d2c-ecommerce`, `/services/crm-sales-automation`, `/contact`, vertical booking pages.
- **Commercial Investigation / Comparison:** `/meta-ads-pricing`, `/best-meta-ads-agency-india`, `/meta-ads-management`, `/meta-ads-expert`, `/meta-ads-vs-google-ads`, `/choosing-a-real-estate-marketing-agency`, `/insights/property-portals-vs-facebook-instagram-ads`.
- **Paid vs Organic Instagram Separation:**
  - **Paid Acquisition:** `/instagram-ads-agency` + `/meta-ads-pricing`.
  - **Organic Growth (separate funnel — Part 2 gap):** `/insights/social-media/instagram-organic-growth-strategy-india` (never conflate with paid Ads service copy).
- **Local Commercial:** `35` `/digital-marketing-agency-*` pages + `8` `/*-real-estate-leads` pages.
- **Informational / AEO / News:** `/questions`, `/faqs`, `/how-meta-ads-work`, `/meta-ads-updates*`, `/insights/*`.

---

## Deliverable 11 — Keyword Cannibalisation Report

| Cluster | Competing URLs | Root Cause | Recommended Action |
| :--- | :--- | :--- | :--- |
| **Meta Ads (`6` core pages)** | `/services/meta-ads`, `/meta-ads-agency`, `/meta-ads-services`, `/best-meta-ads-agency-india`, `/meta-ads-management`, `/meta-ads-expert` | Multiple pages originally targeted identical *"meta ads agency india"* phrasing | **KEEP** `/services/meta-ads` (primary). **REPOSITIONED ✅:** `/best-meta-ads-agency-india` (checklist), `/meta-ads-management` (retainer scope), `/meta-ads-expert` (audit/scaling). **PENDING GSC → MERGE/301:** `/meta-ads-agency` & `/meta-ads-services` → `/services/meta-ads`. |
| **Lead Generation (`2` core pages)** | `/services/lead-generation`, `/lead-generation` | Exact intent synonym | **KEEP** `/services/lead-generation`. **PENDING GSC → MERGE/301:** `/lead-generation` → `/services/lead-generation`. |
| **Real Estate (`5` core pages)** | `/services/real-estate-marketing`, `/real-estate-marketing`, `/real-estate-leads`, `/real-estate-meta-ads`, `/choosing-a-real-estate-marketing-agency` | Overlapping broad property lead-gen phrasing | **KEEP** `/services/real-estate-marketing` (primary) & `/choosing-a-real-estate-marketing-agency` (checklist). **REPOSITIONED ✅:** `/real-estate-leads` (site-visit system) & `/real-estate-meta-ads` (Housing SAC Meta campaigns). **PENDING GSC → MERGE/301:** `/real-estate-marketing` → `/services/real-estate-marketing`. |
| **Wedding & Events** | `/services/wedding-lead-generation` vs `/wedding-marketing`; `/services/event-marketing` vs `/event-marketing`; `/wedding-singer-sufi-band-leads` vs `/artist-booking-event-marketing` | Duplicate hub slugs + singer-hiring vs ticket-promoter overlap | **KEEP** `/services/wedding-lead-generation`, `/services/event-marketing`, `/wedding-singer-sufi-band-leads`. **REPOSITIONED ✅:** `/artist-booking-event-marketing` (live show/concert promoters). **PENDING GSC → MERGE/301:** `/wedding-marketing` → `/services/wedding-lead-generation`, `/event-marketing` → `/services/event-marketing`. |
| **D2C & Performance** | `/services/d2c-ecommerce` vs `/ecommerce-marketing`; `/performance-marketing` vs `/services/meta-ads` | Synonym overlap + broad perf vs Meta-only overlap | **KEEP** `/services/d2c-ecommerce`. **REPOSITIONED ✅:** `/performance-marketing` (multi-channel CAC/MER). **PENDING GSC → MERGE/301:** `/ecommerce-marketing` → `/services/d2c-ecommerce`. |

---

## Deliverable 12 — Complete URL Ownership Map

*(One canonical primary URL per core intent — zero redirects executed until GSC 90-day export is approved.)*

- Meta Ads Agency India → **`/services/meta-ads`** *(Candidates awaiting GSC: `/meta-ads-agency`, `/meta-ads-services`)*
- Monthly Meta Ads Management Scope → **`/meta-ads-management`**
- Meta Ads Account Audit & Scaling → **`/meta-ads-expert`**
- How to Choose a Meta Ads Agency → **`/best-meta-ads-agency-india`**
- Facebook Ads Agency → **`/facebook-ads-agency`**
- Instagram Ads Agency (Paid) → **`/instagram-ads-agency`**
- Meta Ads Pricing & Budget → **`/meta-ads-pricing`**
- Meta Ads vs Google Ads → **`/meta-ads-vs-google-ads`**
- How Meta Ads Work → **`/how-meta-ads-work`**
- Lead Generation Services India → **`/services/lead-generation`** *(Candidate awaiting GSC: `/lead-generation`)*
- Lead Management & Sales Routing → **`/services/lead-management`**
- CRM & Sales Automation → **`/services/crm-sales-automation`**
- Real Estate Digital Marketing Agency → **`/services/real-estate-marketing`** *(Candidate awaiting GSC: `/real-estate-marketing`)*
- Site-Visit Buyer Lead Systems → **`/real-estate-leads`**
- Housing SAC Meta Campaigns → **`/real-estate-meta-ads`**
- Choosing a Real Estate Agency → **`/choosing-a-real-estate-marketing-agency`**
- D2C & Ecommerce Meta Ads → **`/services/d2c-ecommerce`** *(Candidate awaiting GSC: `/ecommerce-marketing`)*
- Multi-Channel Performance Marketing → **`/performance-marketing`**
- Wedding Venue & Planner Hub → **`/services/wedding-lead-generation`** *(Candidate awaiting GSC: `/wedding-marketing`)*
- Event Marketing Hub → **`/services/event-marketing`** *(Candidate awaiting GSC: `/event-marketing`)*
- Live Wedding Singer & Sufi Bands → **`/wedding-singer-sufi-band-leads`**
- Live Show & Concert Promoters → **`/artist-booking-event-marketing`**
- Birthday & Private Celebrations → **`/birthday-party-event-marketing`**
- Corporate Galas & Events → **`/corporate-event-party-lead-generation`**
- Multi-Business Owners → **`/multi-business-growth-marketing-agency`**
- Meta Ads News & Policy Updates → **`/meta-ads-updates`**
- Marketing Q&A Hub → **`/questions`**

---

## Deliverable 13 — City Page Audit (`35` City + `8` Real Estate City Pages)

- **Doorway-Page & Office Compliance Check:**
  - `Organization.address` is strictly anchored to **Delhi NCR, India** only — **zero fake branch addresses** anywhere in schema or copy.
  - Pairwise Jaccard similarity across `19` Tier-2 entries (`tier2CityPages.ts`): **max `33.6%`** (`faridabad` vs `ghaziabad`), hub vs `jaipur`: **`22.5%`** — not copy-paste clones, but thin (`265–353` words per city).
- **Verified Word Counts — All `35` `/digital-marketing-agency-*` Pages:**
  - *Metro & Punjab (`seoLandingPages.ts`, 16 pages, `311–353w`):* `gurugram` (`353w`), `delhi` (`348w`), `mumbai` (`343w`), `ahmedabad` (`342w`), `noida` (`334w`), `delhi-ncr` (`333w`), `ludhiana` (`332w`), `amritsar` (`330w`), `kolkata` (`327w`), `punjab` (`327w`), `pune` (`323w`), `jalandhar` (`320w`), `chennai` (`317w`), `chandigarh` (`316w`), `bangalore` (`312w`), `hyderabad` (`311w`).
  - *Tier-2 & Growth Cities (`tier2CityPages.ts`, 19 pages, avg `298w`, `265–385w`):* `tier-2-india` (`385w`), `jaipur` (`335w`), `surat` (`335w`), `indore` (`322w`), `lucknow` (`318w`), `rajkot` (`297w`), `udaipur` (`297w`), `dehradun` (`294w`), `nagpur` (`286w`), `faridabad` (`285w`), `patna` (`285w`), `vadodara` (`284w`), `bhopal` (`283w`), `kochi` (`283w`), `coimbatore` (`282w`), `ghaziabad` (`278w`), `kanpur` (`276w`), `bhubaneswar` (`266w`), `visakhapatnam` (`265w`).
- **Verified Word Counts — All `8` `*-real-estate-leads` Pages (`304–369w`):**
  - `delhi-ncr` (`369w`), `mumbai` (`355w`), `bangalore` (`334w`), `kolkata` (`334w`), `pune` (`322w`), `ahmedabad` (`319w`), `hyderabad` (`316w`), `chennai` (`304w`).
- **Recommendation:** Do **not** delete URLs or build more city pages. In Part 2, enrich **Top 8 Metro cities** + **Top 6 Tier-2 cities** (`jaipur`, `udaipur`, `surat`, `ahmedabad`, `chandigarh`, `ludhiana`) to `650–900` words with verified regional vertical notes, language tips, RERA context (where relevant), and bidirectional links to matching `*-real-estate-leads` pages. *(Note: slug is `/digital-marketing-agency-bangalore` — keep URL intact.)*

---

## Deliverable 14 — Live-Verified Indian Competitor Research

*(DR/DA/AS, traffic, and backlinks marked **`PENDING DATA`** until Ahrefs/Semrush exports are supplied.)*

| Segment | Verified Competitors | Primary Positioning | Strengths to Respect | Supreme Metrix Differentiation | DR / Backlinks / Traffic |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **Performance & D2C Leaders** | **Social Beat**, **ROI Minds**, **PeakPilots**, **Cruzen Digital** | D2C scaling, Shopify CAPI tracking, high-budget Meta/Google, vernacular | Strong analytics/ROAS proof, deep case studies, founder content | Focus on **honest lead-gen qualification** for Indian SMBs & multi-vertical owners (not just D2C) | *PENDING DATA* |
| **Creative + Media Powerhouses** | **Schbang**, **echoVME Digital** | High-velocity in-house video/Reels production, branding, regional social | Heavy creative volume that beats ad fatigue; strong brand visibility | Direct performance-funnel accountability + faster boutique communication + CRM routing | *PENDING DATA* |
| **Search-Led Enterprise** | **Techmagnate** | Enterprise SEO, PPC, integrated organic + paid | Deep technical authority & domain age | Dedicated **Meta Ads + lead-qualification** specialist positioning (not generic enterprise SEO) | *PENDING DATA* |
| **Real Estate Lead-Gen Specialists** | **Insomniacs**, **Realtica**, **Growth Improvers**, **Sqroot**, **Realatte** | Developer/builder campaigns, project landing pages, Sell.Do/Telecrm/WhatsApp webhooks, NRI funnels, RERA disclaimers | Sector focus, micro-market corridor pages, CRM automation & speed-to-lead (<20 min) | Expand RERA compliance & pre-qualification clarity across our 8 metro RE pages; add **real anonymised site-visit workflow walkthroughs** | *PENDING DATA* |

---

## Deliverable 15 — Technical Implementation Plan (Moving to Part 2)

1. **Immediate Owner Confirmations (Gate to Finish Part 1 Cleanly):**
   - Confirm **`GTM-MZPN7VR8`** or **`GTM-K45D6K4V`** as the single active GTM container → remove the duplicate.
   - Connect **Google Search Console** (`DNS TXT` or uncomment `index.html:68`) and export 90-day **Query × Page** CSVs.
   - Share decision on the **7 candidate `MERGE → 301` redirects** once GSC data is reviewed.
2. **Part 2 Safe Implementation Batches (No Destructive URL Changes):**
   - **Batch A:** Extend `scripts/build-ssr-content.ts` to cover the remaining **`55` routes** → **`201/201` (100%) full-body initial HTML parity**.
   - **Batch B:** Split `SeoRouteResolver` / `seoLandingPages.ts` chunks to cut lazy JS payload; add WebP/AVIF + explicit `width`/`height` on the 6 hero/work images; verify live Hostinger Brotli/Gzip on HTML.
   - **Batch C:** Enrich **Top 8 Metro + 6 Tier-2 cities** + add RERA/MahaRERA compliance notes on real estate pages + add missing high-value pillars (Organic Instagram Growth guide, School Admission, Gym/Wellness, Real Founder/Team E-E-A-T bio page).
   - **Batch D:** Optional **server-side Meta CAPI** deduplication inside `/api/contact` once `META_PIXEL_ID` & `META_CAPI_ACCESS_TOKEN` are set server-side.
3. **Part 2 Approval-Gated Destructive Batch:** Execute approved subset of the 7 `MERGE → 301` redirects while syncing `server-seo.mjs`, `sitemap.xml`, `route-meta.json`, `llms.txt`, `llms-full.txt`, and `index.html` `hasOfferCatalog`.

---

## Deliverable 16 — Exact Files & Routes Requiring Changes + Part 1 Change Log

### Already Implemented & Verified in Part 1 (Change Log)

| Batch | Exact File(s) Modified | Change Made | Verified Status |
| :--- | :--- | :--- | :---: |
| **Fix 1** | `src/data/insights/articlesKnowledgeSystem.ts:560` | Fixed broken link `/services/social-media-marketing` → `/services/social-media-management` | **PASS** (0 broken links) |
| **Fix 2** | `src/pages/IndustryPlaybookDetailPage.tsx`, `InsightsArticlePage.tsx`, `InsightsCategoryPage.tsx`, `InsightsHubPage.tsx`, `MarketingMistakeArticlePage.tsx`, `MetaAdsUpdatesPage.tsx`, `PerspectiveArticlePage.tsx`, `RealEstatePortalComparisonPage.tsx` | Unified all 13 inline `Organization` schema objects to `https://suprememetrix.com/#organization` & replaced all 4 legacy `1.3 MB` PNG refs with `/assets/og-supreme-metrix.jpg` (`47 KB`) | **PASS** (`0` old PNGs, `0` inline org dupes) |
| **Fix 3** | `src/components/ContactForm.tsx`, `server.ts`, `server.js`, `src/lib/analytics.ts`, `src/App.tsx` | Fixed 4 `defaultService` mismatches, added attribution capture + `eventId`, fixed GA4 `gtag` fallback & Meta Pixel stub queue, added SPA `spa_page_view` | **PASS** (`POST /api/contact` `201`) |
| **Fix 4** | `index.html` | Upgraded GTM tags to canonical `gtm.js` bootstrap (both IDs preserved safely pending owner confirmation) | **PASS** |
| **Fix 5** | `scripts/build-ssr-content.ts` *(new)*, `public/ssr-content.json` *(new)*, `server-seo.mjs`, `package.json` | Added `146`-route verbatim SSR semantic body renderer + ESM `MODULE_DIR` fix + production canonical host safety guard | **PASS** (`200`, `2.6–5.9 KB` `#root`) |
| **Fix 6** | `src/pages/HomePage.tsx`, `src/pages/ServiceDetailPage.tsx` | Added transparent process-based assurance note & Control split (keeping `<h1>` intact) + *"Who This Is Not For"* & 90-day timeline | **PASS** |
| **Fix 7** | `public/route-meta.json` | Repositioned 7 overlapping route titles/descriptions (`52–57` chars / `143–154` chars) | **PASS** (`0` dupes, `0` overlong) |
| **Fix 8** | `server.ts`, `src/components/ErrorBoundary.tsx` | Added dev `no-store` cache guard preventing dual-React chunk mismatches across restarts + auto-reset reload guard | **PASS** (single hash verified) |

### Files Queued for Part 2 (Recommended — Pending Approval)
- `scripts/build-ssr-content.ts` + `public/ssr-content.json` (remaining `55` routes → `201/201`).
- `index.html` (remove confirmed duplicate GTM container + enable GSC meta tag if not using DNS TXT).
- `server-seo.mjs`, `public/sitemap.xml`, `public/route-meta.json`, `public/llms.txt`, `public/llms-full.txt` (only for approved `MERGE → 301` redirects).
- `src/data/seoLandingPages.ts`, `src/data/tier2CityPages.ts` (enrich priority cities + add RERA notes).
- `src/data/insights/*` (add Organic Instagram Growth guide).
- `src/assets/images/*` + image pipeline (WebP/AVIF + explicit `width`/`height`).
- `server.ts` / `server.js` (optional CAPI `Lead` server event when env vars are set).

---

**Part 1 Foundation is complete.** Please review and confirm:
1. Which single GTM container is active (**`GTM-MZPN7VR8`** vs **`GTM-K45D6K4V`**)?
2. Are you ready to proceed to **Part 2** (starting with the remaining `55` SSR routes, city/RERA depth, organic Instagram pillar, and WebP optimization — keeping the 7 candidate redirects held until you share GSC data)?
