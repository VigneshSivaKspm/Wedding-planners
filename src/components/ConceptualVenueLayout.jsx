import React from 'react';
import { VENUE_LAYOUT_ZONES, VENUE_LAYOUT_NOTICE } from '../data/venueLayout';

export function ConceptualVenueLayout() {
  return (
    <div className="bg-[#FFFEFC] border border-[#DED6DA] p-5 sm:p-8 rounded-[2px]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-3 border-b border-[#DED6DA]">
        <h3 className="font-display text-2xl text-[#392C3E]">
          Conceptual Wedding Venue Flow
        </h3>
        <span className="text-xs uppercase tracking-[0.16em] text-[#917447] font-bold">
          Illustrative Schematic
        </span>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <svg
            viewBox="0 0 640 420"
            className="w-full h-auto bg-[#FAF8F5] border border-[#D8C3A1]/70 rounded-[2px]"
            role="img"
            aria-label="Conceptual illustration showing wedding entrance, welcome area, hospitality desk, ceremony environment, seating, reception stage, dining area and photography corner"
          >
            <rect x="20" y="20" width="600" height="380" fill="none" stroke="#D8C3A1" strokeWidth="1.2" />

            {/* 01 Guest Entrance */}
            <rect x="240" y="348" width="160" height="44" rx="2" fill="#F1E0E3" stroke="#875363" strokeWidth="1.2" />
            <text x="320" y="375" textAnchor="middle" fill="#392C3E" fontSize="12" fontWeight="700">
              01 · ENTRANCE
            </text>

            {/* 02 Welcome Area */}
            <rect x="210" y="276" width="220" height="52" rx="2" fill="#EBE1D4" stroke="#917447" strokeWidth="1.2" />
            <text x="320" y="307" textAnchor="middle" fill="#392C3E" fontSize="12" fontWeight="700">
              02 · WELCOME AREA
            </text>

            {/* 03 Hospitality Desk */}
            <rect x="44" y="276" width="144" height="52" rx="2" fill="#EEE8F4" stroke="#6C557F" strokeWidth="1.2" />
            <text x="116" y="307" textAnchor="middle" fill="#392C3E" fontSize="11" fontWeight="700">
              03 · INFO DESK
            </text>

            {/* 08 Photo Corner */}
            <rect x="452" y="276" width="144" height="52" rx="2" fill="#E5EADF" stroke="#52614B" strokeWidth="1.2" />
            <text x="524" y="307" textAnchor="middle" fill="#392C3E" fontSize="11" fontWeight="700">
              08 · PHOTO CORNER
            </text>

            {/* 05 Guest Seating */}
            <rect x="44" y="138" width="320" height="118" rx="2" fill="#FFFEFC" stroke="#DED6DA" strokeWidth="1.4" />
            <text x="204" y="202" textAnchor="middle" fill="#392C3E" fontSize="12" fontWeight="700">
              05 · GUEST SEATING
            </text>

            {/* 04 Ceremony Environment */}
            <rect x="44" y="42" width="150" height="76" rx="2" fill="#392C3E" />
            <text x="119" y="85" textAnchor="middle" fill="#FAF8F5" fontSize="11" fontWeight="700">
              04 · CEREMONY
            </text>

            {/* 06 Reception Stage */}
            <rect x="214" y="42" width="150" height="76" rx="2" fill="#875363" />
            <text x="289" y="85" textAnchor="middle" fill="#FAF8F5" fontSize="11" fontWeight="700">
              06 · STAGE
            </text>

            {/* 07 Dining Area */}
            <rect x="386" y="42" width="210" height="214" rx="2" fill="#FAF8F5" stroke="#B98591" strokeWidth="1.3" strokeDasharray="4 4" />
            <text x="491" y="152" textAnchor="middle" fill="#392C3E" fontSize="12" fontWeight="700">
              07 · DINING AREA
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5">
          <ol className="grid sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {VENUE_LAYOUT_ZONES.map((zone) => (
              <li
                key={zone.id}
                className="flex items-start gap-3 p-2.5 bg-[#FAF8F5] border border-[#DED6DA] rounded-[2px]"
              >
                <span className="font-display text-base font-semibold text-[#875363] shrink-0">
                  {zone.code}
                </span>
                <div>
                  <p className="text-sm font-bold text-[#392C3E] leading-tight">
                    {zone.label}
                  </p>
                  <p className="text-xs text-[#706771] mt-0.5">{zone.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <p className="mt-5 text-xs text-[#706771] leading-relaxed">
        {VENUE_LAYOUT_NOTICE}
      </p>
    </div>
  );
}
