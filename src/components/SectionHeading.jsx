import React from 'react';
import { ChapterLabel } from './ChapterLabel';

export function SectionHeading({
  chapter,
  title,
  description,
  scriptAccent,
  tamilStatement,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignClass =
    align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl';

  return (
    <div className={`${alignClass} ${className}`}>
      {chapter && <ChapterLabel dark={dark}>{chapter}</ChapterLabel>}
      <h2
        className={`leo-section-h2 mt-3 ${
          dark ? 'text-[#FAF8F5]' : 'text-[#392C3E]'
        }`}
      >
        {title}
      </h2>
      {scriptAccent && (
        <p
          className={`leo-script-accent mt-2 ${
            dark ? 'text-[#D8C3A1]' : 'text-[#875363]'
          }`}
        >
          {scriptAccent}
        </p>
      )}
      {tamilStatement && (
        <p
          lang="ta"
          className={`leo-tamil-serif mt-3 text-base sm:text-lg ${
            dark ? 'text-[#F1E0E3]' : 'text-[#6C557F]'
          }`}
        >
          {tamilStatement}
        </p>
      )}
      {description && (
        <p
          className={`mt-5 text-base sm:text-[17px] leading-relaxed ${
            dark ? 'text-[#EAE4EC]' : 'text-[#554E56]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
