import React from 'react';

export function CategoryTabs({
  categories = [],
  active,
  onChange,
  label = 'Filter categories',
  dark = false,
}) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="flex flex-wrap gap-2"
    >
      {categories.map((cat) => {
        const isSelected = active === cat;
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onChange(cat)}
            className={`min-h-[40px] px-4 py-2 text-xs sm:text-[13px] font-bold tracking-[0.06em] uppercase rounded-[2px] border transition-colors cursor-pointer ${
              isSelected
                ? 'bg-[#875363] text-[#FAF8F5] border-[#875363]'
                : dark
                ? 'bg-transparent text-[#EAE4EC] border-[#504153] hover:border-[#D8C3A1]'
                : 'bg-[#FFFEFC] text-[#392C3E] border-[#DED6DA] hover:border-[#875363] hover:text-[#875363]'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
