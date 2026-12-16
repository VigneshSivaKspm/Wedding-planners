import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { BotanicalSprig } from '../components/BotanicalIllustration';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { COUPLE_PERSPECTIVES } from '../data/couplePerspectives';

export function CouplePerspectives() {
  const [index, setIndex] = useState(0);
  const current = COUPLE_PERSPECTIVES[index];

  const handlePrev = () => {
    setIndex((i) => (i - 1 + COUPLE_PERSPECTIVES.length) % COUPLE_PERSPECTIVES.length);
  };

  const handleNext = () => {
    setIndex((i) => (i + 1) % COUPLE_PERSPECTIVES.length);
  };

  return (
    <section
      id="couple-perspectives"
      className="leo-section bg-[#F1E0E3] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XXIX — WHAT BEAUTIFUL CELEBRATIONS MEAN"
          title="Every Couple Has a Different Dream."
          description="The following fictional perspectives illustrate the experiences couples and families may value when exploring wedding planning services."
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-center bg-[#FFFEFC] border border-[#D8C3A1] p-6 sm:p-10 rounded-[2px]">
          <div className="lg:col-span-5">
            <div className="leo-photo-frame aspect-[4/3]">
              <ImageWithFallback
                src="/assets/images/stationery/wedding-stationery-flatlay.jpeg"
                alt="Wedding rings and detail photography representing couple keepsakes"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-[11px] text-[#706771]">
              Representative floral and ring keepsake detail (not associated with fictional couple quotations).
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6" aria-live="polite">
            <div className="flex items-center justify-between">
              <BotanicalSprig className="w-8 h-8 text-[#917447]" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#917447]">
                Perspective 0{index + 1} of 0{COUPLE_PERSPECTIVES.length}
              </span>
            </div>

            <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#392C3E] leading-snug">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="pt-2">
              <p className="font-script text-3xl text-[#875363]">
                — {current.attribution}
              </p>
              <p className="text-xs uppercase tracking-[0.16em] text-[#706771] font-bold mt-1">
                {current.context} · Fictional Demonstration Content
              </p>
            </div>

            <div className="pt-4 border-t border-[#DED6DA] flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous fictional perspective"
                className="inline-flex items-center justify-center w-11 h-11 rounded-[3px] border border-[#DED6DA] text-[#392C3E] hover:bg-[#F1E0E3] hover:border-[#875363] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next fictional perspective"
                className="inline-flex items-center justify-center w-11 h-11 rounded-[3px] border border-[#DED6DA] text-[#392C3E] hover:bg-[#F1E0E3] hover:border-[#875363] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <DemoNotice className="mt-6">
          All perspectives above are fictional demonstration statements created to reflect couple planning priorities, not real client reviews or verified endorsements.
        </DemoNotice>
      </div>
    </section>
  );
}
