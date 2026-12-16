import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { BrandLogo } from '../components/BrandLogo';
import { BotanicalSprig } from '../components/BotanicalIllustration';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { WEDDING_STATIONERY_CONCEPTS } from '../data/weddingStationery';

export function WeddingStationery() {
  return (
    <section
      id="stationery"
      className="leo-section bg-[#F1E0E3]/45 border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XVIII — THE BEAUTY OF PERSONAL DETAILS"
          title="Your Love Story Begins Before the Wedding Day."
        />

        {/* Editorial Stationery Flat-Lay + Branded Invitation Mockup */}
        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4" data-aos="fade-right">
            <div className="leo-editorial-mat">
              <div className="leo-photo-frame aspect-[4/3]">
                <ImageWithFallback
                  src="/assets/images/stationery/wedding-invitation-suite.jpeg"
                  alt="Luxury wedding invitation suite flat-lay with silk ribbon and gold rings"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6" data-aos="fade-left">
            <div className="leo-invitation-card p-8 sm:p-12 text-center">
              <div className="flex justify-center mb-4">
                <BrandLogo variant="light" size="header" />
              </div>
              <BotanicalSprig className="w-8 h-8 text-[#917447] mx-auto mb-3" />
              <p className="text-xs uppercase tracking-[0.22em] text-[#917447] font-bold">
                Sample Invitation Suite Concept
              </p>
              <p className="font-script text-4xl sm:text-5xl text-[#875363] mt-3">
                A Celebration of Forever
              </p>
              <p className="mt-4 font-display text-lg sm:text-xl text-[#392C3E] max-w-md mx-auto leading-relaxed">
                &ldquo;Together with their families, The Couple invite you to
                celebrate a beautiful beginning.&rdquo;
              </p>
              <div className="mt-6 pt-4 border-t border-[#D8C3A1]/60 text-xs text-[#706771] uppercase tracking-[0.16em]">
                Illustrative Placeholder Wording · LEO Weddings Stationery Studio
              </div>
            </div>
          </div>
        </div>

        {/* Ten Stationery & Gifting Concepts */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {WEDDING_STATIONERY_CONCEPTS.map((item) => (
            <div
              key={item.id}
              className="bg-[#FFFEFC] border border-[#DED6DA] p-4 rounded-[2px]"
            >
              <span className="font-display text-xl text-[#875363]">
                {item.number}
              </span>
              <h3 className="font-display text-lg text-[#392C3E] mt-1">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs text-[#554E56] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
