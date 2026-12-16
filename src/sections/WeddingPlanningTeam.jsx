import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { BotanicalSprig } from '../components/BotanicalIllustration';
import {
  FOUNDER_PROFILE,
  TEAM_PROFILES,
  TEAM_NOTICE,
} from '../data/weddingTeam';

function EditorialPortraitMedallion({ initials, accentColor, size = 'md' }) {
  const dim = size === 'lg' ? 'w-24 h-24 text-2xl' : 'w-16 h-16 text-lg';
  return (
    <div
      className={`${dim} rounded-full flex items-center justify-center font-display font-medium text-[#FAF8F5] border-2 border-[#D8C3A1] shrink-0 relative`}
      style={{ backgroundColor: accentColor }}
      aria-hidden="true"
    >
      <span>{initials}</span>
    </div>
  );
}

export function WeddingPlanningTeam() {
  return (
    <section
      id="wedding-team"
      className="leo-section bg-[#FAF8F5] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XXIII — THE PEOPLE BEHIND THE BEAUTY"
          title="Creative Minds. Thoughtful Hearts."
        />

        {/* Founder Feature Editorial */}
        <div
          className="mt-12 grid lg:grid-cols-12 gap-8 items-center bg-[#FFFEFC] border border-[#D8C3A1] p-6 sm:p-10 rounded-[2px]"
          data-aos="fade-up"
        >
          <div className="lg:col-span-5">
            <div className="leo-photo-frame aspect-[4/3] mb-4">
              <ImageWithFallback
                src={FOUNDER_PROFILE.studioImage}
                alt={FOUNDER_PROFILE.studioImageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center gap-4 pt-2">
              <EditorialPortraitMedallion
                initials={FOUNDER_PROFILE.initials}
                accentColor={FOUNDER_PROFILE.accentColor}
                size="lg"
              />
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#917447] font-bold">
                  Fictional Founder Profile
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-[#392C3E]">
                  {FOUNDER_PROFILE.name}
                </h3>
                <p className="text-sm text-[#875363] font-bold">
                  {FOUNDER_PROFILE.role}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <BotanicalSprig className="w-8 h-8 text-[#917447]" />
            <blockquote className="font-display text-xl sm:text-2xl text-[#392C3E] leading-relaxed italic">
              &ldquo;{FOUNDER_PROFILE.message}&rdquo;
            </blockquote>
            <div className="pt-4 border-t border-[#DED6DA]">
              <p className="text-xs font-bold uppercase tracking-wider text-[#706771] mb-2">
                Illustrative Creative Focus Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {FOUNDER_PROFILE.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1 text-xs bg-[#F1E0E3] text-[#392C3E] font-bold rounded-[2px]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Seven Fictional Team Profiles */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM_PROFILES.map((member, idx) => (
            <article
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={(idx % 4) * 70}
              className="bg-[#FFFEFC] border border-[#DED6DA] p-5 rounded-[2px] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <EditorialPortraitMedallion
                    initials={member.initials}
                    accentColor={member.accentColor}
                  />
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#917447]">
                      Profile {member.number}
                    </span>
                    <h4 className="font-display text-xl text-[#392C3E]">
                      {member.name}
                    </h4>
                  </div>
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#875363] mb-3">
                  {member.role}
                </p>
                <ul className="space-y-1 text-xs text-[#554E56]">
                  {member.focus.map((f) => (
                    <li key={f}>&bull; {f}</li>
                  ))}
                </ul>
              </div>
              <p className="mt-4 pt-2.5 border-t border-[#DED6DA] text-[10px] uppercase tracking-wider text-[#706771]">
                Fictional Demonstration Character
              </p>
            </article>
          ))}
        </div>

        <DemoNotice className="mt-8">{TEAM_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
