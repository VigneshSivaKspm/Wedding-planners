import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  PLANNING_TIMELINE_STAGES,
  TIMELINE_DISCLAIMER,
} from '../data/planningTimeline';

export function WeddingPlanningTimeline() {
  return (
    <section
      id="planning-timeline"
      className="leo-section bg-[#FAF8F5] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            chapter="CHAPTER XIX — ONE BEAUTIFUL STEP AT A TIME"
            title="From Your First Idea to Your Favourite Memory."
            scriptAccent="The Road to Forever"
            description="Explore an illustrative wedding planning journey showing how different planning considerations may develop over time."
          />
          <PrimaryButton href="#consultation-preview">
            Explore Your Wedding Journey
          </PrimaryButton>
        </div>

        {/* 8-Stage Anthology Timeline */}
        <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PLANNING_TIMELINE_STAGES.map((item, idx) => (
            <li
              key={item.number}
              data-aos="fade-up"
              data-aos-delay={(idx % 4) * 75}
              className="relative bg-[#FFFEFC] border border-[#DED6DA] p-5 rounded-[2px] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between border-b border-[#DED6DA] pb-3 mb-4">
                  <span className="font-display text-3xl text-[#875363]">
                    {item.number}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#917447]">
                    {item.period}
                  </span>
                </div>
                <div className="leo-photo-frame aspect-[16/10] mb-4">
                  <ImageWithFallback
                    src={item.image}
                    alt={`${item.stage} illustration`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-display text-2xl text-[#392C3E]">
                  {item.stage}
                </h3>
                <p className="mt-2 text-sm text-[#554E56] leading-relaxed">
                  {item.focus}
                </p>
              </div>
              <p className="mt-4 pt-3 border-t border-[#DED6DA] font-script text-2xl text-[#875363]">
                {item.annotation}
              </p>
            </li>
          ))}
        </ol>

        <DemoNotice className="mt-8">{TIMELINE_DISCLAIMER}</DemoNotice>
      </div>
    </section>
  );
}
