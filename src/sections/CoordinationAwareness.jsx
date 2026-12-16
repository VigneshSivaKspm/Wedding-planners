import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { COORDINATION_CONSIDERATIONS } from '../data/coordinationConsiderations';

export function CoordinationAwareness() {
  return (
    <section
      id="coordination-awareness"
      className="leo-section bg-[#EEE8F4]/70 border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XXIV — THOUGHTFUL PLANNING BEYOND THE BEAUTY"
          title="Beautiful Experiences Need Careful Consideration."
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 leo-editorial-mat" data-aos="fade-right">
            <div className="leo-photo-frame aspect-[4/5]">
              <ImageWithFallback
                src="/assets/images/mandap/outdoor-wedding-mandap.jpeg"
                alt="Outdoor wedding mandap carefully positioned beneath mature garden trees"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-[#706771]">
              Thoughtful outdoor arrangements consider shade, weather alternatives, access paths, and structural assessment.
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4" data-aos="fade-left">
            {COORDINATION_CONSIDERATIONS.map((item) => (
              <div
                key={item.number}
                className="bg-[#FFFEFC] border border-[#DED6DA] p-4 rounded-[2px] flex items-start gap-3"
              >
                <CheckCircle2
                  className="w-4 h-4 text-[#6C557F] shrink-0 mt-1 stroke-[1.5]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#917447]">
                    {item.number}
                  </p>
                  <h3 className="font-display text-lg text-[#392C3E]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#554E56] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <DemoNotice className="mt-8">
          LEO Weddings does not claim guaranteed event safety, verified emergency response capability or complete risk elimination. Actual venue safety, structural installations, electrical work and emergency arrangements must be handled by appropriate qualified professionals.
        </DemoNotice>
      </div>
    </section>
  );
}
