import { Link } from 'react-router-dom';
import { MessageCircle, ArrowUpRight, Phone, Instagram, Youtube, Mail } from 'lucide-react';
import {
  CONTACT_EMAIL,
  FOOTER_GROUPS,
  INDIAN_CITIES,
  INSTAGRAM_URL,
  TIER_2_CITIES,
  WHATSAPP_NUMBER_DISPLAY,
  YOUTUBE_URL,
  buildWhatsAppUrl,
} from '../data/siteData';
import { trackPhoneClick, trackWhatsAppClick } from '../lib/analytics';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#202431] text-white">
      <div className="mx-auto max-w-[1320px] px-4 pt-14 pb-[max(3.5rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Top brand + direct WhatsApp strip */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/12 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <Link
              to="/"
              aria-label="Supreme Metrix Home"
              className="inline-flex items-center"
            >
              <BrandLogo variant="dark" size="lg" />
            </Link>
            <p className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              TURN CLICKS INTO CUSTOMERS.
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-white/75 sm:text-base">
              We bring creative thinking, audience understanding, performance advertising, and
              structured sales systems together for Indian businesses.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('footer_cta')}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#A5E65A] px-6 py-3 text-sm font-bold text-[#101D35] transition-colors hover:bg-[#95d64a] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Supreme Metrix on Instagram"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FF6548] hover:bg-[#FF6548] whitespace-nowrap"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Instagram</span>
            </a>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch Supreme Metrix on YouTube"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#DC2626] hover:bg-[#DC2626] whitespace-nowrap"
            >
              <Youtube className="h-4 w-4" aria-hidden="true" />
              <span>YouTube</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FF6548] hover:bg-[#FF6548] whitespace-nowrap"
            >
              <span>Let&apos;s Talk Growth</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 4-column structured links */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {FOOTER_GROUPS.map((group, idx) => {
            const headingColors = ['#A5E65A', '#FF6548', '#8657E8', '#FFFFFF'];
            return (
              <div key={group.heading}>
                <h3
                  className="font-heading text-sm font-bold tracking-wide"
                  style={{ color: headingColors[idx % headingColors.length] }}
                >
                  {group.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="inline-block py-0.5 text-sm text-white/75 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Indian Markets Covered — Tier-1 & Tier-2 Internal Links */}
        <div className="space-y-4 border-b border-white/12 py-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A5E65A]">
              Tier-1 Metros, Delhi NCR &amp; Punjab Hubs
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-x-1 gap-y-1.5 text-sm leading-relaxed text-white/80">
              {INDIAN_CITIES.map((city, idx) => (
                <span key={city.path} className="inline-flex items-center">
                  <Link
                    to={city.path}
                    className="transition-colors hover:text-[#A5E65A] hover:underline"
                  >
                    {city.name}
                  </Link>
                  {idx < INDIAN_CITIES.length - 1 && (
                    <span className="mx-2 text-white/30" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
                Tier-2 Growth Cities Across India
              </p>
              <Link
                to="/digital-marketing-agency-tier-2-india"
                className="text-xs font-semibold text-[#A5E65A] hover:underline"
              >
                View All Tier-2 Hub &rarr;
              </Link>
            </div>
            <p className="mt-2 flex flex-wrap items-center gap-x-1 gap-y-1.5 text-sm leading-relaxed text-white/75">
              {TIER_2_CITIES.map((city, idx) => (
                <span key={city.path} className="inline-flex items-center">
                  <Link
                    to={city.path}
                    className="transition-colors hover:text-[#A5E65A] hover:underline"
                  >
                    {city.name}
                  </Link>
                  {idx < TIER_2_CITIES.length - 1 && (
                    <span className="mx-2 text-white/30" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A5E65A]">
              Dubai &amp; UAE Growth (Cross-Border India + Dubai)
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-x-1 gap-y-1.5 text-sm leading-relaxed text-white/80">
              <Link to="/digital-marketing-agency-dubai" className="transition-colors hover:text-[#A5E65A] hover:underline">
                Digital Marketing Agency Dubai
              </Link>
              <span className="mx-2 text-white/30" aria-hidden="true">·</span>
              <Link to="/dubai-real-estate-leads" className="transition-colors hover:text-[#A5E65A] hover:underline">
                Dubai Real Estate Leads
              </Link>
              <span className="mx-2 text-white/30" aria-hidden="true">·</span>
              <Link to="/new-launch-projects" className="transition-colors hover:text-[#A5E65A] hover:underline">
                New Launch Projects (India &amp; Dubai)
              </Link>
            </p>
          </div>
        </div>

        {/* Bottom Copyright + DPDP Legal Links */}
        <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-white/60 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>
              &copy; {currentYear} Supreme Metrix (spelled M-E-T-R-I-X) · suprememetrix.com —
              Meta Ads &amp; Lead Generation Agency, India.
            </p>
            <Link to="/privacy-policy" className="text-white/75 hover:text-[#A5E65A] hover:underline">
              Privacy Policy
            </Link>
            <Link
              to="/terms-and-conditions"
              className="text-white/75 hover:text-[#A5E65A] hover:underline"
            >
              Terms &amp; Conditions
            </Link>
            <Link to="/cookie-policy" className="text-white/75 hover:text-[#A5E65A] hover:underline">
              Cookie Policy
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#A5E65A] hover:underline"
            >
              <Mail className="h-3.5 w-3.5 text-[#A5E65A]" aria-hidden="true" />
              <span>{CONTACT_EMAIL}</span>
            </a>
            <a
              href="tel:+919667173693"
              onClick={() => trackPhoneClick('footer')}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#A5E65A] hover:underline"
            >
              <Phone className="h-3.5 w-3.5 text-[#A5E65A]" aria-hidden="true" />
              <span>{WHATSAPP_NUMBER_DISPLAY}</span>
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('footer_text_link')}
              className="text-white/90 underline-offset-4 hover:text-[#A5E65A] hover:underline"
            >
              WhatsApp Chat
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
