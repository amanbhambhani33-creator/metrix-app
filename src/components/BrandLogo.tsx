import { useId } from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

const METRIX_LETTERS = [
  { char: 'M', color: '#7E3AF2' },
  { char: 'E', color: '#B832B6' },
  { char: 'T', color: '#EC2E7B' },
  { char: 'R', color: '#F9534B' },
  { char: 'I', color: '#FC8324' },
  { char: 'X', color: '#FBB217' },
] as const;

export function BrandMark({
  className = 'h-9 w-auto',
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const mainGrad = `sm-grad-${uid}`;
  const foldGrad = `sm-fold-${uid}`;
  const tipGrad = `sm-tip-${uid}`;

  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={mainGrad} x1="8" y1="68" x2="112" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D28D9" />
          <stop offset="28%" stopColor="#A82EE8" />
          <stop offset="52%" stopColor="#F42E7B" />
          <stop offset="76%" stopColor="#FF6A3D" />
          <stop offset="100%" stopColor="#FFC700" />
        </linearGradient>
        <linearGradient id={foldGrad} x1="48" y1="16" x2="80" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9B1B54" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#D9324A" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FF7A2F" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={tipGrad} x1="16" y1="74" x2="46" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5B21B6" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Flowing 3D SM Ribbon Monogram */}
      <path
        d="M53.5 17.5C45.2 10.8 33.4 9.5 23.6 14.3C13.8 19.1 9.5 29.8 13.7 39.2C17.2 47.0 26.8 50.8 33.8 55.6C38.6 58.9 40.2 64.1 36.2 67.8C31.5 72.1 21.8 71.7 13.8 66.8C19.2 76.2 31.8 81.2 43.2 77.9C54.6 74.6 60.4 63.4 55.8 53.6C51.9 45.3 41.2 41.8 34.4 36.8C29.4 33.1 28.4 27.6 32.6 24.5C37.2 21.1 45.0 22.8 51.6 28.5L73.5 47.2L94.0 34.0V65.5L108.5 79.0V8.5L73.5 31.2L53.5 17.5Z"
        fill={`url(#${mainGrad})`}
      />

      {/* Inner Ribbon Fold Shading where S meets M valley */}
      <path
        d="M49.5 26.8C54.0 25.0 59.8 27.8 64.8 32.0L73.5 38.8L73.5 47.2L51.6 28.5C50.9 27.9 50.2 27.3 49.5 26.8Z"
        fill={`url(#${foldGrad})`}
      />

      {/* Subtle depth crease on lower S curve */}
      <path
        d="M36.2 67.8C42.2 63.5 43.2 55.4 37.8 50.2C43.5 53.0 47.8 57.5 46.2 63.8C44.8 69.2 39.2 73.2 31.4 73.8C33.4 71.9 35.0 69.9 36.2 67.8Z"
        fill={`url(#${tipGrad})`}
      />
    </svg>
  );
}

export default function BrandLogo({
  variant = 'light',
  size = 'md',
  showTagline = false,
  className = '',
}: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const eBarGrad = `e-bar-${uid}`;
  const isDark = variant === 'dark';

  const sizing = {
    sm: {
      mark: 'h-8 w-auto',
      divider: 'h-7',
      supreme: 'text-[15px] sm:text-[16px]',
      metrix: 'text-[9.5px] sm:text-[10px]',
      gap: 'gap-2.5 sm:gap-3',
      eWidth: 'w-[12px] h-[11px]',
    },
    md: {
      mark: 'h-9 sm:h-10 w-auto',
      divider: 'h-8 sm:h-9',
      supreme: 'text-[16px] sm:text-[18px]',
      metrix: 'text-[10px] sm:text-[11px]',
      gap: 'gap-3 sm:gap-3.5',
      eWidth: 'w-[13px] sm:w-[14px] h-[12px] sm:h-[13px]',
    },
    lg: {
      mark: 'h-11 sm:h-12 w-auto',
      divider: 'h-10 sm:h-11',
      supreme: 'text-[20px] sm:text-[23px]',
      metrix: 'text-[11px] sm:text-[12.5px]',
      gap: 'gap-3.5 sm:gap-4',
      eWidth: 'w-[16px] sm:w-[18px] h-[14px] sm:h-[16px]',
    },
  }[size];

  const primaryTextColor = isDark ? '#FFFFFF' : '#111524';
  const dividerColor = isDark ? 'bg-white/20' : 'bg-[#D6DDE8]';

  return (
    <span className={`inline-flex items-center ${sizing.gap} select-none ${className}`}>
      <BrandMark className={`${sizing.mark} shrink-0`} />

      <span className={`w-px shrink-0 ${sizing.divider} ${dividerColor}`} aria-hidden="true" />

      <span className="sr-only">Supreme Metrix</span>
      <span className="flex flex-col leading-none" aria-hidden="true">
        {/* Top Word: S U P R E M [Gradient-Bar E] */}
        <span
          className={`inline-flex items-center font-heading font-extrabold tracking-[0.26em] ${sizing.supreme}`}
          style={{ color: primaryTextColor }}
        >
          <span>SUPREM</span>
          <svg
            viewBox="0 0 18 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={`${sizing.eWidth} -ml-[0.04em] inline-block shrink-0`}
          >
            <defs>
              <linearGradient id={eBarGrad} x1="2" y1="8" x2="17" y2="8" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="50%" stopColor="#EC4899" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
            <rect x="0.5" y="0.7" width="16.5" height="2.6" rx="1.2" fill={primaryTextColor} />
            <rect x="0.5" y="6.7" width="14.5" height="2.6" rx="1.2" fill={`url(#${eBarGrad})`} />
            <rect x="0.5" y="12.7" width="16.5" height="2.6" rx="1.2" fill={primaryTextColor} />
          </svg>
        </span>

        {/* Bottom Word: M E T R I X (Spectrum gradient per letter) */}
        <span
          className={`mt-1 inline-flex items-center font-heading font-extrabold tracking-[0.42em] ${sizing.metrix}`}
        >
          {METRIX_LETTERS.map((letter) => (
            <span key={letter.char} style={{ color: letter.color }}>
              {letter.char}
            </span>
          ))}
        </span>

        {showTagline && (
          <span
            className={`mt-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] ${
              isDark ? 'text-white/70' : 'text-[#596579]'
            }`}
          >
            Creative That Clicks. Marketing That Converts.
          </span>
        )}
      </span>
    </span>
  );
}
