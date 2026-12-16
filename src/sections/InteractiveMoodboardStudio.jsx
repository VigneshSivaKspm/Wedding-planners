import React, { useMemo } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ColourPalette } from '../components/ColourPalette';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { WEDDING_THEMES } from '../data/weddingThemes';
import { FLORAL_STYLES } from '../data/floralStyles';
import { LIGHTING_STYLES } from '../data/lightingStyles';
import { STATIONERY_STYLES } from '../data/stationeryStyles';
import { MOODBOARD_ASSETS, DEFAULT_MOODBOARD_STATE } from '../data/moodboardAssets';
import { VENUE_CATEGORIES } from '../data/venueCategories';
import { STAGE_DESIGNS } from '../data/stageDesigns';
import { resolveMoodboardVisuals } from '../utils/moodboardSelectors';

const STYLE_OPTIONS = [
  'Traditional South Indian',
  'Royal Heritage',
  'Luxury Contemporary',
  'Destination',
  'Intimate',
  'Garden',
  'Beach',
  'Minimalist',
];

const VENUE_ATMOSPHERES = [
  'Heritage Palace',
  'Luxury Hotel Ballroom',
  'Outdoor Garden',
  'Beachside Resort',
  'Hill Station Estate',
  'Traditional Wedding Hall',
  'Private Courtyard',
  'Contemporary Indoor Venue',
];

const STAGE_STYLES = [
  'Traditional Mandap',
  'Floral Wedding Arch',
  'Royal Reception Stage',
  'Minimalist Architectural Stage',
  'Botanical Ceremony Pavilion',
  'Contemporary Sculptural Stage',
];

const SCALE_OPTIONS = [
  'Intimate',
  'Classic',
  'Grand',
  'Luxury',
  'Exploring Options',
];

