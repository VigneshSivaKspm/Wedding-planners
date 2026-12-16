import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { BRAND } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { BotanicalSprig } from './BotanicalIllustration';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export function MobileMenu({ open, onClose }) {
  const [expandedId, setExpandedId] = useState(null);
  const closeBtnRef = useRef(null);
  const panelRef = useRef(null);

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;
    const t = setTimeout(() => closeBtnRef.current?.focus(), 20);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      className="fixed inset-0 z-50 bg-[#392C3E] text-[#FAF8F5] flex flex-col overflow-y-auto"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#504153]">
        <BrandLogo variant="dark" size="mobile" />
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex items-center justify-center w-11 h-11 rounded-[3px] border border-[#504153] text-[#FAF8F5] hover:bg-[#504153] cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
        </button>
      </div>

      <div className="px-6 py-8 flex-1 flex flex-col justify-between gap-8">
        <nav aria-label="Mobile primary navigation" className="space-y-4">
          {BRAND.navigation.map((item) => {
            const hasDropdown = Array.isArray(item.dropdown);
            const isExpanded = expandedId === item.id;
            return (
              <div key={item.id} className="border-b border-[#504153]/70 pb-4">
                {hasDropdown ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedId(isExpanded ? null : item.id)
                      }
                      className="w-full flex items-center justify-between py-2 font-display text-2xl text-[#FAF8F5] text-left cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#D8C3A1] transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isExpanded && (
                      <div className="mt-2 pl-4 space-y-2 border-l border-[#D8C3A1]/40">
                        {item.dropdown.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            onClick={onClose}
                            className="block py-1.5 text-base text-[#EAE4EC] hover:text-[#D8C3A1]"
                          >
                            {sub.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <a
                    href={item.href}
                    onClick={onClose}
                    className="block py-2 font-display text-2xl text-[#FAF8F5] hover:text-[#D8C3A1]"
                  >
                    {item.label}
                  </a>
                )}
              </div>
            );
          })}
        </nav>

        <div className="space-y-5 pt-4 border-t border-[#504153]">
          <div className="flex items-center gap-3 text-[#D8C3A1]">
            <BotanicalSprig className="w-7 h-7" />
            <p className="font-script text-2xl text-[#FAF8F5]">
              {BRAND.tagline}
            </p>
          </div>
          <a
            href="#consultation-preview"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center min-h-[54px] px-6 py-3.5 bg-[#FAF8F5] text-[#241C2A] font-bold text-sm tracking-[0.08em] uppercase rounded-[3px]"
          >
            Let&apos;s Plan Your Wedding
          </a>
        </div>
      </div>
    </div>
  );
}
