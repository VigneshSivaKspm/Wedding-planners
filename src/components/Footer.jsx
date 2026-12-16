import React, { useState } from 'react';
import { BRAND } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { FloralDivider } from './BotanicalIllustration';
import { DeveloperCredit } from './DeveloperCredit';
import { InformationDialog } from './InformationDialog';
import { PACKAGE_PRICING_DISCLAIMER } from '../data/planningPackages';
import { PORTFOLIO_NOTICE } from '../data/weddingPortfolio';

const LEGAL_DIALOG_CONTENT = {
  privacy: {
    title: 'Privacy Policy — Demo',
    eyebrow: 'Demonstration Website Notice',
    body: [
      'LEO Weddings is a frontend-only portfolio demonstration website. No personal data, partner names, phone numbers, email addresses, wedding dates, guest lists, photographs or financial account details are collected, stored or transmitted.',
      'All interactive moodboard preferences and consultation preview selections live exclusively in temporary browser React state and reset immediately upon page reload or reset.',
      'No cookies for advertising, tracking pixels, analytics beacons or external API submissions are present on this website.',
    ],
  },
  terms: {
    title: 'Terms & Conditions — Demo',
    eyebrow: 'Demonstration Scope',
    body: [
      'All business descriptions, package fees, wedding portfolio concepts, destination inspirations, timelines, team profiles and studio contact details displayed on LEO Weddings are fictional examples created for website design demonstration.',
      'This site does not constitute a commercial wedding planning offer, venue availability confirmation, vendor endorsement or binding contract.',
    ],
  },
  pricing: {
    title: 'Wedding Pricing Disclaimer',
    eyebrow: 'Illustrative Fee Guidance',
    body: [PACKAGE_PRICING_DISCLAIMER],
  },
  portfolio: {
    title: 'Portfolio Disclaimer',
    eyebrow: 'Fictional Anthology Notice',
    body: [PORTFOLIO_NOTICE],
  },
};

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const [legalModal, setLegalModal] = useState(null);
  const activeDialog = legalModal ? LEGAL_DIALOG_CONTENT[legalModal] : null;

  return (
    <footer className="bg-[#241C2A] text-[#FAF8F5] border-t border-[#504153]">
      {/* Top Anthology Closing Statement */}
      <div className="bg-[#392C3E] py-16 sm:py-20 border-b border-[#504153]">
        <div className="leo-container text-center">
          <p className="font-display text-3xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#FAF8F5]">
            A Beautiful Celebration.
            <br />
            A Meaningful Beginning.
            <br />
            A Lifetime of Memories.
          </p>
          <p className="font-script text-3xl sm:text-4xl text-[#D8C3A1] mt-5">
            {BRAND.tagline}
          </p>
          <FloralDivider dark className="mt-8 max-w-md mx-auto" />
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="leo-container py-14 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="dark" size="footer" showTagline />
            <p className="text-sm text-[#DED6DA] leading-relaxed pt-2">
              A bespoke wedding planning and creative design website demonstration
              celebrating meaningful traditions, beautiful wedding concepts,
              thoughtful hospitality and extraordinary visual experiences.
            </p>
            <div className="pt-2">
              <p className="text-xs uppercase tracking-[0.16em] text-[#D8C3A1] font-bold mb-2">
                Social Destinations (Demo Placeholders)
              </p>
              <div className="flex flex-wrap gap-3 text-xs text-[#DED6DA]">
                {BRAND.socialPlaceholders.map((s) => (
                  <span
                    key={s.id}
                    className="px-2.5 py-1 border border-[#504153] rounded-[2px]"
                    title={`${s.label} — demonstration placeholder`}
                  >
                    {s.label} (Demo)
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#D8C3A1] font-bold mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2 text-sm text-[#EAE4EC]">
              {[
                ['Home', '#top'],
                ['Our Story', '#our-story'],
                ['Wedding Planning Services', '#planning-services'],
                ['Wedding Portfolio', '#portfolio'],
                ['Wedding Themes', '#theme-lookbook'],
                ['Design Studio', '#moodboard-studio'],
                ['Journal', '#journal'],
                ['Gallery', '#gallery'],
                ['Contact', '#contact'],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="hover:text-[#D8C3A1] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#D8C3A1] font-bold mb-4">
              Wedding Services
            </h3>
            <ul className="space-y-2 text-sm text-[#EAE4EC]">
              {[
                ['Complete Wedding Planning', '#planning-services'],
                ['Wedding Design and Styling', '#planning-services'],
                ['Venue Coordination', '#venue-explorer'],
                ['Traditional Wedding Concepts', '#traditional-weddings'],
                ['Destination Weddings', '#destination-weddings'],
                ['Wedding Décor', '#floral-decor'],
                ['Vendor Coordination', '#planning-services'],
                ['Guest Hospitality', '#guest-hospitality'],
                ['Wedding Stationery', '#stationery'],
                ['Wedding Day Coordination', '#wedding-day'],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="hover:text-[#D8C3A1] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#D8C3A1] font-bold mb-4">
              Wedding Inspiration &amp; Contact
            </h3>
            <ul className="space-y-1.5 text-sm text-[#EAE4EC] mb-5">
              {[
                ['Traditional South Indian Weddings', '#traditional-weddings'],
                ['Royal Heritage Weddings', '#luxury-weddings'],
                ['Intimate Weddings', '#intimate-weddings'],
                ['Stage and Mandap Designs', '#stage-mandap'],
                ['Wedding Moodboard Studio', '#moodboard-studio'],
                ['Wedding Planning Timeline', '#planning-timeline'],
                ['Wedding Package Concepts', '#packages'],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="hover:text-[#D8C3A1] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="border-t border-[#504153] pt-4 space-y-1 text-xs text-[#DED6DA]">
              <p className="font-bold text-[#FAF8F5]">
                {BRAND.contact.studioLocation}
              </p>
              <p>{BRAND.contact.telephonePlaceholder}</p>
              <p>{BRAND.contact.generalEmail}</p>
              <p>{BRAND.contact.planningEmail}</p>
              <p className="pt-1 text-[#C7B9D6]">
                Sample Studio Hours: Monday–Saturday, 10 AM–7 PM
              </p>
            </div>
          </div>
        </div>

        {/* Mandatory Disclaimer */}
        <div className="mt-12 pt-6 border-t border-[#504153] space-y-4">
          <p className="text-xs text-[#DED6DA] leading-relaxed">
            LEO Weddings is a fictional wedding planning website created solely
            for portfolio and demonstration purposes. All wedding services,
            portfolio projects, locations, venue concepts, planning fees, guest
            counts, wedding designs, team profiles, testimonials and contact
            information are illustrative. No actual wedding planning
            operations, bookings, venue reservations, vendor partnerships or
            commercial offers are represented.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#EAE4EC]">
            <p>&copy; {CURRENT_YEAR} {BRAND.businessName}. All Rights Reserved.</p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="underline underline-offset-4 hover:text-[#D8C3A1] cursor-pointer"
              >
                Privacy Policy — Demo
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="underline underline-offset-4 hover:text-[#D8C3A1] cursor-pointer"
              >
                Terms &amp; Conditions — Demo
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('pricing')}
                className="underline underline-offset-4 hover:text-[#D8C3A1] cursor-pointer"
              >
                Wedding Pricing Disclaimer
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('portfolio')}
                className="underline underline-offset-4 hover:text-[#D8C3A1] cursor-pointer"
              >
                Portfolio Disclaimer
              </button>
              <span className="px-2 py-0.5 border border-[#504153] text-[#D8C3A1] uppercase tracking-wider">
                Demonstration Website
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mandatory Developer Attribution Row */}
      <DeveloperCredit />

      <InformationDialog
        open={Boolean(activeDialog)}
        onClose={() => setLegalModal(null)}
        title={activeDialog?.title || ''}
        eyebrow={activeDialog?.eyebrow || ''}
      >
        <div className="space-y-4 text-sm sm:text-base text-[#302C31] leading-relaxed">
          {activeDialog?.body.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </InformationDialog>
    </footer>
  );
}
