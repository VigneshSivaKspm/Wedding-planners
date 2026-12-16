import React from 'react';
import { Sparkles, Compass, Heart, ClipboardList } from 'lucide-react';
import { BRAND } from '../config/brand';
import { PrimaryButton } from '../components/PrimaryButton';
import { BotanicalSprig } from '../components/BotanicalIllustration';

const HERO_CAPABILITIES = [
  { icon: ClipboardList, label: 'Bespoke Wedding Planning' },
  { icon: Sparkles, label: 'Creative Wedding Design' },
  { icon: Compass, label: 'Destination Celebrations' },
  { icon: Heart, label: 'Thoughtful Coordination' },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative bg-[#FAF8F5] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24 overflow-hidden border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        {/* Introductory Brand Editorial Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#DED6DA]">
          <p className="leo-chapter-label text-[#917447]">
            LEO WEDDINGS — A BESPOKE WEDDING PLANNING STUDIO
          </p>
          <p className="text-xs text-[#706771] font-bold tracking-wider uppercase">
            Fictional wedding planning website demonstration
          </p>
        </div>

        {/* Desktop Asymmetric Editorial Tri-Panel + Headline */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Vertical Supporting Frame (Desktop) */}
          <div className="hidden lg:block lg:col-span-3 leo-hero-side-left">
            <figure className="leo-editorial-mat">
              <div className="leo-photo-frame aspect-[3/4]">
                <img
                  src="/assets/images/hero/traditional-attire-detail.jpeg"
                  alt="Traditional Indian wedding couple attire and intricate bridal henna detail"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
              <figcaption className="mt-2.5 text-[11px] uppercase tracking-[0.16em] text-[#706771]">
                01 · Heritage Craft &amp; Silk
              </figcaption>
            </figure>
          </div>

          {/* Central Dominant Portrait */}
          <div className="lg:col-span-6 leo-hero-photo-reveal">
            <div className="relative">
              <div className="leo-arch-frame leo-photo-frame aspect-[4/5] sm:aspect-[5/6] border border-[#D8C3A1] shadow-xl">
                <img
                  src="/assets/images/hero/indian-couple-hero.jpeg"
                  alt="Elegant Indian wedding couple in traditional wedding attire surrounded by natural foliage"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <div className="hidden sm:flex items-center gap-2 absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#FFFEFC] border border-[#D8C3A1] px-5 py-2 shadow-sm whitespace-nowrap">
                <BotanicalSprig className="w-5 h-5 text-[#917447]" />
                <span className="font-script text-2xl text-[#875363]">
                  Together, beautifully.
                </span>
              </div>
            </div>
          </div>

          {/* Right Vertical Supporting Frame (Desktop) */}
          <div className="hidden lg:block lg:col-span-3 leo-hero-side-right">
            <figure className="leo-editorial-mat">
              <div className="leo-photo-frame aspect-[3/4]">
                <img
                  src="/assets/images/hero/bridal-mirror-detail.jpeg"
                  alt="Indian bride portrait framed in an antique gilded mirror"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
              <figcaption className="mt-2.5 text-[11px] uppercase tracking-[0.16em] text-[#706771]">
                02 · Quiet Editorial Moments
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Mobile Supporting Photo Strip */}
        <div className="grid grid-cols-2 gap-3 mt-6 lg:hidden">
          <div className="leo-editorial-mat">
            <img
              src="/assets/images/hero/traditional-attire-detail.jpeg"
              alt="Traditional Indian wedding silk attire and henna"
              className="w-full aspect-[4/3] object-cover"
              loading="eager"
            />
          </div>
          <div className="leo-editorial-mat">
            <img
              src="/assets/images/hero/bridal-mirror-detail.jpeg"
              alt="Bridal portrait reflected in antique mirror"
              className="w-full aspect-[4/3] object-cover"
              loading="eager"
            />
          </div>
        </div>

        {/* Editorial Headline Composition Below Tri-Panel (Zero Overlap on Subject) */}
        <div className="mt-10 sm:mt-14 text-center max-w-5xl mx-auto">
          <p className="font-script text-3xl sm:text-4xl text-[#875363] mb-2 sm:hidden">
            Together, beautifully.
          </p>
          <h1 className="leo-hero-h1 text-[#392C3E]">
            <span className="block leo-hero-line-1">Some Love Stories</span>
            <span className="block leo-hero-line-2">Deserve a Celebration</span>
            <span className="block leo-hero-line-3 italic text-[#875363]">
              Beyond Ordinary.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#554E56] max-w-2xl mx-auto leading-relaxed">
            From timeless traditions to extraordinary destination celebrations,
            discover wedding planning and design experiences inspired by your
            love story, your personality and the moments that matter most.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <PrimaryButton href="#portfolio" variant="primary">
              Explore Our Weddings
            </PrimaryButton>
            <PrimaryButton href="#consultation-preview" variant="secondary">
              Begin Your Wedding Journey
            </PrimaryButton>
          </div>
        </div>

        {/* Four Editorial Capabilities Strip */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-[#DED6DA] grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {HERO_CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.label}
                className="flex items-center gap-3 p-3.5 bg-[#FFFEFC] border border-[#DED6DA] rounded-[2px]"
              >
                <Icon
                  className="w-5 h-5 text-[#875363] shrink-0 stroke-[1.5]"
                  aria-hidden="true"
                />
                <span className="text-xs sm:text-sm font-bold tracking-wide text-[#392C3E]">
                  {cap.label}
                </span>
              </div>
            );
          })}
        </div>

        <p className="mt-5 text-center text-xs text-[#706771]">
          {BRAND.businessName} · {BRAND.tagline} · Fictional wedding planning website demonstration.
        </p>
      </div>
    </section>
  );
}
