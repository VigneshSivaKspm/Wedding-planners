import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { WEDDING_CHAPTERS, CHAPTER_DISCLAIMER } from '../data/weddingChapters';

export function WeddingCelebrationChapters() {
  const [active, setActive] = useState(WEDDING_CHAPTERS[0]);

  return (
    <section
      id="celebration-chapters"
      className="leo-section bg-[#FAF8F5] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER IX — THE MOMENTS THAT MAKE THE STORY"
          title="Every Celebration Has Its Own Beautiful Chapter."
        />

        {/* Chapter Switcher Strip */}
        <div
          role="tablist"
          aria-label="Wedding celebration chapters"
          className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2"
        >
          {WEDDING_CHAPTERS.map((ch) => {
            const isSelected = active.id === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActive(ch)}
                className={`text-left p-3 rounded-[2px] border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#392C3E] text-[#FAF8F5] border-[#392C3E]'
                    : 'bg-[#FFFEFC] text-[#392C3E] border-[#DED6DA] hover:border-[#875363]'
                }`}
              >
                <span
                  className={`block text-[10px] font-bold uppercase tracking-wider ${
                    isSelected ? 'text-[#D8C3A1]' : 'text-[#917447]'
                  }`}
                >
                  {ch.chapter}
                </span>
                <span className="block font-display text-base mt-0.5 leading-tight">
                  {ch.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Chapter Display */}
        <div
          className="mt-6 grid lg:grid-cols-12 gap-8 items-center bg-[#FFFEFC] border border-[#D8C3A1] p-5 sm:p-8 rounded-[2px]"
          data-aos="fade-up"
        >
          <div className="lg:col-span-6">
            <div className="leo-photo-frame aspect-[4/3]">
              <ImageWithFallback
                src={active.image}
                alt={active.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="leo-chapter-label text-[#917447]">
                {active.chapter}
              </p>
              <h3 className="font-display text-3xl sm:text-4xl text-[#392C3E] mt-2">
                {active.title}
              </h3>
              <p className="mt-3 text-base text-[#302C31] leading-relaxed">
                {active.description}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-[#DED6DA]">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-2">
                  Sample Design Elements
                </p>
                <ul className="space-y-1 text-sm text-[#554E56]">
                  {active.designElements.map((el) => (
                    <li key={el}>&bull; {el}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-2">
                  Related Themes &amp; Notes
                </p>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {active.relatedThemes.map((rt) => (
                    <span
                      key={rt}
                      className="px-2 py-0.5 text-xs bg-[#F1E0E3] text-[#392C3E] font-bold"
                    >
                      {rt}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-[#554E56] leading-relaxed">
                  {active.considerations}
                </p>
              </div>
            </div>
          </div>
        </div>

        <DemoNotice className="mt-6">{CHAPTER_DISCLAIMER}</DemoNotice>
      </div>
    </section>
  );
}
