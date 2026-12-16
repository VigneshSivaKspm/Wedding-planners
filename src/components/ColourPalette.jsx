import React from 'react';

export function ColourPalette({ swatches = [], compact = false }) {
  return (
    <ul
      className={`grid ${
        compact ? 'grid-cols-2 sm:grid-cols-4 gap-2' : 'grid-cols-2 sm:grid-cols-4 gap-3'
      }`}
      aria-label="Wedding colour palette swatches"
    >
      {swatches.map((swatch) => (
        <li
          key={`${swatch.hex}-${swatch.name}`}
          className="leo-swatch-chip flex flex-col border border-[#DED6DA] bg-[#FFFEFC] p-1.5 rounded-[2px]"
        >
          <span
            className={`w-full ${compact ? 'h-8' : 'h-11'} rounded-[1px] border border-black/10`}
            style={{ backgroundColor: swatch.hex }}
            aria-hidden="true"
          />
          <span className="mt-1.5 text-[11px] font-bold text-[#302C31] leading-tight">
            {swatch.name}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-[#706771]">
            {swatch.hex}
          </span>
        </li>
      ))}
    </ul>
  );
}
