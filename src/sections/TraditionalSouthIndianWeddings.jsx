import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  TRADITIONAL_WEDDING_INSPIRATIONS,
  TRADITIONAL_DISCLAIMER,
} from '../data/traditionalWeddingConcepts';

export function TraditionalSouthIndianWeddings({ onSelectConsultation }) {
  const [selected, setSelected] = useState(TRADITIONAL_WEDDING_INSPIRATIONS[0]);

  return (
    <section
      id="traditional-weddings"
      className="leo-section bg-[#EBE1D4]/45 border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER V — ROOTED IN TRADITION"
          title="Where Timeless Traditions Meet Beautiful Beginnings."
          tamilStatement="பாரம்பரியத்தின் அழகில், புதிய வாழ்க்கையின் தொடக்கம்."
          description="Explore wedding concepts inspired by the richness of South Indian traditions, meaningful family gatherings, beautiful ceremonial environments and thoughtful cultural expression."
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Cultural Showcase Image */}
          <div className="lg:col-span-6" data-aos="fade-right">
            <div className="bg-[#FFFEFC] border border-[#D8C3A1] p-4 rounded-[2px]">
              <div className="leo-photo-frame aspect-[4/3]">
                <ImageWithFallback
                  src={selected.image}
                  alt={selected.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-5 pt-4 border-t border-[#DED6DA]">
                <p className="text-xs uppercase tracking-[0.16em] text-[#AF7464] font-bold">
                  {selected.subtitle}
                </p>
                <h3 className="font-display text-3xl text-[#392C3E] mt-1">
                  {selected.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#302C31] leading-relaxed">
                  {selected.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {selected.highlights.map((h) => (
                    <li
                      key={h}
                      className="px-3 py-1 text-xs bg-[#FAF8F5] border border-[#D8C3A1] text-[#392C3E] font-bold rounded-[2px]"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Six Traditional Wedding Inspirations Selector */}
          <div className="lg:col-span-6 space-y-3" data-aos="fade-left">
            {TRADITIONAL_WEDDING_INSPIRATIONS.map((item, idx) => {
              const isSelected = selected.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item)}
                  aria-pressed={isSelected}
                  className={`w-full text-left p-5 rounded-[2px] border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#392C3E] text-[#FAF8F5] border-[#392C3E]'
                      : 'bg-[#FFFEFC] text-[#302C31] border-[#DED6DA] hover:border-[#AF7464]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="font-display text-xl sm:text-2xl">
                      0{idx + 1}. {item.title}
                    </h4>
                    <span
                      className={`text-[11px] uppercase tracking-wider font-bold shrink-0 ${
                        isSelected ? 'text-[#D8C3A1]' : 'text-[#AF7464]'
                      }`}
                    >
                      {item.subtitle}
                    </span>
                  </div>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isSelected ? 'text-[#EAE4EC]' : 'text-[#554E56]'
                    }`}
                  >
                    {item.description}
                  </p>
                </button>
              );
            })}

            <div className="pt-4">
              <PrimaryButton
                onClick={() =>
                  onSelectConsultation?.({
                    weddingStyle: 'Traditional South Indian',
                    themeId: 'traditional-jasmine',
                  })
                }
              >
                Explore Traditional Wedding Concepts
              </PrimaryButton>
            </div>
          </div>
        </div>

        <DemoNotice className="mt-8">{TRADITIONAL_DISCLAIMER}</DemoNotice>
      </div>
    </section>
  );
}
