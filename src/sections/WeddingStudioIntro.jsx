import React from 'react';
import { ChapterLabel } from '../components/ChapterLabel';
import { BotanicalSprig } from '../components/BotanicalIllustration';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function WeddingStudioIntro() {
  return (
    <section
      id="our-story"
      className="leo-section leo-paper-texture border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Double-Page Left Editorial Photography Spread */}
          <div className="lg:col-span-6 relative" data-aos="fade-right">
            <div className="leo-editorial-mat">
              <div className="leo-photo-frame aspect-[4/3]">
                <ImageWithFallback
                  src="/assets/images/arch/couple-floral-arch.jpeg"
                  alt="Candid wedding couple moment beneath a natural floral arch"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-right-4 w-full sm:w-56 leo-editorial-mat shadow-lg">
              <div className="leo-photo-frame aspect-[4/3]">
                <ImageWithFallback
                  src="/assets/images/stationery/wedding-invitation-suite.jpeg"
                  alt="Handcrafted wedding stationery and gold wedding bands"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Editorial Copy */}
          <div className="lg:col-span-6 lg:pl-6" data-aos="fade-left">
            <ChapterLabel>CHAPTER I — OUR BELIEF</ChapterLabel>
            <h2 className="leo-section-h2 text-[#392C3E] mt-3">
              Your Wedding Should Feel Like You.
            </h2>

            <div className="mt-6 space-y-4 text-base sm:text-[17px] text-[#302C31] leading-relaxed">
              <p>
                LEO Weddings represents a bespoke wedding planning and creative
                design studio inspired by the beauty of meaningful celebrations.
              </p>
              <p>
                We believe every wedding story is different. From the traditions
                that bring families together to the smallest details that
                reflect a couple&apos;s personality, a beautiful celebration
                begins with understanding what truly matters.
              </p>
              <p>
                Our fictional wedding studio brings together creative wedding
                concepts, thoughtful planning, meaningful cultural inspiration
                and professionally presented celebration experiences.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#D8C3A1] flex items-start gap-4">
              <BotanicalSprig className="w-8 h-8 text-[#917447] shrink-0 mt-1" />
              <div>
                <p className="font-script text-3xl text-[#875363]">
                  Not just a beautiful wedding. A beautiful beginning.
                </p>
                <p
                  lang="ta"
                  className="leo-tamil-serif mt-2 text-base sm:text-lg text-[#392C3E]"
                >
                  உங்கள் காதல் கதைக்கு, அழகான ஒரு தொடக்கம்.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
