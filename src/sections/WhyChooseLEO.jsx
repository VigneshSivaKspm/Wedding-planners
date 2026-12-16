import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import {
  WEDDING_DIFFERENTIATORS,
  DEMONSTRATION_HIGHLIGHTS,
} from '../data/weddingDifferentiators';

export function WhyChooseLEO() {
  return (
    <section
      id="why-leo"
      className="leo-section bg-[#392C3E] text-[#FAF8F5] border-b border-[#504153]"
    >
      <div className="leo-container">
        <SectionHeading
          dark
          chapter="CHAPTER XXVI — THE LEO WEDDINGS APPROACH"
          title="Because Your Wedding Deserves Its Own Story."
        />

        {/* Demonstration Content Highlights */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {DEMONSTRATION_HIGHLIGHTS.map((item) => (
            <div
              key={item.description}
              className="bg-[#241C2A] border border-[#D8C3A1]/40 p-5 text-center rounded-[2px]"
            >
              <p className="font-display text-4xl sm:text-5xl text-[#D8C3A1]">
                {item.figure}
              </p>
              <p className="mt-2 text-xs text-[#EAE4EC] leading-snug">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-3 text-xs text-[#C7B9D6]">
          These figures describe the actual content modules included in this demonstration website, not real business achievements.
        </p>

        {/* Ten Illustrative Differentiators */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {WEDDING_DIFFERENTIATORS.map((diff, idx) => (
            <div
              key={diff.number}
              data-aos="fade-up"
              data-aos-delay={(idx % 5) * 60}
              className="bg-[#241C2A]/75 border border-[#504153] p-5 rounded-[2px]"
            >
              <span className="font-display text-2xl text-[#D8C3A1]">
                {diff.number}
              </span>
              <h3 className="font-display text-lg text-[#FAF8F5] mt-1.5">
                {diff.title}
              </h3>
              <p className="mt-2 text-xs text-[#DED6DA] leading-relaxed">
                {diff.description}
              </p>
            </div>
          ))}
        </div>

        <DemoNotice dark className="mt-8">
          Differentiators describe design and planning concepts showcased in this demonstration site only. No completed wedding counts, experience years, awards or vendor rankings are claimed.
        </DemoNotice>
      </div>
    </section>
  );
}
