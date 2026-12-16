import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  BRIDAL_GROOM_EXPERIENCES,
  BRIDAL_GROOM_DISCLAIMER,
} from '../data/bridalAndGroomExperiences';

export function BridalAndGroomExperience() {
  return (
    <section
      id="bridal-groom-experience"
      className="leo-section bg-[#FAF8F5] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XV — CELEBRATING YOUR INDIVIDUAL STYLE"
          title="Every Moment Before Forever Matters."
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-center">
          {/* Editorial Bridal & Groom Visual Pair */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4" data-aos="fade-right">
            <figure className="leo-editorial-mat">
              <div className="leo-photo-frame aspect-[3/4]">
                <ImageWithFallback
                  src="/assets/images/traditional/traditional-bride-jewelry.jpeg"
                  alt="Indian bride in silk and heirloom gold jewellery during ceremony preparation"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2 text-[11px] uppercase tracking-wider text-[#706771]">
                Bridal Styling &amp; Jewellery Harmony
              </figcaption>
            </figure>
            <figure className="leo-editorial-mat mt-8">
              <div className="leo-photo-frame aspect-[3/4]">
                <ImageWithFallback
                  src="/assets/images/groom/indian-groom-attire.jpeg"
                  alt="Groom in embroidered ivory sherwani and layered pearl necklace"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2 text-[11px] uppercase tracking-wider text-[#706771]">
                Groom Attire Coordination
              </figcaption>
            </figure>
          </div>

          {/* Eight Coordination Areas */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4" data-aos="fade-left">
            {BRIDAL_GROOM_EXPERIENCES.map((item) => (
              <div
                key={item.number}
                className="bg-[#FFFEFC] border border-[#DED6DA] p-5 rounded-[2px]"
              >
                <span className="font-display text-xl text-[#875363]">
                  {item.number}
                </span>
                <h3 className="font-display text-xl text-[#392C3E] mt-1">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#554E56] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <DemoNotice className="mt-8">{BRIDAL_GROOM_DISCLAIMER}</DemoNotice>
      </div>
    </section>
  );
}
