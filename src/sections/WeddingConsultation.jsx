import React, { useState } from 'react';
import { RotateCcw, ShieldCheck } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { BotanicalSprig } from '../components/BotanicalIllustration';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  CONSULTATION_OPTIONS,
  INITIAL_CONSULTATION_STATE,
} from '../data/consultationOptions';
import { WEDDING_THEMES } from '../data/weddingThemes';
import { STAGE_DESIGNS } from '../data/stageDesigns';
import { PLANNING_PACKAGES } from '../data/planningPackages';

export function WeddingConsultation({ consultation, setConsultation }) {
  const [previewShown, setPreviewShown] = useState(false);

  const update = (key, val) => {
    setConsultation((prev) => ({ ...prev, [key]: val }));
    setPreviewShown(false);
  };

  const toggleAdditional = (item) => {
    setConsultation((prev) => {
      const exists = prev.additionalPreferences.includes(item);
      const next = exists
        ? prev.additionalPreferences.filter((i) => i !== item)
        : [...prev.additionalPreferences, item];
      return { ...prev, additionalPreferences: next };
    });
    setPreviewShown(false);
  };

  const showDestinationGroup =
    consultation.weddingStyle.includes('Destination') ||
    consultation.planningSupport.includes('Destination') ||
    consultation.celebrationType.includes('Destination');

  const showDecorGroup =
    consultation.planningSupport.includes('Design') ||
    consultation.planningSupport.includes('Complete') ||
    consultation.weddingStyle !== 'Exploring Options';

  return (
    <section
      id="consultation-preview"
      className="leo-section bg-[#FAF8F5] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XXX — YOUR JOURNEY STARTS HERE"
          title="Tell Us the Wedding You're Dreaming Of."
          scriptAccent="Let's Begin Your Beautiful Story — Demo"
          description="Explore how a professional wedding consultation interface may help couples discover their celebration preferences, design inspirations and planning support requirements."
        />

        {/* Mandatory Prominent Notice Above Form */}
        <div
          role="note"
          className="mt-8 bg-[#392C3E] text-[#FAF8F5] px-5 py-4 rounded-[3px] border border-[#D8C3A1]/60 flex items-center gap-3"
        >
          <ShieldCheck
            className="w-5 h-5 text-[#D8C3A1] shrink-0"
            aria-hidden="true"
          />
          <p className="text-sm font-bold tracking-wide">
            Wedding consultation preview only. No real appointment or wedding booking is available.
          </p>
        </div>

        <div className="mt-8 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Editorial Couple Frame */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-right">
            <div className="leo-editorial-mat">
              <div className="leo-photo-frame aspect-[4/5]">
                <ImageWithFallback
                  src="/assets/images/arch/lights-floral-arch.jpeg"
                  alt="Couple beneath warm wedding arch lights in romantic evening ambience"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="bg-[#FFFEFC] border border-[#D8C3A1] p-6 rounded-[2px] space-y-4">
              <BotanicalSprig className="w-7 h-7 text-[#917447]" />
              <ol className="space-y-2.5 text-sm font-bold text-[#392C3E]">
                <li>01 — Discover Your Wedding Vision</li>
                <li>02 — Explore Your Celebration Style</li>
                <li>03 — Preview Your Planning Preferences</li>
              </ol>
              <p className="text-xs text-[#706771] leading-relaxed">
                Non-personal fields above demonstrate how temporary preferences transferred from the Moodboard Studio or Packages appear inside an editorial consultation layout.
              </p>
            </div>
          </div>

          {/* Right Stationery-Inspired Consultation Preview Form */}
          <div
            className="lg:col-span-7 bg-[#FFFEFC] border border-[#D8C3A1] p-6 sm:p-8 lg:p-10 rounded-[2px]"
            data-aos="fade-left"
          >
            <h3 className="font-display text-2xl sm:text-3xl text-[#392C3E] border-b border-[#DED6DA] pb-4 mb-6">
              Wedding Planning Consultation — Demo
            </h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setPreviewShown(true);
              }}
              className="space-y-6"
            >
              {/* Strictly Disabled Non-Editable Contact Placeholders */}
              <div className="grid sm:grid-cols-2 gap-4 bg-[#FAF8F5] border border-[#DED6DA] p-4 rounded-[2px]">
                <p className="sm:col-span-2 text-[11px] uppercase tracking-wider font-bold text-[#917447]">
                  Non-Editable Demonstration Placeholders (Data Collection Disabled)
                </p>
                <div>
                  <label
                    htmlFor="demo-partner-1"
                    className="block text-xs font-bold text-[#554E56] mb-1"
                  >
                    Partner One Name (Disabled Demo Field)
                  </label>
                  <input
                    id="demo-partner-1"
                    type="text"
                    disabled
                    readOnly
                    value="Demonstration Placeholder Only"
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#EBE1D4]/40 border border-[#DED6DA] rounded-[4px] text-[#706771] cursor-not-allowed"
                  />
                </div>
                <div>
                  <label
                    htmlFor="demo-partner-2"
                    className="block text-xs font-bold text-[#554E56] mb-1"
                  >
                    Partner Two Name (Disabled Demo Field)
                  </label>
                  <input
                    id="demo-partner-2"
                    type="text"
                    disabled
                    readOnly
                    value="Demonstration Placeholder Only"
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#EBE1D4]/40 border border-[#DED6DA] rounded-[4px] text-[#706771] cursor-not-allowed"
                  />
                </div>
                <div>
                  <label
                    htmlFor="demo-mobile"
                    className="block text-xs font-bold text-[#554E56] mb-1"
                  >
                    Mobile Number (Disabled Demo Field)
                  </label>
                  <input
                    id="demo-mobile"
                    type="text"
                    disabled
                    readOnly
                    value="+91 XXXXX XXXXX (Disabled)"
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#EBE1D4]/40 border border-[#DED6DA] rounded-[4px] text-[#706771] cursor-not-allowed"
                  />
                </div>
                <div>
                  <label
                    htmlFor="demo-email"
                    className="block text-xs font-bold text-[#554E56] mb-1"
                  >
                    Email Address (Disabled Demo Field)
                  </label>
                  <input
                    id="demo-email"
                    type="text"
                    disabled
                    readOnly
                    value="demo@leoweddings.example (Disabled)"
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#EBE1D4]/40 border border-[#DED6DA] rounded-[4px] text-[#706771] cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Interactive Predefined Non-Personal Preference Selectors */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="c-style"
                    className="block text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-1.5"
                  >
                    Wedding Style
                  </label>
                  <select
                    id="c-style"
                    value={consultation.weddingStyle}
                    onChange={(e) => update('weddingStyle', e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED6DA] rounded-[4px]"
                  >
                    {CONSULTATION_OPTIONS.weddingStyles.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="c-type"
                    className="block text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-1.5"
                  >
                    Celebration Type
                  </label>
                  <select
                    id="c-type"
                    value={consultation.celebrationType}
                    onChange={(e) => update('celebrationType', e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED6DA] rounded-[4px]"
                  >
                    {CONSULTATION_OPTIONS.celebrationTypes.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="c-period"
                    className="block text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-1.5"
                  >
                    Illustrative Wedding Planning Period
                  </label>
                  <select
                    id="c-period"
                    value={consultation.planningPeriod}
                    onChange={(e) => update('planningPeriod', e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED6DA] rounded-[4px]"
                  >
                    {CONSULTATION_OPTIONS.planningPeriods.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="c-guests"
                    className="block text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-1.5"
                  >
                    Illustrative Guest Count
                  </label>
                  <select
                    id="c-guests"
                    value={consultation.guestCount}
                    onChange={(e) => update('guestCount', e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED6DA] rounded-[4px]"
                  >
                    {CONSULTATION_OPTIONS.guestCounts.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="c-support"
                    className="block text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-1.5"
                  >
                    Planning Support
                  </label>
                  <select
                    id="c-support"
                    value={consultation.planningSupport}
                    onChange={(e) => update('planningSupport', e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED6DA] rounded-[4px]"
                  >
                    {CONSULTATION_OPTIONS.planningSupports.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="c-package"
                    className="block text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-1.5"
                  >
                    Package Interest
                  </label>
                  <select
                    id="c-package"
                    value={consultation.packageInterest}
                    onChange={(e) => update('packageInterest', e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED6DA] rounded-[4px]"
                  >
                    {PLANNING_PACKAGES.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Conditional Destination & Venue Preference Group */}
              <div
                className={`p-4 rounded-[2px] border ${
                  showDestinationGroup
                    ? 'bg-[#EBE1D4]/55 border-[#917447]'
                    : 'bg-[#FAF8F5] border-[#DED6DA]'
                }`}
              >
                <p className="text-[11px] uppercase tracking-wider font-bold text-[#917447] mb-3">
                  {showDestinationGroup
                    ? 'Destination & Venue Preference Group (Highlighted for Destination Selection)'
                    : 'Region & Venue Category'}
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="c-region"
                      className="block text-xs font-bold text-[#392C3E] mb-1.5"
                    >
                      Preferred Region
                    </label>
                    <select
                      id="c-region"
                      value={consultation.region}
                      onChange={(e) => update('region', e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#FFFEFC] border border-[#DED6DA] rounded-[4px]"
                    >
                      {CONSULTATION_OPTIONS.regions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="c-venue"
                      className="block text-xs font-bold text-[#392C3E] mb-1.5"
                    >
                      Venue Category
                    </label>
                    <select
                      id="c-venue"
                      value={consultation.venueCategory}
                      onChange={(e) => update('venueCategory', e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#FFFEFC] border border-[#DED6DA] rounded-[4px]"
                    >
                      {CONSULTATION_OPTIONS.venueCategories.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Conditional Design & Décor Preference Group */}
              {showDecorGroup && (
                <div className="p-4 bg-[#EEE8F4]/55 border border-[#C7B9D6] rounded-[2px]">
                  <p className="text-[11px] uppercase tracking-wider font-bold text-[#6C557F] mb-3">
                    Wedding Design, Theme &amp; Décor Preferences
                  </p>
                  <div className="grid sm:grid-cols-3 gap-3">
                    <div>
                      <label
                        htmlFor="c-theme"
                        className="block text-xs font-bold text-[#392C3E] mb-1"
                      >
                        Wedding Theme
                      </label>
                      <select
                        id="c-theme"
                        value={consultation.weddingTheme}
                        onChange={(e) => update('weddingTheme', e.target.value)}
                        className="w-full min-h-[42px] px-2.5 py-2 text-xs sm:text-sm bg-[#FFFEFC] border border-[#DED6DA] rounded-[4px]"
                      >
                        {WEDDING_THEMES.map((t) => (
                          <option key={t.id} value={t.title}>
                            {t.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="c-floral"
                        className="block text-xs font-bold text-[#392C3E] mb-1"
                      >
                        Floral Preference
                      </label>
                      <select
                        id="c-floral"
                        value={consultation.floralPreference}
                        onChange={(e) =>
                          update('floralPreference', e.target.value)
                        }
                        className="w-full min-h-[42px] px-2.5 py-2 text-xs sm:text-sm bg-[#FFFEFC] border border-[#DED6DA] rounded-[4px]"
                      >
                        {CONSULTATION_OPTIONS.floralPreferences.map((f) => (
                          <option key={f} value={f}>
                            {f}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="c-stage"
                        className="block text-xs font-bold text-[#392C3E] mb-1"
                      >
                        Stage or Mandap
                      </label>
                      <select
                        id="c-stage"
                        value={consultation.stagePreference}
                        onChange={(e) =>
                          update('stagePreference', e.target.value)
                        }
                        className="w-full min-h-[42px] px-2.5 py-2 text-xs sm:text-sm bg-[#FFFEFC] border border-[#DED6DA] rounded-[4px]"
                      >
                        {STAGE_DESIGNS.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Illustrative Budget Scenario */}
              <div>
                <label
                  htmlFor="c-budget"
                  className="block text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-1.5"
                >
                  Illustrative Budget Scenario (Hypothetical Category Only)
                </label>
                <select
                  id="c-budget"
                  value={consultation.budgetScenario}
                  onChange={(e) => update('budgetScenario', e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED6DA] rounded-[4px]"
                >
                  {CONSULTATION_OPTIONS.budgetScenarios.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              {/* Additional Planning Preferences */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-2">
                  Additional Planning Preferences
                </p>
                <div className="flex flex-wrap gap-2">
                  {CONSULTATION_OPTIONS.additionalPreferences.map((pref) => {
                    const checked =
                      consultation.additionalPreferences.includes(pref);
                    return (
                      <button
                        key={pref}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => toggleAdditional(pref)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-[2px] border cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#875363] text-[#FAF8F5] border-[#875363]'
                            : 'bg-[#FAF8F5] text-[#392C3E] border-[#DED6DA] hover:border-[#875363]'
                        }`}
                      >
                        {pref}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Disabled Additional Information Field */}
              <div>
                <label
                  htmlFor="demo-notes"
                  className="block text-xs font-bold text-[#554E56] mb-1"
                >
                  Additional Information (Disabled Demo Field)
                </label>
                <textarea
                  id="demo-notes"
                  rows={2}
                  disabled
                  readOnly
                  value="Free-text input is disabled in this frontend-only demonstration so no personal details can be entered."
                  className="w-full px-3 py-2 text-sm bg-[#EBE1D4]/40 border border-[#DED6DA] rounded-[4px] text-[#706771] cursor-not-allowed"
                />
              </div>

              {/* Form CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <PrimaryButton type="submit">
                  Preview My Wedding Consultation
                </PrimaryButton>
                <button
                  type="button"
                  onClick={() => {
                    setConsultation(INITIAL_CONSULTATION_STATE);
                    setPreviewShown(false);
                  }}
                  className="inline-flex items-center gap-2 min-h-[54px] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#392C3E] border border-[#DED6DA] rounded-[3px] hover:border-[#875363] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Reset Preferences
                </button>
              </div>
            </form>

            {/* Demonstration Preview Result */}
            {previewShown && (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 p-6 bg-[#392C3E] text-[#FAF8F5] border border-[#D8C3A1] rounded-[3px] space-y-4"
              >
                <p className="text-sm font-bold text-[#D8C3A1] leading-relaxed">
                  This is a wedding planning website demonstration. No personal
                  information has been collected, no consultation request has
                  been submitted, no wedding has been booked and no commercial
                  quotation has been issued.
                </p>
                <div className="pt-3 border-t border-[#504153] grid sm:grid-cols-2 gap-2 text-xs text-[#EAE4EC]">
                  <p><strong>Style:</strong> {consultation.weddingStyle}</p>
                  <p><strong>Celebration:</strong> {consultation.celebrationType}</p>
                  <p><strong>Region:</strong> {consultation.region}</p>
                  <p><strong>Venue:</strong> {consultation.venueCategory}</p>
                  <p><strong>Guests:</strong> {consultation.guestCount}</p>
                  <p><strong>Theme:</strong> {consultation.weddingTheme}</p>
                  <p><strong>Floral:</strong> {consultation.floralPreference}</p>
                  <p><strong>Stage:</strong> {consultation.stagePreference}</p>
                  <p><strong>Package:</strong> {consultation.packageInterest}</p>
                  <p><strong>Scenario:</strong> {consultation.budgetScenario}</p>
                </div>
              </div>
            )}

            <DemoNotice className="mt-6">
              Consultation preferences exist only in temporary browser memory and reset on reload. No personal data is stored or sent.
            </DemoNotice>
          </div>
        </div>
      </div>
    </section>
  );
}
