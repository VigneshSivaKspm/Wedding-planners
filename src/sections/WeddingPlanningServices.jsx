import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { EditorialTextLink } from '../components/EditorialTextLink';
import { InformationDialog } from '../components/InformationDialog';
import { DemoNotice } from '../components/DemoNotice';
import { PrimaryButton } from '../components/PrimaryButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { WEDDING_SERVICES, SERVICE_DISCLAIMER } from '../data/weddingServices';
import { WEDDING_THEMES } from '../data/weddingThemes';

export function WeddingPlanningServices({ onSelectConsultation }) {
  const [activeService, setActiveService] = useState(null);

  const dominantServices = WEDDING_SERVICES.slice(0, 3);
  const compactServices = WEDDING_SERVICES.slice(3);

  return (
    <section
      id="planning-services"
      className="leo-section bg-[#FAF8F5] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER II — THE ART OF PLANNING"
          title="Every Detail. Beautifully Considered."
          description="Explore a complete collection of wedding planning concepts, from the earliest creative ideas to the final celebration moments."
        />

        {/* Three Dominant Editorial Planning Features */}
        <div className="mt-12 grid lg:grid-cols-3 gap-8">
          {dominantServices.map((service, index) => (
            <article
              key={service.id}
              data-aos="fade-up"
              data-aos-delay={index * 90}
              className="flex flex-col justify-between bg-[#FFFEFC] border border-[#DED6DA] p-5 rounded-[2px]"
            >
              <div>
                <div className="leo-photo-frame aspect-[4/3] mb-5">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#917447] font-bold">
                  <span>Service {service.number}</span>
                  <span>{service.category}</span>
                </div>
                <h3 className="leo-service-title text-[#392C3E] mt-2">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-[#554E56] leading-relaxed">
                  {service.shortDescription}
                </p>
                <ul className="mt-4 pt-4 border-t border-[#DED6DA] space-y-1.5 text-xs text-[#302C31]">
                  {service.inclusions.map((inc) => (
                    <li key={inc} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#875363]" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-[#DED6DA]">
                <EditorialTextLink onClick={() => setActiveService(service)}>
                  {service.cta}
                </EditorialTextLink>
              </div>
            </article>
          ))}
        </div>

        {/* Full-Width Editorial Wedding Design Interlude */}
        <div
          className="mt-12 grid lg:grid-cols-12 gap-6 bg-[#392C3E] text-[#FAF8F5] border border-[#504153] overflow-hidden rounded-[2px]"
          data-aos="fade-up"
        >
          <div className="lg:col-span-7 leo-photo-frame aspect-[16/9] lg:aspect-auto">
            <ImageWithFallback
              src="/assets/images/destinations/udaipur-lake-palace.jpeg"
              alt="Lakeside palace destination setting showcasing expansive creative planning"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-center">
            <p className="leo-chapter-label text-[#D8C3A1]">
              Editorial Exhibition · 12 Service Concepts
            </p>
            <h3 className="font-display text-3xl sm:text-4xl text-[#FAF8F5] mt-3">
              Thoughtful Architecture Behind Every Celebration.
            </h3>
            <p className="mt-4 text-sm sm:text-base text-[#EAE4EC] leading-relaxed">
              Whether supporting local family ceremonies in Tamil Nadu or
              multi-day destination gatherings across India, each planning module
              clarifies design, hospitality, and coordination scope.
            </p>
            <div className="mt-6">
              <PrimaryButton
                variant="darkSection"
                href="#consultation-preview"
              >
                Preview Planning Consultation
              </PrimaryButton>
            </div>
          </div>
        </div>

        {/* Services 04 - 12 Compact Editorial Directory */}
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
          {compactServices.map((service, index) => (
            <article
              key={service.id}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 80}
              className="flex flex-col justify-between border-t border-[#D8C3A1] pt-5"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-2xl text-[#875363]">
                    {service.number}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#706771] font-bold">
                    {service.category}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-[#392C3E] mt-2">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#554E56] leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>
              <div className="mt-4">
                <EditorialTextLink onClick={() => setActiveService(service)}>
                  {service.cta}
                </EditorialTextLink>
              </div>
            </article>
          ))}
        </div>

        <DemoNotice className="mt-10">{SERVICE_DISCLAIMER}</DemoNotice>
      </div>

      {/* Accessible Service Detail Dialog */}
      <InformationDialog
        open={Boolean(activeService)}
        onClose={() => setActiveService(null)}
        title={activeService?.title || ''}
        eyebrow={activeService ? `Service ${activeService.number} · ${activeService.category}` : ''}
      >
        {activeService && (
          <div className="space-y-6">
            <div className="leo-photo-frame aspect-[16/9] rounded-[2px]">
              <ImageWithFallback
                src={activeService.image}
                alt={activeService.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-base text-[#302C31] leading-relaxed">
              {activeService.detailedDescription}
            </p>

            <div className="grid sm:grid-cols-2 gap-6 pt-2">
              <div className="bg-[#FAF8F5] border border-[#DED6DA] p-4 rounded-[2px]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-2.5">
                  Illustrative Service Scope
                </h4>
                <ul className="space-y-1.5 text-sm text-[#302C31]">
                  {activeService.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <span className="text-[#875363] font-bold">&bull;</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FAF8F5] border border-[#DED6DA] p-4 rounded-[2px]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-2.5">
                  Related Wedding Themes &amp; Considerations
                </h4>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {activeService.relatedThemeIds.map((id) => {
                    const t = WEDDING_THEMES.find((th) => th.id === id);
                    return t ? (
                      <span
                        key={id}
                        className="px-2.5 py-1 text-xs bg-[#F1E0E3] text-[#392C3E] font-bold rounded-[2px]"
                      >
                        {t.title}
                      </span>
                    ) : null;
                  })}
                </div>
                <p className="text-xs text-[#554E56] leading-relaxed">
                  {activeService.considerations}
                </p>
              </div>
            </div>

            <DemoNotice>{SERVICE_DISCLAIMER}</DemoNotice>

            <div className="flex justify-end">
              <PrimaryButton
                onClick={() => {
                  const chosen = activeService;
                  setActiveService(null);
                  onSelectConsultation?.({ planningSupport: chosen.title });
                }}
              >
                Preview in Consultation
              </PrimaryButton>
            </div>
          </div>
        )}
      </InformationDialog>
    </section>
  );
}
