import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  INTIMATE_WEDDING_CONCEPTS,
  INTIMATE_NOTE,
} from '../data/intimateWeddingConcepts';

export function IntimateWeddings() {
  return (
    <section
      id="intimate-weddings"
      className="leo-section bg-[#E5EADF] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER VIII — BEAUTY IN SIMPLICITY"
          title="Smaller Celebrations. Just as Meaningful."
          scriptAccent="Quiet luxury & intentional moments"
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {INTIMATE_WEDDING_CONCEPTS.map((item, idx) => (
            <article
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 80}
              className="bg-[#FFFEFC] border border-[#DED6DA] p-5 rounded-[2px]"
            >
              <div className="leo-photo-frame aspect-[4/3] mb-4">
                <ImageWithFallback
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#52614B]">
                Concept 0{idx + 1}
              </p>
              <h3 className="font-display text-2xl text-[#392C3E] mt-1.5">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#554E56] leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <DemoNotice className="mt-10">{INTIMATE_NOTE}</DemoNotice>
      </div>
    </section>
  );
}
