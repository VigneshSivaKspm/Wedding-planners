export const SERVICE_DISCLAIMER =
  'Illustrative wedding planning service concept for demonstration only. Does not imply that any specific vendor, venue, professional or service is actually available.';

export const WEDDING_SERVICES = [
  {
    id: 'complete-wedding-planning',
    number: '01',
    title: 'Complete Wedding Planning',
    category: 'Full-Scope Planning',
    supportTags: ['Complete Wedding Planning'],
    shortDescription:
      'A comprehensive planning concept bringing together wedding design, venue exploration, vendor coordination, celebration timelines and guest hospitality.',
    detailedDescription:
      'Complete Wedding Planning represents a holistic framework guiding couples from initial creative visioning through multi-day ceremony coordination, budget awareness, independent vendor communication, and calm wedding-day execution concepts.',
    inclusions: [
      'Initial wedding consultation',
      'Wedding vision development',
      'Planning roadmap',
      'Vendor coordination awareness',
      'Celebration design',
      'Wedding day coordination',
    ],
    relatedThemeIds: ['timeless-ivory', 'traditional-jasmine', 'royal-heritage'],
    considerations:
      'Actual planning scope, milestones, and deliverables depend on the signed written agreement with an operating planner.',
    image: '/assets/images/studio/wedding-planner-papers.jpeg',
    imageAlt: 'Wedding planning journal, venue checklist, and botanical styling notes on a studio desk',
    cta: 'Explore Complete Wedding Planning',
    featured: true,
  },
  {
    id: 'wedding-design-direction',
    number: '02',
    title: 'Wedding Design and Creative Direction',
    category: 'Creative Studio',
    supportTags: ['Wedding Design and Décor', 'Complete Wedding Planning'],
    shortDescription:
      'A creative wedding design concept focused on visual identity, colour palettes, floral styling, venue atmosphere and personalised celebration details.',
    detailedDescription:
      'Creative Direction translates a couple’s story, heritage, and personal taste into cohesive moodboards, layered colour palettes, floral styling notes, lighting mood, and tactile stationery inspiration.',
    inclusions: [
      'Wedding moodboards',
      'Theme development',
      'Colour palette concepts',
      'Decorative styling',
      'Wedding stationery inspiration',
    ],
    relatedThemeIds: ['blush-romance', 'lavender-reverie', 'modern-minimalism'],
    considerations:
      'Visual moodboards serve as conceptual artistic guidance; final production specifications require vendor and venue review.',
    image: '/assets/images/reception/candlelit-reception-table.jpeg',
    imageAlt: 'Lavender and ivory candlelit wedding tablescape illustrating bespoke creative direction',
    cta: 'Explore Wedding Design',
    featured: true,
  },
  {
    id: 'venue-exploration',
    number: '03',
    title: 'Venue Exploration and Coordination',
    category: 'Venues & Architecture',
    supportTags: ['Complete Wedding Planning', 'Destination Wedding Coordination'],
    shortDescription:
      'A wedding planning service concept recognising the importance of suitable venues, guest requirements, ceremony arrangements and location-specific considerations.',
    detailedDescription:
      'Selecting an appropriate setting balances architectural beauty with practical guest flow, indoor-outdoor weather contingencies, ceremonial traditions, and access logistics.',
    inclusions: [
      'Venue category exploration',
      'Venue presentation concepts',
      'Guest accommodation considerations',
      'Venue access awareness',
      'Layout discussion',
    ],
    relatedThemeIds: ['royal-heritage', 'botanical-garden', 'ocean-romance'],
    considerations:
      'All venue availability, capacities, rules, and commercial terms must be confirmed directly with venue management.',
    image: '/assets/images/luxury/ballroom-chandelier-venue.jpeg',
    imageAlt: 'Grand architectural wedding courtyard illuminated by chandeliers and floral arrangements',
    cta: 'Explore Venue Concepts',
    featured: true,
  },
  {
    id: 'wedding-decor-floral',
    number: '04',
    title: 'Wedding Décor and Floral Styling',
    category: 'Décor & Florals',
    supportTags: ['Wedding Design and Décor', 'Complete Wedding Planning'],
    shortDescription:
      'Bespoke decoration concepts combining floral arrangements, stage styling, mandap design, lighting and thoughtfully arranged celebration environments.',
    detailedDescription:
      'From heritage jasmine mandaps to sculptural contemporary reception stages, décor styling shapes the sensory atmosphere of each ceremony and celebration.',
    inclusions: [
      'Stage design',
      'Mandap concepts',
      'Floral installations',
      'Entrance decoration',
      'Reception styling',
    ],
    relatedThemeIds: ['traditional-jasmine', 'botanical-garden', 'peach-blossom'],
    considerations:
      'Structural rigging, overhead florals, and electrical lighting must be assessed by qualified production engineers.',
    image: '/assets/images/mandap/indian-wedding-stage-floral.jpeg',
    imageAlt: 'Traditional draped Indian wedding stage framed by vibrant floral arrangements',
    cta: 'Explore Wedding Décor',
    featured: false,
  },
  {
    id: 'destination-wedding-planning',
    number: '05',
    title: 'Destination Wedding Planning',
    category: 'Destinations',
    supportTags: ['Destination Wedding Coordination', 'Complete Wedding Planning'],
    shortDescription:
      'A celebration concept combining meaningful wedding experiences with beautiful destination settings and coordinated travel-related considerations.',
    detailedDescription:
      'Destination celebrations weave together regional architecture, multi-day celebration pacing, and thoughtful guest hospitality across coastal, heritage, and hillside landscapes.',
    inclusions: [
      'Destination inspiration',
      'Venue categories',
      'Accommodation considerations',
      'Multi-day celebration concepts',
      'Guest hospitality awareness',
    ],
    relatedThemeIds: ['ocean-romance', 'royal-heritage', 'golden-sunset'],
    considerations:
      'Travel schedules, hotel room blocks, and regional logistics remain subject to independent hospitality providers.',
    image: '/assets/images/destinations/udaipur-lake-palace.jpeg',
    imageAlt: 'Lakeside heritage palace in Udaipur representing conceptual destination wedding settings',
    cta: 'Explore Destination Weddings',
    featured: false,
  },
  {
    id: 'traditional-ceremony-coordination',
    number: '06',
    title: 'Traditional Ceremony Coordination',
    category: 'Cultural Traditions',
    supportTags: ['Complete Wedding Planning', 'Wedding Day Coordination'],
    shortDescription:
      'A culturally sensitive planning concept supporting the visual presentation and general organisation of meaningful wedding traditions.',
    detailedDescription:
      'Thoughtful ceremony coordination honours family customs, regional South Indian aesthetics, auspicious ceremony pacing, and welcoming spaces for elders and guests. Actual ceremony requirements must be confirmed with couples, families and appropriate ceremony officiants.',
    inclusions: [
      'Ceremony environment concepts',
      'Traditional decoration',
      'Family requirement awareness',
      'Ceremony timeline coordination',
      'Cultural considerations',
    ],
    relatedThemeIds: ['traditional-jasmine', 'royal-heritage', 'golden-sunset'],
    considerations:
      'Actual ceremony rituals, timings, and religious requirements must always be confirmed with families and officiants.',
    image: '/assets/images/hero/traditional-attire-detail.jpeg',
    imageAlt: 'Bride and groom in traditional embroidered Indian attire with intricate henna detail',
    cta: 'Explore Traditional Weddings',
    featured: false,
  },
  {
    id: 'vendor-coordination',
    number: '07',
    title: 'Vendor Coordination',
    category: 'Logistics & Alignment',
    supportTags: ['Complete Wedding Planning', 'Partial Wedding Planning'],
    shortDescription:
      'A planning concept recognising the importance of clear communication between independent wedding service providers.',
    detailedDescription:
      'Cohesive celebrations rely on aligned timelines across catering, photography, cinematography, décor, bridal styling, entertainment, and transportation providers.',
    inclusions: [
      'Catering communication awareness',
      'Photography & cinematography alignment',
      'Décor & floral schedule sync',
      'Bridal styling timing',
      'Entertainment & transport coordination',
    ],
    relatedThemeIds: ['timeless-ivory', 'midnight-elegance'],
    considerations:
      'LEO Weddings demonstration concepts do not represent endorsed or contracted third-party vendor partnerships.',
    image: '/assets/images/luxury/ballroom-floral-decor.jpeg',
    imageAlt: 'Coordinated luxury floral table decor prepared inside a sunlit wedding venue',
    cta: 'Explore Vendor Coordination',
    featured: false,
  },
  {
    id: 'guest-hospitality',
    number: '08',
    title: 'Guest Hospitality',
    category: 'Guest Experience',
    supportTags: ['Complete Wedding Planning', 'Destination Wedding Coordination'],
    shortDescription:
      'A thoughtful wedding hospitality concept focused on guest welcome arrangements, accommodation information and comfortable celebration experiences.',
    detailedDescription:
      'Warm hospitality ensures out-of-town relatives and friends experience seamless arrivals, clear ceremony programmes, welcoming hampers, and thoughtful mobility consideration.',
    inclusions: [
      'Welcome gift concepts',
      'Guest information',
      'Accommodation awareness',
      'Transportation coordination considerations',
      'Hospitality desk concepts',
    ],
    relatedThemeIds: ['peach-blossom', 'bohemian-forever', 'ocean-romance'],
    considerations:
      'Accommodation blocks and transport fleets are subject to third-party hotel and fleet availability.',
    image: '/assets/images/reception/wedding-reception-table.jpeg',
    imageAlt: 'Thoughtfully set wedding reception dining tables with glassware and floral centrepieces',
    cta: 'Explore Guest Hospitality',
    featured: false,
  },
  {
    id: 'wedding-entertainment',
    number: '09',
    title: 'Wedding Entertainment Coordination',
    category: 'Music & Celebration',
    supportTags: ['Complete Wedding Planning', 'Wedding Design and Décor'],
    shortDescription:
      'A celebration entertainment concept featuring music, dance, reception performances and appropriately planned entertainment arrangements.',
    detailedDescription:
      'Entertainment concepts span serene classical welcome ensembles, vibrant sangeet choreography stages, and evening reception acoustic sets tuned to each venue’s acoustics.',
    inclusions: [
      'Live music concepts',
      'Sangeet inspiration',
      'Reception entertainment',
      'Performance scheduling awareness',
      'Sound and lighting coordination considerations',
    ],
    relatedThemeIds: ['midnight-elegance', 'royal-heritage', 'blush-romance'],
    considerations:
      'Actual artist availability, sound curfews, and technical riders must be verified independently.',
    image: '/assets/images/stages/grand-wedding-stage.jpeg',
    imageAlt: 'Grand crimson and gold wedding celebration stage lit for evening performances and reception',
    cta: 'Explore Entertainment Concepts',
    featured: false,
  },
  {
    id: 'wedding-stationery-gifting',
    number: '10',
    title: 'Wedding Stationery and Gifting',
    category: 'Print & Keepsakes',
    supportTags: ['Wedding Design and Décor', 'Complete Wedding Planning'],
    shortDescription:
      'A refined visual identity concept featuring wedding invitations, welcome stationery, ceremony programmes and personalised gifting inspiration.',
    detailedDescription:
      'Stationery introduces the wedding anthology before guests arrive, connecting invitation suites, welcome signage, ceremony booklets, and favour packaging in one tactile language.',
    inclusions: [
      'Invitation design concepts',
      'Welcome signage',
      'Ceremony programme designs',
      'Seating information design',
      'Wedding favour packaging',
    ],
    relatedThemeIds: ['timeless-ivory', 'blush-romance', 'lavender-reverie'],
    considerations:
      'Printed quantities, paper stocks, and bespoke calligraphy timelines vary by independent print atelier.',
    image: '/assets/images/stationery/wedding-invitation-suite.jpeg',
    imageAlt: 'Handcrafted ivory wedding invitation suite with silk ribbon and rings',
    cta: 'Explore Wedding Stationery',
    featured: false,
  },
  {
    id: 'wedding-day-coordination',
    number: '11',
    title: 'Wedding Day Coordination',
    category: 'On-Day Management',
    supportTags: ['Wedding Day Coordination', 'Complete Wedding Planning'],
    shortDescription:
      'A coordination concept focused on communication, celebration sequencing, vendor readiness and meaningful wedding day experiences.',
    detailedDescription:
      'On-day coordination aligns ceremony cues, family arrival readiness, vendor transitions, and calm contingency communication so couples stay present in every moment.',
    inclusions: [
      'Illustrative event timelines',
      'Vendor communication',
      'Guest hospitality awareness',
      'Ceremony transitions',
      'General contingency considerations',
    ],
    relatedThemeIds: ['timeless-ivory', 'traditional-jasmine'],
    considerations:
      'On-day coordination relies on prior handover of verified vendor contracts and venue rules.',
    image: '/assets/images/mandap/outdoor-wedding-mandap.jpeg',
    imageAlt: 'Outdoor floral wedding mandap prepared beneath a canopy of garden trees',
    cta: 'Explore Wedding Day Coordination',
    featured: false,
  },
  {
    id: 'partial-wedding-planning',
    number: '12',
    title: 'Partial Wedding Planning',
    category: 'Flexible Support',
    supportTags: ['Partial Wedding Planning'],
    shortDescription:
      'A flexible planning concept for couples who may already have selected certain vendors or venues and wish to explore additional coordination support.',
    detailedDescription:
      'Designed for couples who have secured primary venues or key creative partners and wish to bring together remaining styling details, timeline clarity, and day-of alignment.',
    inclusions: [
      'Existing planning review',
      'Selected design support',
      'Outstanding vendor considerations',
      'Timeline refinement',
      'Wedding day coordination concepts',
    ],
    relatedThemeIds: ['modern-minimalism', 'botanical-garden'],
    considerations:
      'Scope depends on reviewing existing vendor agreements and remaining preparation timeline.',
    image: '/assets/images/floral/bride-greenery-bouquet-rings.jpeg',
    imageAlt: 'Bridal hands holding a white ribboned botanical bouquet with engagement ring',
    cta: 'Explore Partial Planning',
    featured: false,
  },
];
