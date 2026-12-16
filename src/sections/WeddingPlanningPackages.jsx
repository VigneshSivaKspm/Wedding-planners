import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  PLANNING_PACKAGES,
  PACKAGE_PRICING_DISCLAIMER,
} from '../data/planningPackages';
import { formatINR } from '../utils/formatPrice';

export function WeddingPlanningPackages({ onSelectConsultation }) {
  return (
    <section
      id="packages"
      className="leo-section bg-[#FAF8F5] border-b border-[#DED6DA]"
    >
      <div className="leo-container">
        <SectionHeading
          chapter="CHAPTER XXI — DIFFERENT JOURNEYS, BEAUTIFUL CELEBRATIONS"
          title="Thoughtful Planning for Your Kind of Forever."
          description="Illustrative wedding planning professional fee concepts clearly distinguished from total wedding expenditure."
        />

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {PLANNING_PACKAGES.map((pkg, idx) => {
            const isFeatured = pkg.prominent;
            return (
              <article
                key={pkg.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 80}
                className={`flex flex-col justify-between p-6 rounded-[2px] border ${
                  isFeatured
                    ? 'bg-[#392C3E] text-[#FAF8F5] border-[#D8C3A1] shadow-xl'
                    : 'bg-[#FFFEFC] text-[#302C31] border-[#DED6DA]'
                }`}
              >
                <div>
                  <div className="leo-photo-frame aspect-[4/3] mb-5">
                    <ImageWithFallback
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <p
                    className={`text-xs font-bold uppercase tracking-[0.16em] ${
                      isFeatured ? 'text-[#D8C3A1]' : 'text-[#917447]'
                    }`}
                  >
                    Package {pkg.number} · {pkg.feeLabel}
                  </p>
                  <h3
                    className={`font-display text-2xl sm:text-3xl mt-1.5 ${
                      isFeatured ? 'text-[#FAF8F5]' : 'text-[#392C3E]'
                    }`}
                  >
                    {pkg.title}
                  </h3>

                  <div
                    className={`mt-4 pb-4 border-b ${
                      isFeatured ? 'border-[#504153]' : 'border-[#DED6DA]'
                    }`}
                  >
                    {pkg.startingFee !== null ? (
                      <p
                        className={`leo-package-price ${
                          isFeatured ? 'text-[#FAF8F5]' : 'text-[#875363]'
                        }`}
                      >
                        <span className="block text-xs font-body font-bold uppercase tracking-widest mb-1">
                          From
                        </span>
                        {formatINR(pkg.startingFee)}
                      </p>
                    ) : (
                      <p
                        className={`font-display text-2xl sm:text-3xl ${
                          isFeatured ? 'text-[#D8C3A1]' : 'text-[#875363]'
                        }`}
                      >
                        {pkg.feeLabel}
                      </p>
                    )}
                    <p
                      className={`mt-2 text-xs ${
                        isFeatured ? 'text-[#DED6DA]' : 'text-[#706771]'
                      }`}
                    >
                      {pkg.suitableFor}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <span
                          className={
                            isFeatured ? 'text-[#D8C3A1]' : 'text-[#875363]'
                          }
                        >
                          &bull;
                        </span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4">
                  <PrimaryButton
                    variant={isFeatured ? 'darkSection' : 'secondary'}
                    className="w-full"
                    onClick={() =>
                      onSelectConsultation?.({ packageInterest: pkg.title })
                    }
                  >
                    {pkg.cta}
                  </PrimaryButton>
                </div>
              </article>
            );
          })}
        </div>

        <DemoNotice className="mt-10">{PACKAGE_PRICING_DISCLAIMER}</DemoNotice>
      </div>
    </section>
  );
}
