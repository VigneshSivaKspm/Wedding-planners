import React from 'react';
import { Camera, Video, Music } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  PHOTOGRAPHY_CONCEPTS,
  CINEMATOGRAPHY_CONCEPTS,
} from '../data/photographyConcepts';
import {
  ENTERTAINMENT_CONCEPTS,
  MEDIA_ENTERTAINMENT_DISCLAIMER,
} from '../data/entertainmentConcepts';

export function PhotographyAndEntertainment() {
  return (
    <section
      id="photography-entertainment"
      className="leo-section bg-[#392C3E] text-[#FAF8F5] border-b border-[#504153]"
    >
      <div className="leo-container">
        <SectionHeading
          dark
          chapter="CHAPTER XVI — MEMORIES, MUSIC AND MEANINGFUL MOMENTS"
          title="Make Every Moment Worth Remembering."
        />

        <div className="mt-12 grid lg:grid-cols-3 gap-7">
          {/* Photography Composition */}
          <article
            data-aos="fade-up"
            className="bg-[#241C2A] border border-[#504153] p-5 rounded-[2px] flex flex-col justify-between"
          >
            <div>
              <div className="leo-photo-frame aspect-[4/3] mb-5">
                <ImageWithFallback
                  src="/assets/images/arch/couple-under-arch.jpeg"
                  alt="Fine-art couple portrait beneath floral wedding arch"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#D8C3A1]">
                <Camera className="w-4 h-4" aria-hidden="true" />
                Photography Coordination Concepts
              </p>
              <h3 className="font-display text-2xl text-[#FAF8F5] mt-2">
                Fine-Art &amp; Documentary Frames
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#DED6DA]">
                {PHOTOGRAPHY_CONCEPTS.map((c) => (
                  <li key={c} className="border-b border-[#504153]/60 pb-1.5">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Cinematography Composition */}
          <article
            data-aos="fade-up"
            data-aos-delay="90"
            className="bg-[#241C2A] border border-[#504153] p-5 rounded-[2px] flex flex-col justify-between"
          >
            <div>
              <div className="leo-photo-frame aspect-[4/3] mb-5">
                <ImageWithFallback
                  src="/assets/images/arch/lights-floral-arch.jpeg"
                  alt="Couple beneath warm glowing fairy lights evoking wedding cinema"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#D8C3A1]">
                <Video className="w-4 h-4" aria-hidden="true" />
                Cinematography Coordination Concepts
              </p>
              <h3 className="font-display text-2xl text-[#FAF8F5] mt-2">
                Heirloom Moving Stories
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#DED6DA]">
                {CINEMATOGRAPHY_CONCEPTS.map((c) => (
                  <li key={c} className="border-b border-[#504153]/60 pb-1.5">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Entertainment Composition */}
          <article
            data-aos="fade-up"
            data-aos-delay="180"
            className="bg-[#241C2A] border border-[#504153] p-5 rounded-[2px] flex flex-col justify-between"
          >
            <div>
              <div className="leo-photo-frame aspect-[4/3] mb-5">
                <ImageWithFallback
                  src="/assets/images/stages/grand-wedding-stage.jpeg"
                  alt="Illuminated reception entertainment stage and floral setting"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#D8C3A1]">
                <Music className="w-4 h-4" aria-hidden="true" />
                Entertainment Coordination Concepts
              </p>
              <h3 className="font-display text-2xl text-[#FAF8F5] mt-2">
                Classical, Sangeet &amp; Evening Sound
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#DED6DA]">
                {ENTERTAINMENT_CONCEPTS.map((c) => (
                  <li key={c} className="border-b border-[#504153]/60 pb-1.5">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        <DemoNotice dark className="mt-8">
          {MEDIA_ENTERTAINMENT_DISCLAIMER}
        </DemoNotice>
      </div>
    </section>
  );
}
