import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ColourPalette } from '../components/ColourPalette';
import { EditorialTextLink } from '../components/EditorialTextLink';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { WEDDING_THEMES } from '../data/weddingThemes';

export function WeddingThemeLookbook({ onExploreTheme }) {
  return (
    <section
      id="theme-lookbook"
      className="leo-section bg-[#EEE8F4]/55 border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER X — A CELEBRATION OF PERSONAL STYLE"
          title="Find the Beauty That Feels Like You."
          scriptAccent="The Wedding Aesthetic Library"
        />

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WEDDING_THEMES.map((theme, idx) => {
            const isArch = idx % 3 === 1;
            return (
              <article
                key={theme.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 80}
                className="flex flex-col justify-between bg-[#FFFEFC] border border-[#DED6DA] p-5 rounded-[2px]"
              >
                <div>
                  <div
                    className={`leo-photo-frame aspect-[4/3] mb-5 ${
                      isArch ? 'leo-arch-frame' : ''
                    }`}
                  >
                    <ImageWithFallback
                      src={theme.image}
                      alt={theme.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6C557F]">
                    Theme {theme.number}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#392C3E] mt-1">
                    {theme.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#554E56]">
                    {theme.description}
                  </p>

                  <div className="mt-4">
                    <ColourPalette swatches={theme.palette} compact />
                  </div>

                  <dl className="mt-4 pt-4 border-t border-[#DED6DA] space-y-2 text-xs text-[#302C31]">
                    <div>
                      <dt className="font-bold uppercase tracking-wider text-[#706771]">
                        Florals
                      </dt>
                      <dd>{theme.floralInspiration}</dd>
                    </div>
                    <div>
                      <dt className="font-bold uppercase tracking-wider text-[#706771]">
                        Textures &amp; Stationery
                      </dt>
                      <dd>
                        {theme.textureInspiration} · {theme.stationeryConcept}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-bold uppercase tracking-wider text-[#706771]">
                        Suitable Venues
                      </dt>
                      <dd>{theme.suitableVenues.join(' · ')}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 pt-3 border-t border-[#DED6DA]">
                  <EditorialTextLink onClick={() => onExploreTheme?.(theme.id)}>
                    Explore This Theme
                  </EditorialTextLink>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
