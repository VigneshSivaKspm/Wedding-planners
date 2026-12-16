import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { GALLERY_NOTICE } from '../data/gallery';

export function GalleryLightbox({ items, activeIndex, onClose, onNavigate }) {
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const open = activeIndex !== null && activeIndex >= 0 && items[activeIndex];

  useBodyScrollLock(Boolean(open));

  useEffect(() => {
    if (!open) return undefined;
    previousFocusRef.current = document.activeElement;
    const t = setTimeout(() => closeBtnRef.current?.focus(), 10);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onNavigate((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNavigate((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [open, activeIndex, items.length, onClose, onNavigate]);

  if (!open) return null;

  const item = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#241C2A]/95 text-[#FAF8F5] flex flex-col justify-between p-4 sm:p-6 lg:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery image preview: ${item.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#D8C3A1] font-bold">
            {activeIndex + 1} / {items.length}
          </p>
          <h3 className="font-display text-xl sm:text-2xl text-[#FAF8F5] mt-1">
            {item.title}
          </h3>
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery lightbox"
          className="inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-[#504153] text-[#FAF8F5] hover:bg-[#504153] cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
        </button>
      </div>

      <div className="flex items-center justify-between gap-3 sm:gap-6 my-auto py-4 max-h-[72vh]">
        <button
          type="button"
          onClick={() =>
            onNavigate((activeIndex - 1 + items.length) % items.length)
          }
          aria-label="Previous image"
          className="inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-[4px] border border-[#504153] bg-[#392C3E]/80 text-[#FAF8F5] hover:bg-[#875363] shrink-0 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <figure className="flex-1 flex flex-col items-center justify-center max-h-[68vh] overflow-hidden">
          <img
            src={item.src}
            alt={item.title}
            className="max-h-[62vh] w-auto max-w-full object-contain rounded-[2px] border border-[#504153]"
          />
          <figcaption className="mt-3 text-xs text-[#DED6DA] text-center">
            {item.categories.join(' · ')}
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={() => onNavigate((activeIndex + 1) % items.length)}
          aria-label="Next image"
          className="inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-[4px] border border-[#504153] bg-[#392C3E]/80 text-[#FAF8F5] hover:bg-[#875363] shrink-0 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <p className="text-center text-xs text-[#C7B9D6] max-w-2xl mx-auto">
        {GALLERY_NOTICE}
      </p>
    </div>
  );
}
