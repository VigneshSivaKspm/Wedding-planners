# LEO Weddings — Wedding Planning & Creative Design Website Demonstration

**Tagline:** *Your Love Story. Our Beautiful Creation.*  
**Creative Direction:** *The Wedding Anthology — Love, Art & Timeless Celebrations*

---

## Project Overview

LEO Weddings is a frontend-only single-page luxury wedding planning and bespoke wedding design demonstration built with React, Vite, JavaScript ES6+, Tailwind CSS v4, AOS (Animate On Scroll), and Lucide React. Styled after fine-art bridal publications and handcrafted wedding anthologies, the application showcases 37 editorial sections covering South Indian traditional concepts, heritage luxury celebrations, destination wedding inspirations across India, interactive moodboard curation, budget allocation previews, planning packages, and a non-collecting consultation preview.

> **Important Demonstration Notice:** LEO Weddings is a fictional portfolio website created solely for demonstration purposes. All projects, package fees, locations, venue inspirations, team profiles, couple perspectives, and contact placeholders are illustrative. No backend, database, booking, payment, or personal data collection exists.

---

## Mandatory Brand Identity & Developer Attribution

- **Business Name:** `LEO Weddings`
- **Official Logo:** `https://www.legendaryone.in/logo.png` stored locally at `public/assets/branding/logo.png` (and mirrored as the browser favicon), displayed unaltered in proportions and colour alongside `LEO Weddings`.
- **Mandatory Footer Attribution:** `Crafted By Legendary One` (where only `Legendary One` links to `https://www.legendaryone.in/` using the independent `--legendary-one-gradient` CSS custom property, centred on a single line at the absolute bottom of the footer via `src/components/DeveloperCredit.jsx`).

---

## Technology Stack

- **Framework:** React 19 (`react`, `react-dom`) + Vite 8 (`@vitejs/plugin-react`)
- **Language:** JavaScript ES6+ (No TypeScript)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + modular editorial CSS files under `src/styles/`
- **Typography:** Bodoni Moda (Display), Lato (Body & UI), Pinyon Script (Calligraphic accents), Noto Serif Tamil & Noto Sans Tamil (Tamil passages)
- **Animations:** AOS (`aos`) with `prefers-reduced-motion` support (`src/hooks/useReducedMotion.js`)
- **Icons:** Lucide React (`lucide-react`) + bespoke lightweight inline SVG botanical & atlas illustrations
- **Deployment:** Configured with `vercel.json` for Vite static output (`dist/`) and `X-Robots-Tag: noindex, nofollow`.

---

## Installation, Development & Production Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

---

## Project Structure

