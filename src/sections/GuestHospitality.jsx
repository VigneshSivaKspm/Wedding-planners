import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ConceptualVenueLayout } from '../components/ConceptualVenueLayout';
import { HOSPITALITY_FEATURES } from '../data/hospitalityFeatures';

export function GuestHospitality() {
  return (
    <section
      id="guest-hospitality"
      className="leo-section bg-[#FAF8F5] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XVII — THOUGHTFUL EXPERIENCES FOR EVERY GUEST"
          title="Beautiful Celebrations Make Everyone Feel Welcome."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {HOSPITALITY_FEATURES.map((item, idx) => (
            <div
              key={item.number}
              data-aos="fade-up"
              data-aos-delay={(idx % 5) * 60}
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

        <div className="mt-10" data-aos="fade-up">
          <ConceptualVenueLayout />
        </div>
      </div>
    </section>
  );
}
