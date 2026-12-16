import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { FAQS } from '../data/faqs';

export function FAQ() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  return (
    <section
      id="faq"
      className="leo-section bg-[#FFFEFC] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XXXI — A LITTLE MORE CLARITY"
          title="Before Your Beautiful Journey Begins."
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-10 items-start">
          {/* Wedding Album Left Photograph */}
          <div className="lg:col-span-4 lg:sticky lg:top-24" data-aos="fade-right">
            <div className="leo-editorial-mat">
              <div className="leo-photo-frame aspect-[3/4]">
                <ImageWithFallback
                  src="/assets/images/floral/bride-babys-breath-bouquet.jpeg"
                  alt="Bride holding a delicate white bridal bouquet"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <p className="mt-3 text-xs text-[#706771] leading-relaxed">
              Clear answers distinguishing demonstration inspiration from real operational agreements.
            </p>
          </div>

          {/* Accessible Accordion */}
          <div className="lg:col-span-8 space-y-3" data-aos="fade-left">
            {FAQS.map((faq, idx) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              const btnId = `faq-btn-${faq.id}`;
              return (
                <div
                  key={faq.id}
                  className="border border-[#DED6DA] bg-[#FAF8F5] rounded-[2px]"
                >
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-[#F1E0E3]/40 transition-colors min-h-[56px]"
                    >
                      <span className="font-display text-lg sm:text-xl text-[#392C3E]">
                        <span className="text-[#875363] mr-2">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        {faq.question}
                      </span>
                      <span className="shrink-0 w-8 h-8 inline-flex items-center justify-center rounded-full border border-[#D8C3A1] text-[#392C3E]">
                        {isOpen ? (
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="px-5 pb-5 pt-1 text-sm sm:text-base text-[#302C31] leading-relaxed border-t border-[#DED6DA]/70"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
