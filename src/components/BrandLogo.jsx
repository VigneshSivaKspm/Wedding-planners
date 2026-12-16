import React from 'react';
import { BRAND } from '../config/brand';

export function BrandLogo({
  variant = 'light',
  size = 'header',
  showTagline = false,
  className = '',
}) {
  const heightClasses =
    size === 'footer'
      ? 'h-10 sm:h-11'
      : size === 'mobile'
      ? 'h-9'
      : 'h-9 sm:h-10 lg:h-11';

  const textColor =
    variant === 'dark' ? 'text-[#FAF8F5]' : 'text-[#392C3E]';
  const subColor =
    variant === 'dark' ? 'text-[#D8C3A1]' : 'text-[#706771]';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className={`inline-flex items-center justify-center rounded-sm shrink-0 ${
          variant === 'dark'
            ? 'bg-[#FFFEFC] px-2 py-1 shadow-xs'
            : 'bg-transparent'
        }`}
      >
        <img
          src={BRAND.localLogoPath}
          onError={(e) => {
            if (e.currentTarget.src !== BRAND.officialLogoUrl) {
              e.currentTarget.src = BRAND.officialLogoUrl;
            }
          }}
          alt="LEO Weddings official emblem"
          className={`${heightClasses} w-auto object-contain select-none`}
          decoding="async"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-lg sm:text-xl lg:text-[22px] font-semibold tracking-wide ${textColor}`}
        >
          {BRAND.businessName}
        </span>
        {showTagline && (
          <span
            className={`text-[10px] sm:text-[11px] tracking-[0.16em] uppercase mt-1 ${subColor}`}
          >
            {BRAND.tagline}
          </span>
        )}
      </div>
    </div>
  );
}
