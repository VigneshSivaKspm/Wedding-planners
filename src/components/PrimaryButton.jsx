import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export function PrimaryButton({
  children,
  href,
  onClick,
  variant = 'primary',
  type = 'button',
  className = '',
  showArrow = true,
  ...rest
}) {
  const base =
    'group inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 py-3.5 text-sm font-bold tracking-[0.08em] uppercase transition-all duration-300 rounded-[3px] cursor-pointer';

  const variants = {
    primary:
      'bg-[#875363] text-[#FAF8F5] hover:bg-[#392C3E] border border-transparent',
    secondary:
      'bg-transparent text-[#392C3E] border border-[#392C3E]/40 hover:border-[#875363] hover:text-[#875363] hover:bg-[#F1E0E3]/40',
    darkSection:
      'bg-[#FAF8F5] text-[#241C2A] hover:bg-[#F1E0E3] border border-transparent',
    darkOutline:
      'bg-transparent text-[#FAF8F5] border border-[#D8C3A1]/60 hover:bg-[#FAF8F5]/10 hover:border-[#FAF8F5]',
  };

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          className="w-4 h-4 stroke-[1.6] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      {content}
    </button>
  );
}
