import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  VENUE_CATEGORIES,
  VENUE_CONSIDERATION_DIRECTORY,
  VENUE_DISCLAIMER,
} from '../data/venueCategories';

export function WeddingVenueExplorer({ onSelectConsultation }) {
  const [selected, setSelected] = useState(VENUE_CATEGORIES[0]);

  return (
    <section
      id="venue-explorer"
      className="leo-section bg-[#EBE1D4]/55 border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XIV — THE PLACE WHERE FOREVER BEGINS"
          title="Find a Setting Worth Remembering."
        />

        {/* Eight Venue Category Tabs */}
        <div className="mt-10 flex flex-wrap gap-2">
          {VENUE_CATEGORIES.map((v) => {
            const isSelected = selected.id === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelected(v)}
                aria-pressed={isSelected}
                className={`min-h-[42px] px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-[2px] border cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-[#392C3E] text-[#FAF8F5] border-[#392C3E]'
                    : 'bg-[#FFFEFC] text-[#392C3E] border-[#DED6DA] hover:border-[#875363]'
                }`}
              >
                {v.name}
              </button>
            );
          })}
        </div>

        {/* Active Venue Explorer Card */}
        <div
          className="mt-6 grid lg:grid-cols-12 gap-8 bg-[#FFFEFC] border border-[#D8C3A1] p-5 sm:p-8 rounded-[2px]"
          data-aos="fade-up"
        >
          <div className="lg:col-span-7">
            <div className="leo-photo-frame aspect-[16/10]">
              <ImageWithFallback
                src={selected.image}
                alt={selected.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#917447]">
                <Building2 className="w-4 h-4" aria-hidden="true" />
                Venue Atmosphere Category
              </p>
              <h3 className="font-display text-3xl text-[#392C3E] mt-2">
                {selected.name}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#302C31]">
                {selected.atmosphere}
              </p>

              <div className="mt-5 pt-4 border-t border-[#DED6DA]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#706771] mb-2">
                  Suitable Wedding Themes
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selected.suitableThemes.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs bg-[#F1E0E3] text-[#392C3E] font-bold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#706771] mb-1">
                  General Planning Considerations
                </p>
                <p className="text-sm text-[#554E56] leading-relaxed">
                  {selected.considerations}
                </p>
              </div>
            </div>

            <PrimaryButton
              onClick={() =>
                onSelectConsultation?.({ venueCategory: selected.name })
              }
            >
              Preview Venue in Consultation
            </PrimaryButton>
          </div>
        </div>

        {/* Venue Consideration Directory */}
        <div className="mt-8 bg-[#FFFEFC] border border-[#DED6DA] p-6 sm:p-8 rounded-[2px]">
          <h4 className="font-display text-2xl text-[#392C3E] mb-4">
            Venue Consideration Directory
          </h4>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-sm text-[#302C31]">
            {VENUE_CONSIDERATION_DIRECTORY.map((item, idx) => (
              <li
                key={item}
                className="flex items-start gap-2 p-2.5 bg-[#FAF8F5] border border-[#DED6DA]"
              >
                <span className="text-xs font-bold text-[#875363]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-xs sm:text-sm font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <DemoNotice className="mt-6">{VENUE_DISCLAIMER}</DemoNotice>
      </div>
    </section>
  );
}