export function InteractiveMoodboardStudio({
  moodboard,
  setMoodboard,
  onTransferToConsultation,
}) {
  const [revealCount, setRevealCount] = React.useState(0);

  const resolved = useMemo(
    () =>
      resolveMoodboardVisuals(moodboard, {
        themes: WEDDING_THEMES,
        venues: VENUE_CATEGORIES,
        floralStyles: FLORAL_STYLES,
        stageDesigns: STAGE_DESIGNS,
        lightingStyles: LIGHTING_STYLES,
        stationeryStyles: STATIONERY_STYLES,
        moodboardAssets: MOODBOARD_ASSETS,
      }),
    [moodboard]
  );

  const updateField = (field, value) => {
    setMoodboard((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section
      id="moodboard-studio"
      className="leo-section bg-[#FAF8F5] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XI — IMAGINE YOUR CELEBRATION"
          title="Your Vision, Beautifully Visualised."
          scriptAccent="The LEO Wedding Atelier — Design Your Forever"
          description="Explore how wedding colours, floral styles, venue atmospheres and decorative details can come together in a personalised conceptual wedding moodboard."
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel — Interactive Visual Moodboard */}
          <div className="lg:col-span-7 lg:sticky lg:top-24" data-aos="fade-right">
            <div
              key={revealCount}
              className="leo-moodboard-board p-5 sm:p-7 rounded-[2px] leo-moodboard-fade"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#DED6DA]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#917447] font-bold">
                    Conceptual Visual Moodboard
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#392C3E] mt-0.5">
                    {resolved.theme.title} · {moodboard.weddingStyle}
                  </h3>
                </div>
                <span className="px-3 py-1 text-[11px] uppercase tracking-wider font-bold bg-[#F1E0E3] text-[#392C3E] rounded-[2px]">
                  Illustrative Preview Only
                </span>
              </div>

              {/* Collage Grid */}
              <div className="grid sm:grid-cols-12 gap-4">
                <figure className="sm:col-span-7 bg-[#FFFEFC] border border-[#DED6DA] p-2">
                  <div className="aspect-[4/3] overflow-hidden">
                    <ImageWithFallback
                      src={resolved.assets.themeImage}
                      alt={resolved.assets.themeAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-[11px] text-[#706771] font-bold uppercase tracking-wider">
                    Theme Direction · {resolved.theme.title}
                  </figcaption>
                </figure>

                <figure className="sm:col-span-5 bg-[#FFFEFC] border border-[#DED6DA] p-2">
                  <div className="aspect-[4/3] overflow-hidden">
                    <ImageWithFallback
                      src={resolved.assets.floralImage}
                      alt={resolved.assets.floralAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-[11px] text-[#706771] font-bold uppercase tracking-wider">
                    Floral · {moodboard.floralStyle}
                  </figcaption>
                </figure>

                <figure className="sm:col-span-4 bg-[#FFFEFC] border border-[#DED6DA] p-2">
                  <div className="aspect-[4/3] overflow-hidden">
                    <ImageWithFallback
                      src={resolved.assets.venueImage}
                      alt={resolved.assets.venueAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-[11px] text-[#706771] font-bold uppercase tracking-wider">
                    Venue · {moodboard.venueAtmosphere}
                    {resolved.assets.venueIsFallback ? ' (Representative)' : ''}
                  </figcaption>
                </figure>

                <figure className="sm:col-span-4 bg-[#FFFEFC] border border-[#DED6DA] p-2">
                  <div className="aspect-[4/3] overflow-hidden">
                    <ImageWithFallback
                      src={resolved.assets.stageImage}
                      alt={resolved.assets.stageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-[11px] text-[#706771] font-bold uppercase tracking-wider">
                    Stage · {moodboard.stageStyle}
                    {resolved.assets.stageIsFallback ? ' (Representative)' : ''}
                  </figcaption>
                </figure>

                <figure className="sm:col-span-4 bg-[#FFFEFC] border border-[#DED6DA] p-2">
                  <div className="aspect-[4/3] overflow-hidden">
                    <ImageWithFallback
                      src={resolved.assets.stationeryImage}
                      alt={resolved.assets.stationeryAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-[11px] text-[#706771] font-bold uppercase tracking-wider">
                    Stationery · {moodboard.stationeryStyle}
                  </figcaption>
                </figure>
              </div>

              {/* Palette & Texture Summary */}
              <div className="mt-5 pt-5 border-t border-[#DED6DA] space-y-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-2">
                    Canonical Theme Colour Swatches
                  </p>
                  <ColourPalette swatches={resolved.theme.palette} />
                </div>

                {/* Accessible Text Moodboard Summary */}
                <div
                  aria-live="polite"
                  className="bg-[#FAF8F5] border border-[#D8C3A1] p-4 rounded-[2px] text-xs sm:text-sm grid sm:grid-cols-2 gap-2.5 text-[#302C31]"
                >
                  <p><strong>Wedding Style:</strong> {moodboard.weddingStyle}</p>
                  <p><strong>Selected Theme:</strong> {resolved.theme.title}</p>
                  <p><strong>Venue Atmosphere:</strong> {moodboard.venueAtmosphere}</p>
                  <p><strong>Floral Direction:</strong> {moodboard.floralStyle}</p>
                  <p><strong>Stage Concept:</strong> {moodboard.stageStyle}</p>
                  <p><strong>Lighting Mood:</strong> {moodboard.lightingAtmosphere}</p>
                  <p><strong>Stationery Style:</strong> {moodboard.stationeryStyle}</p>
                  <p><strong>Celebration Scale:</strong> {moodboard.celebrationScale}</p>
                  <p className="sm:col-span-2 text-xs text-[#554E56] pt-1 border-t border-[#DED6DA]">
                    <strong>Texture &amp; Lighting Note:</strong> {resolved.theme.textureInspiration} · {resolved.lighting.tone}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel — 8 Preference Steps */}
          <div
            className="lg:col-span-5 bg-[#FFFEFC] border border-[#DED6DA] p-5 sm:p-7 rounded-[2px] space-y-6"
            data-aos="fade-left"
          >
            {/* Step 01 */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#917447] mb-2">
                Step 01 — Wedding Style
              </p>
              <div className="flex flex-wrap gap-1.5">
                {STYLE_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={moodboard.weddingStyle === opt}
                    onClick={() => updateField('weddingStyle', opt)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-[2px] border cursor-pointer transition-colors ${
                      moodboard.weddingStyle === opt
                        ? 'bg-[#875363] text-[#FAF8F5] border-[#875363]'
                        : 'bg-[#FAF8F5] text-[#392C3E] border-[#DED6DA] hover:border-[#875363]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 02 */}
            <div>
              <label
                htmlFor="mb-theme"
                className="block text-xs font-bold uppercase tracking-[0.14em] text-[#917447] mb-2"
              >
                Step 02 — Theme Collection (12 Canonical Themes)
              </label>
              <select
                id="mb-theme"
                value={moodboard.themeId}
                onChange={(e) => updateField('themeId', e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED6DA] rounded-[4px]"
              >
                {WEDDING_THEMES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.number} — {t.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 03 */}
            <div>
              <label
                htmlFor="mb-venue"
                className="block text-xs font-bold uppercase tracking-[0.14em] text-[#917447] mb-2"
              >
                Step 03 — Venue Atmosphere
              </label>
              <select
                id="mb-venue"
                value={moodboard.venueAtmosphere}
                onChange={(e) => updateField('venueAtmosphere', e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED6DA] rounded-[4px]"
              >
                {VENUE_ATMOSPHERES.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 04 */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#917447] mb-2">
                Step 04 — Floral Style
              </p>
              <div className="flex flex-wrap gap-1.5">
                {FLORAL_STYLES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={moodboard.floralStyle === f.name}
                    onClick={() => updateField('floralStyle', f.name)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-[2px] border cursor-pointer transition-colors ${
                      moodboard.floralStyle === f.name
                        ? 'bg-[#875363] text-[#FAF8F5] border-[#875363]'
                        : 'bg-[#FAF8F5] text-[#392C3E] border-[#DED6DA] hover:border-[#875363]'
                    }`}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 05 */}
            <div>
              <label
                htmlFor="mb-stage"
                className="block text-xs font-bold uppercase tracking-[0.14em] text-[#917447] mb-2"
              >
                Step 05 — Stage or Ceremony Style
              </label>
              <select
                id="mb-stage"
                value={moodboard.stageStyle}
                onChange={(e) => updateField('stageStyle', e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED6DA] rounded-[4px]"
              >
                {STAGE_STYLES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 06 */}
            <div>
              <label
                htmlFor="mb-lighting"
                className="block text-xs font-bold uppercase tracking-[0.14em] text-[#917447] mb-2"
              >
                Step 06 — Lighting Atmosphere
              </label>
              <select
                id="mb-lighting"
                value={moodboard.lightingAtmosphere}
                onChange={(e) =>
                  updateField('lightingAtmosphere', e.target.value)
                }
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED6DA] rounded-[4px]"
              >
                {LIGHTING_STYLES.map((l) => (
                  <option key={l.id} value={l.name}>
                    {l.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 07 */}
            <div>
              <label
                htmlFor="mb-stationery"
                className="block text-xs font-bold uppercase tracking-[0.14em] text-[#917447] mb-2"
              >
                Step 07 — Stationery Style
              </label>
              <select
                id="mb-stationery"
                value={moodboard.stationeryStyle}
                onChange={(e) => updateField('stationeryStyle', e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED6DA] rounded-[4px]"
              >
                {STATIONERY_STYLES.map((st) => (
                  <option key={st.id} value={st.name}>
                    {st.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 08 */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#917447] mb-2">
                Step 08 — Overall Celebration Scale
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SCALE_OPTIONS.map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    aria-pressed={moodboard.celebrationScale === sc}
                    onClick={() => updateField('celebrationScale', sc)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-[2px] border cursor-pointer transition-colors ${
                      moodboard.celebrationScale === sc
                        ? 'bg-[#392C3E] text-[#FAF8F5] border-[#392C3E]'
                        : 'bg-[#FAF8F5] text-[#392C3E] border-[#DED6DA] hover:border-[#392C3E]'
                    }`}
                  >
                    {sc}
                  </button>
                ))}
              </div>
            </div>

            {/* Moodboard Actions */}
            <div className="pt-4 border-t border-[#DED6DA] space-y-3">
              <PrimaryButton
                onClick={() => setRevealCount((c) => c + 1)}
                className="w-full"
              >
                Reveal My Wedding Moodboard
              </PrimaryButton>
              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setMoodboard(DEFAULT_MOODBOARD_STATE)}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#392C3E] border border-[#DED6DA] rounded-[3px] hover:border-[#875363] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Reset Moodboard
                </button>
                <button
                  type="button"
                  onClick={() => onTransferToConsultation?.(moodboard)}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#F1E0E3] text-[#392C3E] border border-[#B98591] rounded-[3px] hover:bg-[#875363] hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  Explore Wedding Consultation
                </button>
              </div>
            </div>
          </div>
        </div>

        <DemoNotice className="mt-8">
          This wedding moodboard studio uses predefined demonstration content. The displayed moodboard is a conceptual visual preview, not an actual wedding design proposal, verified venue arrangement or confirmed service plan.
        </DemoNotice>
      </div>
    </section>
  );
}
