import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { EditorialTextLink } from '../components/EditorialTextLink';
import { PrimaryButton } from '../components/PrimaryButton';
import { InformationDialog } from '../components/InformationDialog';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DESTINATIONS } from '../data/destinations';
import { WEDDING_THEMES } from '../data/weddingThemes';

export function DestinationWeddings({ onSelectConsultation }) {
  const [featuredDest, setFeaturedDest] = useState(DESTINATIONS[0]);
  const [dialogDest, setDialogDest] = useState(null);

  return (
    <section
      id="destination-weddings"
      className="leo-section bg-[#EBE1D4] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER VII — LOVE BEYOND BORDERS"
          title="Some Places Become Part of Your Love Story."
          description="Explore fictional destination wedding settings inspired by ocean views, majestic heritage architecture, peaceful hills and beautiful natural landscapes."
        />

        {/* Editorial Destination Feature Panel */}
        <div
          className="mt-12 grid lg:grid-cols-12 gap-8 bg-[#FFFEFC] border border-[#D8C3A1] p-5 sm:p-8 rounded-[2px]"
          data-aos="fade-up"
        >
          <div className="lg:col-span-7">
            <div className="leo-photo-frame aspect-[16/10]">
              <ImageWithFallback
                src={featuredDest.image}
                alt={featuredDest.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#917447]">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Illustrative Destination Atlas
              </p>
              <h3 className="font-display text-3xl sm:text-4xl text-[#392C3E] mt-2">
                {featuredDest.name}
              </h3>
              <p className="mt-1 font-script text-2xl text-[#875363]">
                {featuredDest.atmosphere}
              </p>
              <p className="mt-4 text-sm text-[#302C31]">
                <strong className="text-[#392C3E]">Venue Concept:</strong>{' '}
                {featuredDest.venueConcept}
              </p>
              <p className="mt-2.5 text-sm text-[#554E56] leading-relaxed">
                <strong className="text-[#392C3E]">Travel Awareness:</strong>{' '}
                {featuredDest.travelConsiderations}
              </p>
              <p className="mt-2.5 text-sm text-[#554E56] leading-relaxed">
                <strong className="text-[#392C3E]">Guest Hospitality:</strong>{' '}
                {featuredDest.hospitalityAwareness}
              </p>
            </div>

            <div className="pt-4 border-t border-[#DED6DA] flex flex-wrap items-center justify-between gap-4">
              <EditorialTextLink onClick={() => setDialogDest(featuredDest)}>
                Inspect Destination Notes
              </EditorialTextLink>
              <PrimaryButton
                onClick={() =>
                  onSelectConsultation?.({
                    weddingStyle: 'Destination Wedding',
                    region: featuredDest.name.split(',')[0].trim(),
                  })
                }
              >
                Explore Destination Wedding Planning
              </PrimaryButton>
            </div>
          </div>
        </div>

        {/* Ten Destination Selector Grid */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {DESTINATIONS.map((dest) => {
            const isSelected = featuredDest.id === dest.id;
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => setFeaturedDest(dest)}
                aria-pressed={isSelected}
                className={`text-left p-4 rounded-[2px] border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#392C3E] text-[#FAF8F5] border-[#392C3E]'
                    : 'bg-[#FFFEFC] text-[#302C31] border-[#DED6DA] hover:border-[#917447]'
                }`}
              >
                <p className="font-display text-lg font-medium">{dest.name}</p>
                <p
                  className={`text-xs mt-1 ${
                    isSelected ? 'text-[#D8C3A1]' : 'text-[#706771]'
                  }`}
                >
                  {dest.atmosphere}
                </p>
              </button>
            );
          })}
        </div>

        <DemoNotice className="mt-8">
          Destination inspirations are illustrative creative concepts only. No venue partnerships, available wedding dates, confirmed costs, travel packages, capacities or accommodation blocks are claimed.
        </DemoNotice>
      </div>

      {/* Destination Detail Dialog */}
      <InformationDialog
        open={Boolean(dialogDest)}
        onClose={() => setDialogDest(null)}
        title={dialogDest?.name || ''}
        eyebrow={dialogDest ? `Destination Concept · ${dialogDest.atmosphere}` : ''}
      >
        {dialogDest && (
          <div className="space-y-5">
            <div className="leo-photo-frame aspect-[16/9]">
              <ImageWithFallback
                src={dialogDest.image}
                alt={dialogDest.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="bg-[#FAF8F5] border border-[#DED6DA] p-4 rounded-[2px]">
                <p className="font-bold text-[#392C3E] mb-1">Venue Category Concept</p>
                <p className="text-[#554E56]">{dialogDest.venueConcept}</p>
              </div>
              <div className="bg-[#FAF8F5] border border-[#DED6DA] p-4 rounded-[2px]">
                <p className="font-bold text-[#392C3E] mb-1">Suggested Themes</p>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {dialogDest.suggestedThemes.map((id) => {
                    const t = WEDDING_THEMES.find((th) => th.id === id);
                    return t ? (
                      <span
                        key={id}
                        className="px-2 py-0.5 text-xs bg-[#F1E0E3] text-[#392C3E] font-bold"
                      >
                        {t.title}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
            <p className="text-sm text-[#302C31]">
              <strong>General Travel Considerations:</strong>{' '}
              {dialogDest.travelConsiderations}
            </p>
            <p className="text-sm text-[#302C31]">
              <strong>Accommodation Coordination Awareness:</strong>{' '}
              {dialogDest.hospitalityAwareness}
            </p>
            <DemoNotice>{dialogDest.notice}</DemoNotice>
          </div>
        )}
      </InformationDialog>
    </section>
  );
}
