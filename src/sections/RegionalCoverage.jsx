import React from 'react';
import { MapPin } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { RegionalCoverageIllustration } from '../components/RegionalCoverageIllustration';
import { DemoNotice } from '../components/DemoNotice';
import {
  TAMIL_NADU_LOCATIONS,
  DESTINATION_REGIONS,
  COVERAGE_NOTICE,
} from '../data/coverageLocations';

export function RegionalCoverage() {
  return (
    <section
      id="regional-coverage"
      className="leo-section bg-[#EBE1D4]/70 border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XXV — CELEBRATIONS IN BEAUTIFUL PLACES"
          title="Wherever Your Story Takes You."
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6" data-aos="fade-right">
            <RegionalCoverageIllustration />
          </div>

          <div className="lg:col-span-6 space-y-6" data-aos="fade-left">
            <div className="bg-[#FFFEFC] border border-[#DED6DA] p-6 rounded-[2px]">
              <h3 className="font-display text-2xl text-[#392C3E] mb-4">
                Illustrative Tamil Nadu Locations (16 Cities &amp; Towns)
              </h3>
              <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-sm">
                {TAMIL_NADU_LOCATIONS.map((city) => (
                  <li
                    key={city}
                    className="flex items-center gap-1.5 px-2.5 py-2 bg-[#FAF8F5] border border-[#DED6DA] text-xs font-bold text-[#392C3E]"
                  >
                    <MapPin
                      className="w-3.5 h-3.5 text-[#875363] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{city}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#FFFEFC] border border-[#DED6DA] p-6 rounded-[2px]">
              <h3 className="font-display text-2xl text-[#392C3E] mb-4">
                Illustrative Destination Regions (5 Regions)
              </h3>
              <ul className="space-y-2.5">
                {DESTINATION_REGIONS.map((reg) => (
                  <li
                    key={reg.name}
                    className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DED6DA]/70 pb-2 last:border-b-0"
                  >
                    <span className="font-display text-lg text-[#392C3E]">
                      {reg.name}
                    </span>
                    <span className="text-xs text-[#706771]">{reg.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <DemoNotice className="mt-8">{COVERAGE_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