```text
leo-weddings/
├── public/
│   └── assets/
│       ├── branding/logo.png
│       └── images/
│           ├── arch/ beach/ ceremony/ decor/ destinations/
│           ├── floral/ garden/ groom/ haldi/ hero/ luxury/
│           ├── mandap/ mehendi/ reception/ rings/ stages/
│           ├── stationery/ studio/ traditional/ venues/
├── src/
│   ├── config/
│   │   ├── brand.js
│   │   └── theme.js
│   ├── data/
│   │   ├── budgetAllocations.js
│   │   ├── budgetScenarios.js
│   │   ├── bridalAndGroomExperiences.js
│   │   ├── consultationOptions.js
│   │   ├── coordinationConsiderations.js
│   │   ├── couplePerspectives.js
│   │   ├── coverageLocations.js
│   │   ├── decorConcepts.js
│   │   ├── destinations.js
│   │   ├── entertainmentConcepts.js
│   │   ├── faqs.js
│   │   ├── floralStyles.js
│   │   ├── gallery.js
│   │   ├── hospitalityFeatures.js
│   │   ├── intimateWeddingConcepts.js
│   │   ├── journalArticles.js
│   │   ├── lightingStyles.js
│   │   ├── luxuryWeddingConcepts.js
│   │   ├── moodboardAssets.js
│   │   ├── photographyConcepts.js
│   │   ├── planningPackages.js
│   │   ├── planningTimeline.js
│   │   ├── stageDesigns.js
│   │   ├── stationeryStyles.js
│   │   ├── traditionalWeddingConcepts.js
│   │   ├── venueCategories.js
│   │   ├── venueLayout.js
│   │   ├── weddingChapters.js
│   │   ├── weddingColourPalettes.js
│   │   ├── weddingDayChapters.js
│   │   ├── weddingDifferentiators.js
│   │   ├── weddingPhilosophy.js
│   │   ├── weddingPortfolio.js
│   │   ├── weddingServices.js
│   │   ├── weddingStationery.js
│   │   ├── weddingStyles.js
│   │   ├── weddingTeam.js
│   │   └── weddingThemes.js
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   ├── useBodyScrollLock.js
│   │   └── useReducedMotion.js
│   ├── utils/
│   │   ├── calculateDemoBudget.js
│   │   ├── filterWeddingConcepts.js
│   │   ├── formatPrice.js
│   │   ├── moodboardSelectors.js
│   │   └── weddingSelectors.js
│   ├── styles/
│   │   ├── globals.css
│   │   ├── wedding-editorial.css
│   │   ├── anthology-layouts.css
│   │   ├── fine-art-photography.css
│   │   ├── botanical-elements.css
│   │   ├── moodboard-studio.css
│   │   ├── wedding-stationery.css
│   │   ├── bilingual-typography.css
│   │   ├── animations.css
│   │   └── developer-credit.css
│   ├── components/
│   └── sections/
├── ASSET_SOURCES.md
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

---

## Core Feature Architecture & Disclaimers

1. **Centralised Configuration (`src/config/brand.js`, `src/config/theme.js`):** Houses business identity, official logo paths, navigation menus, contact placeholders, colour tokens, typography stacks, and AOS parameters.
2. **Wedding Discovery & Anthology Portfolio (`WeddingDiscoverySection`, `SignatureWeddingPortfolio`):** Static React filtering across 12 fictional stories (3 featured, 9 supporting), guest-count brackets, and venue types, plus accessible story dialogs.
3. **Interactive Moodboard Atelier (`InteractiveMoodboardStudio`):** 8 predefined preference steps dynamically updating visual theme, floral, venue, stage, stationery, and palette swatches in temporary React state (`src/utils/moodboardSelectors.js`), transferring non-personal selections directly to the Consultation Preview.
4. **Illustrative Budget Allocation (`WeddingBudgetAllocation`):** Calculates hypothetical INR category distributions (`35%` Venue & Catering, `20%` Décor & Florals, `10%` Photo/Cinema, `10%` Attire, `10%` Planning, `5%` Entertainment, `5%` Hospitality, `5%` Contingency = `100%`) via `src/utils/calculateDemoBudget.js`.
5. **Planning Packages (`WeddingPlanningPackages`):** 6 editorial package concepts (`₹49,999` to `₹3,49,999` plus `null` custom scope on Package 06), explicitly distinguishing planning professional fees from total wedding expenditure.
6. **Data Protection & Privacy (`WeddingConsultation`):** Partner names, phone numbers, email addresses, and free-text notes are non-editable (`disabled` + `readOnly`). No wedding dates, private addresses, `localStorage`, `sessionStorage`, analytics trackers, or network submissions are used.
7. **Cultural & Photography Care:** Tamil typography (`Noto Serif Tamil` & `Noto Sans Tamil`), respectful South Indian cultural summaries without claiming universal ceremony sequences or officiant authority, and documented Pexels/Unsplash licences in [ASSET_SOURCES.md](./ASSET_SOURCES.md).

---

## Verification Results

- **Linter (`npm run lint` / `oxlint`):** `Found 0 warnings and 0 errors` across 106 files.
- **Production Build (`npm run build` / `vite build`):** Succeeded in `1.34s`, producing code-split production bundles in `dist/`.
- **Asset Reference Check:** 230 `/assets/...` references verified across `src/` with `0` missing files in `public/`.
- **Budget Calculation Verification:** Confirmed `BUDGET_ALLOCATIONS` sums to `100%` and `calculateDemoBudget` matches exact scenario totals across all 8 `BUDGET_SCENARIOS`.
- **Known Limitations / Untested Items:** Live browser viewport rendering and Lighthouse audits (320px–1920px, keyboard-only traversal, and live preview visual checks) were not executed in Chrome DevTools because Chrome remote debugging (`DevToolsActivePort`) was unavailable in this environment.
#   W e d d i n g - p l a n n e r s  
 