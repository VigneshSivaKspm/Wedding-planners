import React from 'react';
import { PrimaryButton } from '../components/PrimaryButton';
import { FloralDivider } from '../components/BotanicalIllustration';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="relative bg-[#241C2A] text-[#FAF8F5] overflow-hidden border-b border-[#504153]"
    >
      <div className="absolute inset-0">
        <ImageWithFallback
          src="/assets/images/luxury/ballroom-chandelier-venue.jpeg"
          alt="Romantic chandelier-lit celebration venue at dusk"
          className="w-full h-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#241C2A] via-[#241C2A]/75 to-[#392C3E]/80"
          aria-hidden="true"
        />
      </div>

      <div className="relative leo-container py-24 sm:py-32 text-center">
        <p
          className="font-script text-3xl sm:text-5xl text-[#D8C3A1]"
          data-aos="fade-up"
        >
          And so, the beautiful story begins.
        </p>

        <h2
          className="leo-hero-h1 text-[#FAF8F5] mt-4 max-w-4xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Your Forever Deserves Something Extraordinary.
        </h2>

        <p
          lang="ta"
          className="leo-tamil-serif mt-6 text-lg sm:text-xl text-[#F1E0E3]"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          உங்கள் வாழ்வின் அழகான தொடக்கம், உங்கள் விருப்பம் போல.
        </p>

        <p
          className="mt-5 text-base sm:text-lg text-[#EAE4EC] max-w-2xl mx-auto leading-relaxed"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Explore meaningful traditions, beautiful wedding designs, extraordinary
          destinations and thoughtfully planned celebrations inspired by the
          uniqueness of your love story.
        </p>

        <FloralDivider dark className="my-8 max-w-sm mx-auto" />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <PrimaryButton href="#consultation-preview" variant="darkSection">
            Begin Your Wedding Story
          </PrimaryButton>
          <PrimaryButton href="#theme-lookbook" variant="darkOutline">
            Explore Wedding Inspirations
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}
