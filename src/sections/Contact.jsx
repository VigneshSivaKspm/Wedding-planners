import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BRAND } from '../config/brand';
import { SectionHeading } from '../components/SectionHeading';
import { BrandLogo } from '../components/BrandLogo';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function Contact() {
  return (
    <section
      id="contact"
      className="leo-section bg-[#FAF8F5]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XXXII — LET'S TALK ABOUT BEAUTIFUL BEGINNINGS"
          title="Every Beautiful Wedding Begins With a Conversation."
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Studio Contact Placeholder Panel */}
          <div
            className="lg:col-span-6 bg-[#FFFEFC] border border-[#D8C3A1] p-6 sm:p-10 rounded-[2px] flex flex-col justify-between space-y-6"
            data-aos="fade-right"
          >
            <div className="space-y-6">
              <BrandLogo variant="light" size="header" showTagline />

              <div className="space-y-4 pt-4 border-t border-[#DED6DA] text-sm text-[#302C31]">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#875363] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-[#392C3E]">
                      Sample Wedding Studio Location
                    </p>
                    <p>{BRAND.businessName}</p>
                    <p>{BRAND.contact.studioLocation}</p>
                    <p className="text-xs text-[#706771] mt-0.5">
                      {BRAND.contact.addressNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 text-[#875363] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-[#392C3E]">
                      Telephone (Placeholder)
                    </p>
                    <p>{BRAND.contact.telephonePlaceholder}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="w-5 h-5 text-[#875363] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="font-bold text-[#392C3E]">
                      Enquiry Email Placeholders (Non-Active)
                    </p>
                    <p>
                      <span className="text-[#706771]">General:</span>{' '}
                      {BRAND.contact.generalEmail}
                    </p>
                    <p>
                      <span className="text-[#706771]">Wedding Planning:</span>{' '}
                      {BRAND.contact.planningEmail}
                    </p>
                    <p>
                      <span className="text-[#706771]">Destinations:</span>{' '}
                      {BRAND.contact.destinationEmail}
                    </p>
                    <p>
                      <span className="text-[#706771]">Creative Design:</span>{' '}
                      {BRAND.contact.designEmail}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-[#875363] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-[#392C3E]">
                      Sample Studio Consultation Hours
                    </p>
                    <p>{BRAND.contact.hoursWeekday}</p>
                    <p>{BRAND.contact.hoursSunday}</p>
                    <p className="text-xs text-[#706771] mt-0.5">
                      {BRAND.contact.hoursDisclaimer}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DED6DA] space-y-4">
              <PrimaryButton href="#consultation-preview">
                Explore Wedding Consultation Preview
              </PrimaryButton>
              <DemoNotice>
                All addresses, telephone numbers, email placeholders and hours are non-operational demonstration examples only.
              </DemoNotice>
            </div>
          </div>

          {/* Right Studio Photography + Static Conceptual Location Card */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-left">
            <div className="leo-editorial-mat">
              <div className="leo-photo-frame aspect-[16/10]">
                <ImageWithFallback
                  src="/assets/images/studio/wedding-planner-papers.jpeg"
                  alt="LEO Weddings conceptual planning studio workspace and stationery notes"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="bg-[#FFFEFC] border border-[#DED6DA] p-6 rounded-[2px]">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#917447]">
                  Conceptual Studio Locator
                </p>
                <span className="text-xs text-[#706771]">
                  Static Illustration Only
                </span>
              </div>
              <svg
                viewBox="0 0 480 180"
                className="w-full h-auto bg-[#FAF8F5] border border-[#DED6DA] rounded-[2px]"
                role="img"
                aria-label="Conceptual studio location vignette for Coimbatore, Tamil Nadu"
              >
                <path
                  d="M0 90 Q120 45 240 95 T480 85"
                  fill="none"
                  stroke="#D8C3A1"
                  strokeWidth="1.4"
                />
                <path
                  d="M80 0 Q140 90 110 180"
                  fill="none"
                  stroke="#DED6DA"
                  strokeWidth="1.2"
                />
                <circle cx="240" cy="95" r="24" fill="#F1E0E3" stroke="#875363" strokeWidth="1.2" />
                <circle cx="240" cy="95" r="6" fill="#392C3E" />
                <text x="240" y="142" textAnchor="middle" fill="#392C3E" fontSize="12" fontWeight="700">
                  LEO Weddings · Coimbatore, Tamil Nadu (Demo)
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
