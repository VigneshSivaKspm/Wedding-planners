import React from 'react';

export function ChapterLabel({ children, dark = false, className = '' }) {
  return (
    <p
      className={`leo-chapter-label ${
        dark ? 'text-[#D8C3A1]' : 'text-[#917447]'
      } ${className}`}
    >
      {children}
    </p>
  );
}
