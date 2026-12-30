import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
  fetchHigh?: boolean;
  sizes?: string;
  fallbackLabel?: string;
}

const INTRINSIC_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/src/assets/images/hero_agency_studio_1796299911678.jpg': { width: 1376, height: 768 },
  '/src/assets/images/work_real_estate_luxury_1796299910629.jpg': { width: 1200, height: 896 },
  '/src/assets/images/work_wedding_venue_decor_1796299912455.jpg': { width: 1200, height: 896 },
  '/src/assets/images/work_private_theatre_lounge_1796299912665.jpg': { width: 1200, height: 896 },
  '/src/assets/images/work_d2c_skincare_product_1796299913632.jpg': { width: 1200, height: 896 },
  '/src/assets/images/work_b2b_industrial_facility_1796299915332.jpg': { width: 1200, height: 896 },
};

export default function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
  fetchHigh,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px',
  fallbackLabel,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);
  const dims = INTRINSIC_DIMENSIONS[src];
  const isHighPriority = fetchHigh ?? priority;
  const webpBase = dims && src.endsWith('.jpg') ? src.replace(/\.jpg$/, '') : null;

  return (
    <div
      className={`relative overflow-hidden bg-[#F5F8FC] border border-[#E7ECF2] ${aspectClass} ${className}`}
    >
      {!failed ? (
        <picture>
          {webpBase && (
            <source
              srcSet={`${webpBase}-640.webp 640w, ${webpBase}.webp 1200w`}
              sizes={sizes}
              type="image/webp"
            />
          )}
          <img
            src={src}
            alt={alt}
            width={dims?.width}
            height={dims?.height}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            decoding={isHighPriority ? 'sync' : 'async'}
            fetchPriority={isHighPriority ? 'high' : undefined}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </picture>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F5F8FC] via-white to-[#E7ECF2] p-6 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E7ECF2] bg-white text-[#168DDA]">
            <ImageIcon className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="max-w-xs text-sm font-medium text-[#101D35]">
            {fallbackLabel || alt}
          </p>
        </div>
      )}
    </div>
  );
}
