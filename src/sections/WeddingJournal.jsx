import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { EditorialTextLink } from '../components/EditorialTextLink';
import { InformationDialog } from '../components/InformationDialog';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { JOURNAL_ARTICLES, JOURNAL_NOTICE } from '../data/journalArticles';

export function WeddingJournal() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  const featured = JOURNAL_ARTICLES[0];
  const rest = JOURNAL_ARTICLES.slice(1);

  return (
    <section
      id="journal"
      className="leo-section bg-[#FAF8F5] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XXVII — STORIES, IDEAS AND INSPIRATION"
          title="Beautiful Thoughts for Your Beautiful Beginning."
          scriptAccent="The Wedding Journal"
        />

        {/* Dominant Featured Article */}
        <article
          data-aos="fade-up"
          className="mt-12 grid lg:grid-cols-12 gap-8 items-center bg-[#FFFEFC] border border-[#D8C3A1] p-5 sm:p-8 rounded-[2px]"
        >
          <div className="lg:col-span-7">
            <div className="leo-photo-frame aspect-[16/10]">
              <ImageWithFallback
                src={featured.image}
                alt={featured.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#917447]">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              Featured Guide · {featured.category} · {featured.readTime}
            </p>
            <h3 className="font-display text-3xl text-[#392C3E]">
              {featured.title}
            </h3>
            <p className="text-sm sm:text-base text-[#554E56] leading-relaxed">
              {featured.excerpt}
            </p>
            <EditorialTextLink onClick={() => setSelectedArticle(featured)}>
              Read More
            </EditorialTextLink>
          </div>
        </article>

        {/* Supporting Editorial Directory (Articles 02 - 10) */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((article, idx) => (
            <article
              key={article.id}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 70}
              className="flex flex-col justify-between bg-[#FFFEFC] border border-[#DED6DA] p-5 rounded-[2px]"
            >
              <div>
                <div className="leo-photo-frame aspect-[16/10] mb-4">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#917447] font-bold">
                  <span>
                    {article.number} · {article.category}
                  </span>
                  <span>{article.readTime}</span>
                </div>
                <h4 className="font-display text-xl sm:text-2xl text-[#392C3E] mt-2">
                  {article.title}
                </h4>
                <p className="mt-2 text-sm text-[#554E56] leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#DED6DA]">
                <EditorialTextLink onClick={() => setSelectedArticle(article)}>
                  Read More
                </EditorialTextLink>
              </div>
            </article>
          ))}
        </div>

        <DemoNotice className="mt-8">{JOURNAL_NOTICE}</DemoNotice>
      </div>

      {/* Article Reader Dialog */}
      <InformationDialog
        open={Boolean(selectedArticle)}
        onClose={() => setSelectedArticle(null)}
        title={selectedArticle?.title || ''}
        eyebrow={
          selectedArticle
            ? `Journal ${selectedArticle.number} · ${selectedArticle.category} · ${selectedArticle.readTime}`
            : ''
        }
      >
        {selectedArticle && (
          <div className="space-y-5">
            <div className="leo-photo-frame aspect-[16/9]">
              <ImageWithFallback
                src={selectedArticle.image}
                alt={selectedArticle.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-4 text-base text-[#302C31] leading-relaxed">
              {selectedArticle.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <DemoNotice>{JOURNAL_NOTICE}</DemoNotice>
          </div>
        )}
      </InformationDialog>
    </section>
  );
}
