import React from 'react';
import { Flower2 } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DECOR_AREAS } from '../data/decorConcepts';
import { FLORAL_INGREDIENT_LIBRARY } from '../data/floralStyles';

export function FloralStylingAndDecor() {
  return (
    <section
      id="floral-decor"
      className="leo-section bg-[#FAF8F5] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XIII — THE LANGUAGE OF FLOWERS"
          title="Every Flower. Every Texture. Every Beautiful Detail."
          scriptAccent="Botanical artistry & sculpted environments"
        />

        {/* Editorial Macro & Reception Floral Showcase */}
        <div className="mt-12 grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 leo-editorial-mat" data-aos="fade-right">
            <div className="leo-photo-frame aspect-[4/5] h-full">
              <ImageWithFallback
                src="/assets/images/floral/white-bridal-bouquet-roses.jpeg"
                alt="Macro ivory bridal roses and palm foliage wrapped in parchment"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6" data-aos="fade-left">
            <div className="leo-editorial-mat">
              <div className="leo-photo-frame aspect-[4/3]">
                <ImageWithFallback
                  src="/assets/images/floral/marigolds-roses-arrangement.jpeg"
                  alt="Vibrant saffron marigolds surrounding crimson roses"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#917447]">
                Heritage Marigold &amp; Rose Tapestry
              </p>
            </div>
            <div className="leo-editorial-mat">
              <div className="leo-photo-frame aspect-[4/3]">
                <ImageWithFallback
                  src="/assets/images/decor/wedding-aisle-floral.jpeg"
                  alt="White rose aisle floral clusters accented with silk ribbons"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#917447]">
                Restrained Ceremonial Aisle Styling
              </p>
            </div>
            <div className="sm:col-span-2 bg-[#FFFEFC] border border-[#D8C3A1] p-6 rounded-[2px]">
              <p className="leo-chapter-label text-[#875363] mb-3 flex items-center gap-2">
                <Flower2 className="w-4 h-4" aria-hidden="true" />
                Floral Inspiration Library (10 Botanical Concepts)
              </p>
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
                {FLORAL_INGREDIENT_LIBRARY.map((fl) => (
                  <div key={fl.name} className="border-b border-[#DED6DA]/60 pb-2">
                    <p className="font-bold text-[#392C3E]">{fl.name}</p>
                    <p className="text-xs text-[#554E56]">{fl.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Ten Illustrative Décor Areas */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {DECOR_AREAS.map((area, idx) => (
            <div
              key={area.number}
              data-aos="fade-up"
              data-aos-delay={(idx % 5) * 60}
              className="bg-[#FFFEFC] border border-[#DED6DA] p-4 rounded-[2px]"
            >
              <span className="font-display text-xl text-[#875363]">
                {area.number}
              </span>
              <h3 className="font-display text-lg text-[#392C3E] mt-1">
                {area.title}
              </h3>
              <p className="mt-1.5 text-xs text-[#554E56] leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>

        <DemoNotice className="mt-8">
          Floral varieties and decorative installations are visual concepts only; actual seasonal supply, sourcing and structural rigging depend on independent florists and qualified installation professionals.
        </DemoNotice>
      </div>
    </section>
  );
}
