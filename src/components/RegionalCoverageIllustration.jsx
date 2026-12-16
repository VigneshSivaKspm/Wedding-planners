import React from 'react';

export function RegionalCoverageIllustration() {
  return (
    <div className="bg-[#FFFEFC] border border-[#D8C3A1]/80 p-6 sm:p-8 rounded-[2px]">
      <div className="flex items-center justify-between border-b border-[#DED6DA] pb-3 mb-5">
        <span className="leo-chapter-label text-[#917447]">
          Illustrative Travel Atlas
        </span>
        <span className="font-script text-xl text-[#875363]">
          Tamil Nadu &amp; Destination India
        </span>
      </div>

      <svg
        viewBox="0 0 560 400"
        className="w-full h-auto bg-[#FAF8F5] border border-[#DED6DA] rounded-[2px]"
        role="img"
        aria-label="Schematic travel atlas illustration highlighting Tamil Nadu cities and Indian wedding destination regions"
      >
        {/* Subtle latitude / longitude grid */}
        <g stroke="#DED6DA" strokeWidth="0.7" opacity="0.6">
          <line x1="0" y1="100" x2="560" y2="100" />
          <line x1="0" y1="200" x2="560" y2="200" />
          <line x1="0" y1="300" x2="560" y2="300" />
          <line x1="140" y1="0" x2="140" y2="400" />
          <line x1="280" y1="0" x2="280" y2="400" />
          <line x1="420" y1="0" x2="420" y2="400" />
        </g>

        {/* Stylised Indian Peninsula Schematic Outline */}
        <path
          d="M170 40 L260 55 L320 135 L355 215 L315 295 L255 372 L215 340 L185 255 L145 170 L130 95 Z"
          fill="#EBE1D4"
          stroke="#917447"
          strokeWidth="1.4"
        />

        {/* Tamil Nadu Highlight Zone */}
        <path
          d="M235 268 L298 262 L294 316 L255 370 L234 330 Z"
          fill="#F1E0E3"
          stroke="#875363"
          strokeWidth="1.4"
        />

        {/* Illustrative Connecting Arcs */}
        <path
          d="M250 302 Q190 190 175 82"
          fill="none"
          stroke="#875363"
          strokeWidth="1.1"
          strokeDasharray="4 4"
        />
        <path
          d="M250 302 Q170 255 174 228"
          fill="none"
          stroke="#875363"
          strokeWidth="1.1"
          strokeDasharray="4 4"
        />

        {/* Destination Markers */}
        <g>
          <circle cx="176" cy="82" r="5" fill="#392C3E" />
          <text x="188" y="86" fill="#392C3E" fontSize="11" fontWeight="700">
            Rajasthan
          </text>

          <circle cx="174" cy="228" r="5" fill="#392C3E" />
          <text x="122" y="232" fill="#392C3E" fontSize="11" fontWeight="700">
            Goa
          </text>

          <circle cx="218" cy="264" r="5" fill="#392C3E" />
          <text x="148" y="268" fill="#392C3E" fontSize="11" fontWeight="700">
            Karnataka
          </text>

          <circle cx="222" cy="336" r="5" fill="#392C3E" />
          <text x="168" y="342" fill="#392C3E" fontSize="11" fontWeight="700">
            Kerala
          </text>

          <circle cx="295" cy="285" r="4.5" fill="#875363" />
          <text x="307" y="289" fill="#392C3E" fontSize="11" fontWeight="700">
            Puducherry
          </text>

          <circle cx="250" cy="302" r="6" fill="#875363" />
          <text x="295" y="316" fill="#875363" fontSize="12" fontWeight="700">
            Tamil Nadu Studio Focus
          </text>
        </g>

        {/* Compass Rose */}
        <g transform="translate(490 68)" stroke="#917447" strokeWidth="1.1" fill="none">
          <circle cx="0" cy="0" r="22" />
          <path d="M0 -18 L4 0 L0 18 L-4 0 Z" fill="#D8C3A1" />
          <text x="0" y="-27" textAnchor="middle" fill="#917447" fontSize="10" fontWeight="700" stroke="none">
            N
          </text>
        </g>
      </svg>
    </div>
  );
}
