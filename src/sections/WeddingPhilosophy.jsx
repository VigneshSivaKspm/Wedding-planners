import React from 'react';
import { WEDDING_PHILOSOPHY } from '../data/weddingPhilosophy';
import { ChapterLabel } from '../components/ChapterLabel';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function WeddingPhilosophy() {
  return (
    <section
      id="philosophy"
      className="relative bg-[#392C3E] text-[#FAF8F5] overflow-hidden border-b border-[#504153]"
    >
      {/* Full-Width Ambient Background Photo + Aubergine Overlay */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="/assets/images/luxury/ballroom-evening-glow.jpeg"
          alt="Warm chandelier-lit sandstone wedding gallery"
          className="w-full h-full object-cover opacity-25"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#241C2A]/85 via-[#392C3E]/88 to-[#241C2A]/95"
          aria-hidden="true"
        />
      </div>

      <div className="relative leo-container leo-section">
        <div className="max-w-4xl" data-aos="fade-up">
          <ChapterLabel dark>{WEDDING_PHILOSOPHY.chapterLabel}</ChapterLabel>
          <h2 className="leo-section-h2 text-[#FAF8F5] mt-3">
            {WEDDING_PHILOSOPHY.heading}
          </h2>
        </div>

        {/* Eight Philosophy Values */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WEDDING_PHILOSOPHY.values.map((val, idx) => (
            <div
              key={val.id}
              data-aos="fade-up"
              data-aos-delay={(idx % 4) * 75}
              className="bg-[#241C2A]/70 border border-[#504153] p-6 rounded-[2px]"
            >
              <span className="font-display text-2xl text-[#D8C3A1]">
                {val.number}
              </span>
              <h3 className="font-display text-xl text-[#FAF8F5] mt-2">
                {val.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#DED6DA] leading-relaxed">
                {val.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="mt-12 grid md:grid-cols-2 gap-6 pt-10 border-t border-[#504153]">
          <div className="bg-[#241C2A]/80 border border-[#D8C3A1]/40 p-7 rounded-[2px]">
            <p className="leo-chapter-label text-[#D8C3A1]">Our Mission</p>
            <p className="mt-3 font-display text-xl sm:text-2xl text-[#FAF8F5] leading-snug">
              {WEDDING_PHILOSOPHY.mission}
            </p>
          </div>
          <div className="bg-[#241C2A]/80 border border-[#D8C3A1]/40 p-7 rounded-[2px]">
            <p className="leo-chapter-label text-[#D8C3A1]">Our Vision</p>
            <p className="mt-3 font-display text-xl sm:text-2xl text-[#FAF8F5] leading-snug">
              {WEDDING_PHILOSOPHY.vision}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
