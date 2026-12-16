import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  LUXURY_WEDDING_INSPIRATIONS,
  LUXURY_DISCLAIMER,
} from '../data/luxuryWeddingConcepts';

export function LuxuryAndRoyalWeddings() {
  const [active, setActive] = useState(LUXURY_WEDDING_INSPIRATIONS[0]);

  return (
    <section
      id="luxury-weddings"
      className="leo-section bg-[#241C2A] text-[#FAF8F5] border-b border-[#504153]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            dark
            chapter="CHAPTER VI — THE GRAND CELEBRATION"
            title="Timeless Elegance. Extraordinary Atmosphere."
            scriptAccent="Luxury is found in the harmony of every detail."
          />
        </div>

        {/* Panoramic Showcase */}
        <div
          className="mt-12 grid lg:grid-cols-12 gap-8 items-center bg-[#392C3E]/60 border border-[#504153] p-5 sm:p-8 rounded-[2px]"
          data-aos="fade-up"
        >
          <div className="lg:col-span-8">
            <div className="leo-photo-frame aspect-[16/9] border border-[#D8C3A1]/40">
              <ImageWithFallback
                src={active.image}
                alt={active.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-4 space-y-4">
            <p className="leo-chapter-label text-[#D8C3A1]">
              Royal &amp; Luxury Concept
            </p>
            <h3 className="font-display text-3xl sm:text-4xl text-[#FAF8F5]">
              {active.title}
            </h3>
            <p className="text-sm sm:text-base text-[#EAE4EC] leading-relaxed">
              {active.description}
            </p>
            <div className="h-px bg-[#D8C3A1]/30 my-4" />
            <p className="text-xs text-[#D8C3A1] uppercase tracking-[0.16em]">
              Midnight Plum · Antique Champagne · Bridal Pearl
            </p>
          </div>
        </div>

        {/* Six Luxury Concept Selectors */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {LUXURY_WEDDING_INSPIRATIONS.map((item, idx) => {
            const isSelected = active.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(item)}
                aria-pressed={isSelected}
                className={`text-left p-5 rounded-[2px] border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#392C3E] border-[#D8C3A1] text-[#FAF8F5]'
                    : 'bg-[#241C2A] border-[#504153] text-[#DED6DA] hover:border-[#D8C3A1]/60'
                }`}
              >
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D8C3A1]">
                  0{idx + 1}
                </span>
                <h4 className="font-display text-xl text-[#FAF8F5] mt-1">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-[#DED6DA] leading-relaxed">
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>

        <DemoNotice dark className="mt-8">
          {LUXURY_DISCLAIMER}
        </DemoNotice>
      </div>
    </section>
  );
}
