import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 750);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-11 h-11 rounded-[3px] bg-[#875363] text-[#FAF8F5] border border-[#D8C3A1]/40 shadow-md hover:bg-[#392C3E] transition-colors cursor-pointer"
    >
      <ArrowUp className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
    </button>
  );
}
