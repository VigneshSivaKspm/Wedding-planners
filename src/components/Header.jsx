import React, { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { BRAND } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { NavigationDropdown } from './NavigationDropdown';
import { MobileMenu } from './MobileMenu';
import { useActiveSection } from '../hooks/useActiveSection';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeSection = useActiveSection([
    'our-story',
    'planning-services',
    'portfolio',
    'moodboard-studio',
    'journal',
  ]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#D8C3A1]/75 ${
          scrolled ? 'py-2.5 shadow-sm' : 'py-3.5'
        }`}
      >
        <div className="leo-container flex items-center justify-between gap-4">
          <a
            href="#top"
            aria-label="LEO Weddings home"
            className="shrink-0 focus-visible:outline-2"
          >
            <BrandLogo variant="light" size="header" showTagline={!scrolled} />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6"
          >
            {BRAND.navigation.map((item) => {
              const isActive =
                activeSection && item.href === `#${activeSection}`;
              if (item.dropdown) {
                return (
                  <NavigationDropdown
                    key={item.id}
                    item={item}
                    isActive={isActive}
                  />
                );
              }
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-2 text-[14px] font-bold tracking-[0.06em] uppercase transition-colors ${
                    isActive
                      ? 'text-[#875363]'
                      : 'text-[#392C3E] hover:text-[#875363]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#875363]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#consultation-preview"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-[#875363] text-[#FAF8F5] hover:bg-[#392C3E] text-xs font-bold tracking-[0.08em] uppercase rounded-[3px] transition-colors whitespace-nowrap"
            >
              Let&apos;s Plan Your Wedding
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-[3px] border border-[#DED6DA] bg-[#FFFEFC] text-[#392C3E] hover:border-[#875363] cursor-pointer"
            >
              <Menu className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
