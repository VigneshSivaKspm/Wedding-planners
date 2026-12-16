import React, { useMemo, useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { CategoryTabs } from '../components/CategoryTabs';
import { DemoNotice } from '../components/DemoNotice';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  GALLERY_ITEMS,
  GALLERY_CATEGORIES,
  GALLERY_NOTICE,
} from '../data/gallery';

export function FineArtWeddingGallery() {
  const [activeCat, setActiveCat] = useState('All Beautiful Moments');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const visibleItems = useMemo(() => {
    if (activeCat === 'All Beautiful Moments') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.categories.includes(activeCat));
  }, [activeCat]);

  return (
    <section
      id="gallery"
      className="leo-section bg-[#FFFEFC] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XXVIII — LOVE IN EVERY FRAME"
          title="Some Moments Speak Without Words."
          scriptAccent="The Beautiful Moments Collection"
        />

        <div className="mt-8">
          <CategoryTabs
            categories={GALLERY_CATEGORIES}
            active={activeCat}
            onChange={(cat) => {
              setActiveCat(cat);
              setLightboxIdx(null);
            }}
            label="Filter fine-art wedding gallery"
          />
        </div>

        {/* Asymmetric Editorial Masonry / Mosaic Grid */}
        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
          {visibleItems.map((item, idx) => {
            const isArch = idx % 7 === 0;
            const aspectClass =
              item.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]';
            return (
              <figure
                key={item.id}
                className="break-inside-avoid bg-[#FAF8F5] border border-[#DED6DA] p-2.5 rounded-[2px]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Open ${item.title} in gallery lightbox`}
                  className={`block w-full text-left cursor-pointer group focus-visible:outline-2 ${
                    isArch ? 'leo-arch-frame' : ''
                  }`}
                >
                  <div className={`leo-photo-frame ${aspectClass}`}>
                    <ImageWithFallback
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </button>
                <figcaption className="mt-2.5 px-1">
                  <p className="text-xs font-bold text-[#392C3E] leading-snug">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-[#706771] mt-0.5">
                    {item.categories.join(' · ')}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <DemoNotice className="mt-10">{GALLERY_NOTICE}</DemoNotice>
      </div>

      <GalleryLightbox
        items={visibleItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(nextIdx) => setLightboxIdx(nextIdx)}
      />
    </section>
  );
}
