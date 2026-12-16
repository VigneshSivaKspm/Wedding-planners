import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export function InformationDialog({
  open,
  onClose,
  title,
  eyebrow,
  children,
  maxWidth = 'max-w-3xl',
}) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;
    previousFocusRef.current = document.activeElement;
    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#241C2A]/75 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="leo-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className={`w-full ${maxWidth} max-h-[90vh] overflow-y-auto bg-[#FFFEFC] text-[#302C31] border border-[#D8C3A1] rounded-[12px] shadow-2xl p-6 sm:p-8 lg:p-10 relative`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#DED6DA] pb-4 mb-6">
          <div>
            {eyebrow && (
              <p className="leo-chapter-label text-[#917447] mb-1">{eyebrow}</p>
            )}
            <h3
              id="leo-dialog-title"
              className="font-display text-2xl sm:text-3xl font-medium text-[#392C3E]"
            >
              {title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-[#DED6DA] text-[#392C3E] hover:bg-[#F1E0E3] hover:border-[#875363] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}
