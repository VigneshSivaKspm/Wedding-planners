import React, { useMemo, useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { BotanicalSprig } from '../components/BotanicalIllustration';
import {
  WEDDING_STYLES,
  DISCOVERY_VENUE_PREFERENCES,
  DISCOVERY_GUEST_COUNTS,
  DISCOVERY_PLANNING_SUPPORT,
} from '../data/weddingStyles';
import { WEDDING_THEMES } from '../data/weddingThemes';
import { VENUE_CATEGORIES } from '../data/venueCategories';
import { WEDDING_SERVICES } from '../data/weddingServices';
import { WEDDING_PORTFOLIO } from '../data/weddingPortfolio';
import { filterWeddingDiscovery } from '../utils/filterWeddingConcepts';

const INITIAL_FILTERS = {
  weddingStyle: 'Exploring Options',
  venuePreference: 'Not Yet Decided',
  guestCount: 'Exploring Options',
  planningSupport: 'Exploring Options',
};

export function WeddingDiscoverySection({ onApplyToConsultation }) {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [revealed, setRevealed] = useState(true);

  const results = useMemo(
    () =>
      filterWeddingDiscovery(filters, {
        themes: WEDDING_THEMES,
        venues: VENUE_CATEGORIES,
        services: WEDDING_SERVICES,
        portfolio: WEDDING_PORTFOLIO,
      }),
    [filters]
  );

  const handleReset = () => {
    setFilters(INITIAL_FILTERS);
    setRevealed(true);
  };

  return (
    <section
      id="wedding-discovery"
      className="leo-section bg-[#F1E0E3]/45 border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            chapter="FIND YOUR FOREVER STYLE"
            title="What Does Your Dream Wedding Look Like?"
            description="Explore wedding planning and design concepts based on your preferred celebration style, venue atmosphere and illustrative wedding scale."
          />
          <BotanicalSprig className="w-12 h-12 text-[#875363] shrink-0 hidden lg:block" />
        </div>

        {/* Invitation-Inspired Selector Card */}
        <div
          className="bg-[#FFFEFC] border border-[#D8C3A1] p-6 sm:p-8 lg:p-10 rounded-[2px] shadow-xs"
          data-aos="fade-up"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <label
                htmlFor="disc-style"
                className="block text-xs font-bold uppercase tracking-[0.14em] text-[#392C3E] mb-2"
              >
                Wedding Style
              </label>
              <select
                id="disc-style"
                value={filters.weddingStyle}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, weddingStyle: e.target.value }))
                }
                className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED6DA] rounded-[4px] text-[#302C31]"
              >
                {WEDDING_STYLES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="disc-venue"
                className="block text-xs font-bold uppercase tracking-[0.14em] text-[#392C3E] mb-2"
              >
                Venue Preference
              </label>
              <select
                id="disc-venue"
                value={filters.venuePreference}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, venuePreference: e.target.value }))
                }
                className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED6DA] rounded-[4px] text-[#302C31]"
              >
                {DISCOVERY_VENUE_PREFERENCES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="disc-guests"
                className="block text-xs font-bold uppercase tracking-[0.14em] text-[#392C3E] mb-2"
              >
                Illustrative Guest Count
              </label>
              <select
                id="disc-guests"
                value={filters.guestCount}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, guestCount: e.target.value }))
                }
                className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED6DA] rounded-[4px] text-[#302C31]"
              >
                {DISCOVERY_GUEST_COUNTS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="disc-support"
                className="block text-xs font-bold uppercase tracking-[0.14em] text-[#392C3E] mb-2"
              >
                Planning Support
              </label>
              <select
                id="disc-support"
                value={filters.planningSupport}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, planningSupport: e.target.value }))
                }
                className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED6DA] rounded-[4px] text-[#302C31]"
              >
                {DISCOVERY_PLANNING_SUPPORT.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#DED6DA] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <PrimaryButton onClick={() => setRevealed(true)}>
                Discover Wedding Inspirations
              </PrimaryButton>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 min-h-[46px] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#392C3E] border border-[#DED6DA] rounded-[3px] hover:border-[#875363] hover:text-[#875363] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset Filters
              </button>
            </div>
            <button
              type="button"
              onClick={() =>
                onApplyToConsultation?.({
                  weddingStyle: filters.weddingStyle,
                  guestCount: filters.guestCount,
                  planningSupport: filters.planningSupport,
                })
              }
              className="text-xs font-bold uppercase tracking-wider text-[#875363] underline underline-offset-4 hover:text-[#392C3E] cursor-pointer"
            >
              Preview These Preferences in Consultation &rarr;
            </button>
          </div>
        </div>

        {/* Discovery Results */}
        {revealed && (
          <div className="mt-8 grid lg:grid-cols-12 gap-6">
            {/* Themes */}
            <div className="lg:col-span-4 bg-[#FFFEFC] border border-[#DED6DA] p-5 rounded-[2px]">
              <p className="leo-chapter-label text-[#917447] mb-3 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Matching Theme Concepts ({results.themes.length})
              </p>
              {results.themes.length ? (
                <ul className="space-y-3">
                  {results.themes.slice(0, 4).map((t) => (
                    <li
                      key={t.id}
                      className="flex items-center justify-between gap-3 border-b border-[#DED6DA]/70 pb-2.5 last:border-b-0"
                    >
                      <div>
                        <p className="font-display text-lg text-[#392C3E]">
                          {t.title}
                        </p>
                        <p className="text-xs text-[#706771]">{t.description}</p>
                      </div>
                      <div className="flex shrink-0 -space-x-1">
                        {t.palette.map((c) => (
                          <span
                            key={c.hex}
                            className="w-4 h-4 rounded-full border border-black/15"
                            style={{ backgroundColor: c.hex }}
                            title={c.name}
                          />
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#706771]">
                  No exact theme match for that combination. Try broadening the wedding style selector to &ldquo;Exploring Options&rdquo;.
                </p>
              )}
            </div>

            {/* Venues & Services */}
            <div className="lg:col-span-4 bg-[#FFFEFC] border border-[#DED6DA] p-5 rounded-[2px]">
              <p className="leo-chapter-label text-[#917447] mb-3">
                Venue &amp; Service Concepts
              </p>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-1.5">
                    Venue Atmosphere ({results.venues.length})
                  </p>
                  {results.venues.length ? (
                    <ul className="space-y-1.5 text-sm text-[#302C31]">
                      {results.venues.slice(0, 3).map((v) => (
                        <li key={v.id}>
                          <span className="font-bold">{v.name}</span> — {v.atmosphere}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-[#706771]">
                      No venue category matched; select &ldquo;Not Yet Decided&rdquo; to inspect all 8 categories.
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-[#DED6DA]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-1.5">
                    Planning Support ({results.services.length})
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#302C31]">
                    {results.services.slice(0, 3).map((s) => (
                      <li key={s.id}>
                        <span className="font-bold">{s.number}. {s.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Fictional Portfolio Matches */}
            <div className="lg:col-span-4 bg-[#FFFEFC] border border-[#DED6DA] p-5 rounded-[2px]">
              <p className="leo-chapter-label text-[#917447] mb-3">
                Fictional Portfolio References ({results.portfolio.length})
              </p>
              {results.portfolio.length ? (
                <ul className="space-y-3">
                  {results.portfolio.slice(0, 3).map((p) => (
                    <li
                      key={p.id}
                      className="border-b border-[#DED6DA]/70 pb-2.5 last:border-b-0"
                    >
                      <p className="font-display text-lg text-[#392C3E]">
                        {p.title}
                      </p>
                      <p className="text-xs text-[#706771]">
                        {p.location} (Illustrative) · {p.style} · ~{p.sampleGuests} sample guests
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#706771]">
                  No fictional portfolio story combines those exact style and guest count filters. Reset filters to view all 12 concepts.
                </p>
              )}
            </div>
          </div>
        )}

        <DemoNotice className="mt-6">
          Discovery filters match static demonstration inspirations only and do not verify actual venue availability, operational capacity or event feasibility.
        </DemoNotice>
      </div>
    </section>
  );
}
