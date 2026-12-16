import React, { useMemo, useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { CategoryTabs } from '../components/CategoryTabs';
import { EditorialTextLink } from '../components/EditorialTextLink';
import { InformationDialog } from '../components/InformationDialog';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  WEDDING_PORTFOLIO,
  PORTFOLIO_FILTER_CATEGORIES,
  PORTFOLIO_NOTICE,
} from '../data/weddingPortfolio';
import { getPortfolioByCategory } from '../utils/weddingSelectors';

export function SignatureWeddingPortfolio() {
  const [activeCategory, setActiveCategory] = useState('All Love Stories');
  const [selectedStory, setSelectedStory] = useState(null);

  const filtered = useMemo(
    () => getPortfolioByCategory(WEDDING_PORTFOLIO, activeCategory),
    [activeCategory]
  );

  const featuredStories = filtered.slice(0, 3);
  const supportingStories = filtered.slice(3);

  return (
    <section
      id="portfolio"
      className="leo-section bg-[#FAF8F5] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            chapter="CHAPTER IV — OUR ILLUSTRATIVE WEDDING ANTHOLOGY"
            title="Different Stories. Extraordinary Celebrations."
            scriptAccent="The Love Story Collection"
            description="Explore fictional wedding concepts inspired by timeless traditions, romantic destinations, elegant celebrations and the individuality of every love story."
          />
        </div>

        <div className="mt-8">
          <CategoryTabs
            categories={PORTFOLIO_FILTER_CATEGORIES}
            active={activeCategory}
            onChange={setActiveCategory}
            label="Filter fictional wedding portfolio"
          />
        </div>

        {/* Featured Wedding Stories (Asymmetric Magazine Spreads) */}
        <div className="mt-12 space-y-12">
          {featuredStories.map((story, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={story.id}
                data-aos="fade-up"
                className="grid lg:grid-cols-12 gap-8 items-center bg-[#FFFEFC] border border-[#DED6DA] p-5 sm:p-8 rounded-[2px]"
              >
                <div
                  className={`lg:col-span-7 ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="leo-photo-frame aspect-[16/10]">
                    <ImageWithFallback
                      src={story.image}
                      alt={story.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-5 space-y-4 ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#917447] font-bold">
                    <span>Fictional Concept {story.number}</span>
                    <span>{story.style}</span>
                  </div>

                  <h3 className="leo-portfolio-title text-[#392C3E]">
                    {story.title}
                  </h3>

                  <p className="text-xs uppercase tracking-[0.14em] text-[#706771] font-bold">
                    Illustrative Location: {story.location} · Sample Scale: ~{story.sampleGuests} Guests
                  </p>

                  <p className="text-sm sm:text-base text-[#302C31] leading-relaxed">
                    {story.story}
                  </p>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#706771] font-bold mb-2">
                      Creative Direction Swatches
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {story.paletteSwatches.map((hex, i) => (
                        <span
                          key={hex}
                          className="inline-flex items-center gap-1.5 px-2 py-1 border border-[#DED6DA] bg-[#FAF8F5] text-[11px]"
                        >
                          <span
                            className="w-3 h-3 rounded-full border border-black/15"
                            style={{ backgroundColor: hex }}
                          />
                          <span>{story.palette[i] || hex}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <EditorialTextLink onClick={() => setSelectedStory(story)}>
                      Open Wedding Story
                    </EditorialTextLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Supporting Anthology Stories */}
        {supportingStories.length > 0 && (
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {supportingStories.map((story, idx) => (
              <article
                key={story.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 75}
                className="flex flex-col justify-between bg-[#FFFEFC] border border-[#DED6DA] p-4 rounded-[2px]"
              >
                <div>
                  <div className="leo-photo-frame aspect-[4/3] mb-4">
                    <ImageWithFallback
                      src={story.image}
                      alt={story.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#917447] font-bold">
                    {story.number} · {story.location} · ~{story.sampleGuests} Guests
                  </p>
                  <h3 className="font-display text-2xl text-[#392C3E] mt-1.5">
                    {story.title}
                  </h3>
                  <p className="text-xs font-bold text-[#875363] mt-1">
                    {story.style}
                  </p>
                  <p className="mt-2.5 text-sm text-[#554E56] leading-relaxed">
                    {story.story}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#DED6DA]">
                  <EditorialTextLink onClick={() => setSelectedStory(story)}>
                    View Story Details
                  </EditorialTextLink>
                </div>
              </article>
            ))}
          </div>
        )}

        <DemoNotice className="mt-10">{PORTFOLIO_NOTICE}</DemoNotice>
      </div>

      {/* Wedding Story Detail Dialog */}
      <InformationDialog
        open={Boolean(selectedStory)}
        onClose={() => setSelectedStory(null)}
        title={selectedStory?.title || ''}
        eyebrow={
          selectedStory
            ? `Fictional Wedding Concept ${selectedStory.number} · ${selectedStory.location}`
            : ''
        }
      >
        {selectedStory && (
          <div className="space-y-6">
            <div className="leo-photo-frame aspect-[16/9]">
              <ImageWithFallback
                src={selectedStory.image}
                alt={selectedStory.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-3 bg-[#FAF8F5] border border-[#DED6DA] p-4 text-center rounded-[2px]">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#706771] font-bold">
                  Illustrative Location
                </p>
                <p className="font-display text-lg text-[#392C3E] mt-0.5">
                  {selectedStory.location}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#706771] font-bold">
                  Wedding Style
                </p>
                <p className="font-display text-lg text-[#392C3E] mt-0.5">
                  {selectedStory.style}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#706771] font-bold">
                  Sample Guests
                </p>
                <p className="font-display text-lg text-[#392C3E] mt-0.5">
                  ~{selectedStory.sampleGuests}
                </p>
              </div>
            </div>

            <p className="text-base text-[#302C31] leading-relaxed">
              {selectedStory.story}
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="border border-[#DED6DA] p-4 rounded-[2px]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-2">
                  Decoration Inspiration
                </h4>
                <ul className="space-y-1.5 text-sm text-[#302C31]">
                  {selectedStory.visualHighlights.map((h) => (
                    <li key={h}>&bull; {h}</li>
                  ))}
                </ul>
              </div>
              <div className="border border-[#DED6DA] p-4 rounded-[2px]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#392C3E] mb-2">
                  Illustrative Planning Services
                </h4>
                <ul className="space-y-1.5 text-sm text-[#302C31]">
                  {selectedStory.illustrativeServices.map((s) => (
                    <li key={s}>&bull; {s}</li>
                  ))}
                </ul>
              </div>
            </div>

            <DemoNotice>{PORTFOLIO_NOTICE}</DemoNotice>
          </div>
        )}
      </InformationDialog>
    </section>
  );
}
