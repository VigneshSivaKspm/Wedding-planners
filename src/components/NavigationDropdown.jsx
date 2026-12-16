import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function NavigationDropdown({ item, isActive }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((prev) => !prev)}
        className={`relative inline-flex items-center gap-1 py-2 text-[14px] font-bold tracking-[0.06em] uppercase transition-colors cursor-pointer ${
          isActive
            ? 'text-[#875363]'
            : 'text-[#392C3E] hover:text-[#875363]'
        }`}
      >
        <span>{item.label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 stroke-[1.6] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
        {isActive && (
          <span
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#875363]"
            aria-hidden="true"
          />
        )}
      </button>

      {open && (
        <div
          className="absolute left-0 top-full pt-2 z-50 w-68"
          role="menu"
          aria-label={`${item.label} submenu`}
        >
          <div className="bg-[#FFFEFC] border border-[#D8C3A1] rounded-[3px] shadow-xl py-2.5">
            {item.dropdown.map((sub) => (
              <a
                key={sub.label}
                href={sub.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-[13px] font-normal text-[#302C31] hover:bg-[#F1E0E3]/60 hover:text-[#875363] transition-colors"
              >
                {sub.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
