import React from 'react';
import { ShieldCheck } from 'lucide-react';

export function DemoNotice({ children, dark = false, className = '' }) {
  return (
    <div
      role="note"
      className={`flex items-start gap-3 px-4 py-3 text-xs sm:text-[13px] leading-relaxed rounded-[3px] border ${
        dark
          ? 'bg-[#241C2A]/75 border-[#504153] text-[#E6DCE8]'
          : 'bg-[#FFFEFC] border-[#DED6DA] text-[#5F5760]'
      } ${className}`}
    >
      <ShieldCheck
        className={`w-4 h-4 shrink-0 mt-0.5 stroke-[1.5] ${
          dark ? 'text-[#D8C3A1]' : 'text-[#917447]'
        }`}
        aria-hidden="true"
      />
      <span>{children}</span>
    </div>
  );
}
