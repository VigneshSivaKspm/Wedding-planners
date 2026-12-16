import React from 'react';

export function BotanicalSprig({ className = 'w-8 h-8 text-[#917447]' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 56C32 39 32 23 32 8"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M32 42C24 40 18 35 16 28C23 29 29 33 32 42Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M32 34C40 32 46 27 48 20C41 21 35 25 32 34Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M32 22C26 20 22 15 21 10C26 11 30 15 32 22Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="7" r="2" fill="currentColor" />
    </svg>
  );
}

export function FloralDivider({ dark = false, className = '' }) {
  const strokeColor = dark ? 'text-[#D8C3A1]' : 'text-[#917447]';
  const lineBg = dark ? 'bg-[#D8C3A1]/40' : 'bg-[#D8C3A1]';

  return (
    <div
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px flex-1 max-w-[120px] ${lineBg}`} />
      <svg
        viewBox="0 0 80 24"
        fill="none"
        className={`w-16 h-5 ${strokeColor}`}
      >
        <path
          d="M4 12H28M52 12H76"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M40 4C42.5 8 45.5 10 49 12C45.5 14 42.5 16 40 20C37.5 16 34.5 14 31 12C34.5 10 37.5 8 40 4Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <circle cx="40" cy="12" r="2" fill="currentColor" />
      </svg>
      <span className={`h-px flex-1 max-w-[120px] ${lineBg}`} />
    </div>
  );
}

export function ArchOrnament({ className = 'w-12 h-14 text-[#D8C3A1]' }) {
  return (
    <svg
      viewBox="0 0 80 96"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 90V38C12 22.536 24.536 10 40 10C55.464 10 68 22.536 68 38V90"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M20 90V40C20 28.954 28.954 20 40 20C51.046 20 60 28.954 60 40V90"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="2 3"
      />
      <circle cx="40" cy="10" r="2.5" fill="currentColor" />
    </svg>
  );
}
