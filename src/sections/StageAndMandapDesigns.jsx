import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { InformationDialog } from '../components/InformationDialog';
import { EditorialTextLink } from '../components/EditorialTextLink';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { STAGE_DESIGNS, STAGE_MANDAP_DISCLAIMER } from '../data/stageDesigns';
import { WEDDING_THEMES } from '../data/weddingThemes';

export function StageAndMandapDesigns() {
  const [selected, setSelected] = useState(STAGE_DESIGNS[0]);
  const [dialogStage, setDialogStage] = useState(null);

  return (
    <section
      id="stage-mandap"
      className="leo-section bg-[#F1E0E3]/35 border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XII — THE CENTREPIECE OF YOUR CELEBRATION"
          title="A Beautiful Setting for Your Most Meaningful Moments."
        />

        {/* Interactive Stage Viewer */}
        <div
          className="mt-12 grid lg:grid-cols-12 gap-8 bg-[#FFFEFC] border border-[#D8C3A1] p-5 sm:p-8 rounded-[2px]"
          data-aos="fade-up"
        >
          <div className="lg:col-span-7">
            <div className="leo-photo-frame aspect-[16/10]">
              <ImageWithFallback
                src={selected.image}
                alt={selected.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
            <div>
              <p className="leo-chapter-label text-[#917447]">
                Concept {selected.number} · {selected.style}
              </p>
              <h3 className="font-display text-3xl sm:text-4xl text-[#392C3E] mt-2">
                {selected.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#302C31] leading-relaxed">
                {selected.description}
              </p>

              <dl className="mt-5 pt-4 border-t border-[#DED6DA] space-y-2.5 text-sm">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#706771]">
                    Floral Inspiration
                  </dt>
                  <dd className="text-[#302C31]">{selected.floralInspiration}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#706771]">
                    Lighting Inspiration
                  </dt>
                  <dd className="text-[#302C31]">{selected.lightingInspiration}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#706771]">
                    Related Themes
                  </dt>
                  <dd className="flex flex-wrap gap-1.5 mt-1">
                    {selected.themeIds.map((id) => {
                      const t = WEDDING_THEMES.find((th) => th.id === id);
                      return t ? (
                        <span
                          key={id}
                          className="px-2.5 py-0.5 text-xs bg-[#EEE8F4] text-[#392C3E] font-bold"
                        >
                          {t.title}
                        </span>
                      ) : null;
                    })}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="pt-3 border-t border-[#DED6DA]">
              <EditorialTextLink onClick={() => setDialogStage(selected)}>
                Open Full Stage Lookbook Card
              </EditorialTextLink>
            </div>
          </div>
        </div>

        {/* 12 Stage & Mandap Selector Cards */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {STAGE_DESIGNS.map((stage) => {
            const isSelected = selected.id === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelected(stage)}
                aria-pressed={isSelected}
                className={`text-left p-4 rounded-[2px] border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#392C3E] text-[#FAF8F5] border-[#392C3E]'
                    : 'bg-[#FFFEFC] text-[#392C3E] border-[#DED6DA] hover:border-[#875363]'
                }`}
              >
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider ${
                    isSelected ? 'text-[#D8C3A1]' : 'text-[#917447]'
                  }`}
                >
                  {stage.number}
                </span>
                <p className="font-display text-lg mt-0.5 leading-snug">
                  {stage.title}
                </p>
              </button>
            );
          })}
        </div>

        <DemoNotice className="mt-8">{STAGE_MANDAP_DISCLAIMER}</DemoNotice>
      </div>

      <InformationDialog
        open={Boolean(dialogStage)}
        onClose={() => setDialogStage(null)}
        title={dialogStage?.title || ''}
        eyebrow={dialogStage ? `Stage Concept ${dialogStage.number} · ${dialogStage.style}` : ''}
      >
        {dialogStage && (
          <div className="space-y-5">
            <div className="leo-photo-frame aspect-[16/9]">
              <ImageWithFallback
                src={dialogStage.image}
                alt={dialogStage.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-base text-[#302C31]">{dialogStage.description}</p>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3.5 bg-[#FAF8F5] border border-[#DED6DA]">
                <p className="font-bold text-[#392C3E]">Floral Inspiration</p>
                <p className="text-[#554E56] mt-1">{dialogStage.floralInspiration}</p>
              </div>
              <div className="p-3.5 bg-[#FAF8F5] border border-[#DED6DA]">
                <p className="font-bold text-[#392C3E]">Suitable Venues</p>
                <p className="text-[#554E56] mt-1">
                  {dialogStage.suitableVenues.join(' · ')}
                </p>
              </div>
            </div>
            <DemoNotice>{STAGE_MANDAP_DISCLAIMER}</DemoNotice>
          </div>
        )}
      </InformationDialog>
    </section>
  );
}
