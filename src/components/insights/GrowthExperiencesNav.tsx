import { Link } from 'react-router-dom';
import { GROWTH_EXPERIENCES_NAV } from '../../data/insights/experiences/testAndTimeline';

interface GrowthExperiencesNavProps {
  activeSlug?: string;
}

export default function GrowthExperiencesNav({ activeSlug }: GrowthExperiencesNavProps) {
  return (
    <nav
      aria-label="Growth Intelligence Experiences"
      className="flex flex-wrap gap-2"
    >
      <Link
        to="/insights"
        className="inline-flex min-h-[38px] items-center rounded-full border border-[#E5EAF2] bg-[#F5F8FC] px-4 py-1.5 text-xs font-semibold text-[#202431] transition-colors hover:border-[#202431]"
      >
        Hub
      </Link>
      {GROWTH_EXPERIENCES_NAV.map((item) => {
        const isActive = activeSlug === item.slug;
        return (
          <Link
            key={item.slug}
            to={item.path}
            className={`inline-flex min-h-[38px] items-center rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
              isActive
                ? 'border-[#101D35] bg-[#101D35] text-white'
                : 'border-[#E5EAF2] bg-[#F5F8FC] text-[#202431] hover:border-[#202431]'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
      <Link
        to="/insights/tools"
        className="inline-flex min-h-[38px] items-center rounded-full border border-[#E5EAF2] bg-[#F5F8FC] px-4 py-1.5 text-xs font-semibold text-[#202431] transition-colors hover:border-[#202431]"
      >
        Calculators
      </Link>
    </nav>
  );
}
