import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export function EditorialTextLink({
  children,
  href,
  onClick,
  dark = false,
  className = '',
}) {
  const color = dark
    ? 'text-[#FAF8F5] hover:text-[#D8C3A1]'
    : 'text-[#392C3E] hover:text-[#875363]';

  if (href) {
    return (
      <a href={href} className={`leo-editorial-link ${color} ${className}`}>
        <span>{children}</span>
        <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.6]" aria-hidden="true" />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`leo-editorial-link cursor-pointer bg-transparent ${color} ${className}`}
    >
      <span>{children}</span>
      <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.6]" aria-hidden="true" />
    </button>
  );
}
