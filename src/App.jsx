import React, { Suspense, lazy, useEffect, useState } from 'react';
import AOS from 'aos';
import { THEME_TOKENS } from './config/theme';
import { useReducedMotion } from './hooks/useReducedMotion';
import { Header } from './components/Header';
import { ScrollToTop } from './components/ScrollToTop';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { WeddingStudioIntro } from './sections/WeddingStudioIntro';
import { WeddingDiscoverySection } from './sections/WeddingDiscoverySection';
import { WeddingPlanningServices } from './sections/WeddingPlanningServices';
import { WeddingPhilosophy } from './sections/WeddingPhilosophy';
import { SignatureWeddingPortfolio } from './sections/SignatureWeddingPortfolio';
import { TraditionalSouthIndianWeddings } from './sections/TraditionalSouthIndianWeddings';
import { LuxuryAndRoyalWeddings } from './sections/LuxuryAndRoyalWeddings';
import { DestinationWeddings } from './sections/DestinationWeddings';
import { IntimateWeddings } from './sections/IntimateWeddings';
import { WeddingCelebrationChapters } from './sections/WeddingCelebrationChapters';
import { WeddingThemeLookbook } from './sections/WeddingThemeLookbook';
import { InteractiveMoodboardStudio } from './sections/InteractiveMoodboardStudio';
import { StageAndMandapDesigns } from './sections/StageAndMandapDesigns';
import { FloralStylingAndDecor } from './sections/FloralStylingAndDecor';
import { WeddingVenueExplorer } from './sections/WeddingVenueExplorer';
import { BridalAndGroomExperience } from './sections/BridalAndGroomExperience';
import { PhotographyAndEntertainment } from './sections/PhotographyAndEntertainment';
import { GuestHospitality } from './sections/GuestHospitality';
import { WeddingStationery } from './sections/WeddingStationery';
import { WeddingPlanningTimeline } from './sections/WeddingPlanningTimeline';
import { WeddingDayExperience } from './sections/WeddingDayExperience';
import { WeddingPlanningTeam } from './sections/WeddingPlanningTeam';
import { CoordinationAwareness } from './sections/CoordinationAwareness';
import { RegionalCoverage } from './sections/RegionalCoverage';
import { WhyChooseLEO } from './sections/WhyChooseLEO';
import { CouplePerspectives } from './sections/CouplePerspectives';
import { FAQ } from './sections/FAQ';
import { FinalCTA } from './sections/FinalCTA';
import { Contact } from './sections/Contact';
import { WEDDING_THEMES } from './data/weddingThemes';
import { DEFAULT_MOODBOARD_STATE } from './data/moodboardAssets';
import { INITIAL_CONSULTATION_STATE } from './data/consultationOptions';

const WeddingBudgetAllocation = lazy(() =>
  import('./sections/WeddingBudgetAllocation').then((m) => ({
    default: m.WeddingBudgetAllocation,
  }))
);
const WeddingPlanningPackages = lazy(() =>
  import('./sections/WeddingPlanningPackages').then((m) => ({
    default: m.WeddingPlanningPackages,
  }))
);
const WeddingJournal = lazy(() =>
  import('./sections/WeddingJournal').then((m) => ({
    default: m.WeddingJournal,
  }))
);
const FineArtWeddingGallery = lazy(() =>
  import('./sections/FineArtWeddingGallery').then((m) => ({
    default: m.FineArtWeddingGallery,
  }))
);
const WeddingConsultation = lazy(() =>
  import('./sections/WeddingConsultation').then((m) => ({
    default: m.WeddingConsultation,
  }))
);

function SectionLoadingFallback() {
  return (
    <div className="leo-container py-16 text-center text-sm text-[#706771]">
      Loading wedding anthology section&hellip;
    </div>
  );
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [moodboard, setMoodboard] = useState(DEFAULT_MOODBOARD_STATE);
  const [consultation, setConsultation] = useState(INITIAL_CONSULTATION_STATE);

  useEffect(() => {
    AOS.init({
      ...THEME_TOKENS.aos,
      disable: prefersReducedMotion,
    });
  }, [prefersReducedMotion]);

  const scrollToElement = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleExploreThemeInMoodboard = (themeId) => {
    setMoodboard((prev) => ({ ...prev, themeId }));
    scrollToElement('moodboard-studio');
  };

  const handleTransferMoodboardToConsultation = (mb) => {
    const themeObj = WEDDING_THEMES.find((t) => t.id === mb.themeId);
    setConsultation((prev) => ({
      ...prev,
      weddingStyle: mb.weddingStyle,
      weddingTheme: themeObj ? themeObj.title : prev.weddingTheme,
      venueCategory: mb.venueAtmosphere,
    }));
    scrollToElement('consultation-preview');
  };

  const handleApplyToConsultation = (patch) => {
    setConsultation((prev) => ({ ...prev, ...patch }));
    scrollToElement('consultation-preview');
  };

  return (
    <div className="leo-page-shell min-h-screen flex flex-col">
      <a href="#main-content" className="skip-to-content">
        Skip to Main Content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
        <WeddingStudioIntro />
        <WeddingDiscoverySection
          onApplyToConsultation={handleApplyToConsultation}
        />
        <WeddingPlanningServices
          onSelectConsultation={handleApplyToConsultation}
        />
        <WeddingPhilosophy />
        <SignatureWeddingPortfolio />
        <TraditionalSouthIndianWeddings
          onSelectConsultation={handleApplyToConsultation}
        />
        <LuxuryAndRoyalWeddings />
        <DestinationWeddings onSelectConsultation={handleApplyToConsultation} />
        <IntimateWeddings />
        <WeddingCelebrationChapters />
        <WeddingThemeLookbook
          onExploreTheme={handleExploreThemeInMoodboard}
        />
        <InteractiveMoodboardStudio
          moodboard={moodboard}
          setMoodboard={setMoodboard}
          onTransferToConsultation={handleTransferMoodboardToConsultation}
        />
        <StageAndMandapDesigns />
        <FloralStylingAndDecor />
        <WeddingVenueExplorer onSelectConsultation={handleApplyToConsultation} />
        <BridalAndGroomExperience />
        <PhotographyAndEntertainment />
        <GuestHospitality />
        <WeddingStationery />
        <WeddingPlanningTimeline />
        <Suspense fallback={<SectionLoadingFallback />}>
          <WeddingBudgetAllocation />
          <WeddingPlanningPackages
            onSelectConsultation={handleApplyToConsultation}
          />
        </Suspense>
        <WeddingDayExperience />
        <WeddingPlanningTeam />
        <CoordinationAwareness />
        <RegionalCoverage />
        <WhyChooseLEO />
        <Suspense fallback={<SectionLoadingFallback />}>
          <WeddingJournal />
          <FineArtWeddingGallery />
        </Suspense>
        <CouplePerspectives />
        <Suspense fallback={<SectionLoadingFallback />}>
          <WeddingConsultation
            consultation={consultation}
            setConsultation={setConsultation}
          />
        </Suspense>
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
