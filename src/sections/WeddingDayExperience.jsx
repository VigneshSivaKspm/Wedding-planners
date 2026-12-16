import React, { useState } from 'react';
import { Clock } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  WEDDING_DAY_CHAPTERS,
  WEDDING_DAY_DISCLAIMER,
} from '../data/weddingDayChapters';

export function WeddingDayExperience() {
  const [active, setActive] = useState(WEDDING_DAY_CHAPTERS[0]);

  return (
    <section
      id="wedding-day"
      className="leo-section bg-[#F1E0E3]/40 border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XXII — IMAGINE THE BEAUTIFUL DAY"
          title="A Thousand Little Moments. One Unforgettable Story."
        />

        {/* Horizontal Story Bar (Desktop) / Vertical List (Mobile) */}
        <div
          role="tablist"
          aria-label="Wedding day experience timeline"
          className="mt-10 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-9 gap-2"
        >
          {WEDDING_DAY_CHAPTERS.map((ch) => {
            const isSelected = active.id === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActive(ch)}
                className={`text-left p-3 rounded-[2px] border cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-[#392C3E] text-[#FAF8F5] border-[#392C3E]'
                    : 'bg-[#FFFEFC] text-[#392C3E] border-[#DED6DA] hover:border-[#875363]'
                }`}
              >
                <span
                  className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ${
                    isSelected ? 'text-[#D8C3A1]' : 'text-[#917447]'
                  }`}
                >
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  {ch.time}
                </span>
                <span className="block font-display text-sm sm:text-base mt-1 leading-tight">
                  {ch.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Wedding Day Frame */}
        <div
          className="mt-6 grid lg:grid-cols-12 gap-8 items-center bg-[#FFFEFC] border border-[#D8C3A1] p-5 sm:p-8 rounded-[2px]"
          data-aos="fade-up"
        >
          <div className="lg:col-span-7">
            <div className="leo-photo-frame aspect-[16/10]">
              <ImageWithFallback
                src={active.image}
                alt={active.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="leo-chapter-label text-[#917447]">
              Sample Time · {active.time}
            </p>
            <h3 className="font-display text-3xl sm:text-4xl text-[#392C3E]">
              {active.title}
            </h3>
            <p className="text-base text-[#302C31] leading-relaxed">
              {active.experience}
            </p>
            <div className="pt-4 border-t border-[#DED6DA]">
              <p className="text-xs font-bold uppercase tracking-wider text-[#706771]">
                General Coordination Considerations
              </p>
              <p className="mt-1.5 text-sm text-[#554E56] leading-relaxed">
                {active.consideration}
              </p>
            </div>
          </div>
        </div>

        <DemoNotice className="mt-6">{WEDDING_DAY_DISCLAIMER}</DemoNotice>
      </div>
    </section>
  );
}
