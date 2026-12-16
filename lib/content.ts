/* Single source of project facts. Verified against the developer's brochure,
   floor-plan and master-plan documents (see docs/research.md). Change a fact
   here and every page, schema block and table picks it up. */

export const SITE = {
  name: "Sobha One World",
  city: "Hoskote, East Bangalore",
  url: "https://sobhaoneworldhoskote.co.in",
  phone: "08045888783",
  phoneDisplay: "080-4588 8783",
  whatsapp: "919886890004",
  whatsappDisplay: "+91 98868 90004",
  address: {
    street: "Amanidoddakere Village, Old Madras Road (NH-75), near Hoskote Toll Gate",
    locality: "Hoskote",
    region: "Karnataka",
    postal: "562114",
  },
  mapQuery: "SOBHA OneWorld, Amanidoddakere, Hoskote, Bengaluru 562114",
  priceFrom: "₹1.09 Cr*",
};

/* Headline facts, reused in copy, schema and llms.txt. */
export const FACTS = {
  land: "48 acres",
  landExact: "48 acres 15.32 guntas",
  homes: "3,484",
  wings: 14,
  phases: 6,
  floors: "45–46 typical floors",
  floorsDetail:
    "3 basements + ground and first-floor parking + 46 typical floors (Wings 1, 2 and 9–14) or 45 typical floors (Wings 3–8)",
  openSpace: "80%",
  club: "One Club, about 1,20,000 sq ft",
  retail: "One Emporium, 65,000 sq ft",
  launch: "June 2026",
  reraDate: "8 May 2026",
  possession: "July 2032 to September 2033 (phase-wise, as per RERA)",
  firstPossession: "July 2032",
  sizeRange: "734–2,415 sq ft",
  planApproval: "STRRPA/TP/CC/652/2025-26/318 (7 May 2026)",
};

export const RERA_PHASES = [
  { phase: 1, wings: "Wings 1 & 2", rera: "PRM/KA/RERA/1250/304/PR/080526/008634", completion: "31 Jul 2032", homes: 542, mix: "3 & 4 BHK" },
  { phase: 2, wings: "Wings 3 & 4", rera: "PRM/KA/RERA/1250/304/PR/080526/008637", completion: "30 Nov 2032", homes: 530, mix: "1, 2 & 3 BHK" },
  { phase: 3, wings: "Wings 5 & 6", rera: "PRM/KA/RERA/1250/304/PR/080526/008635", completion: "30 Sep 2033", homes: 530, mix: "3 & 4 BHK" },
  { phase: 4, wings: "Wings 7 & 8", rera: "PRM/KA/RERA/1250/304/PR/080526/008636", completion: "30 Sep 2033", homes: 440, mix: "3 & 4 BHK" },
  { phase: 5, wings: "Wings 9, 10 & 11", rera: "PRM/KA/RERA/1250/304/PR/080526/008638", completion: "28 Feb 2033", homes: 721, mix: "1, 2 & 3 BHK" },
  { phase: 6, wings: "Wings 12, 13 & 14", rera: "PRM/KA/RERA/1250/304/PR/080526/008639", completion: "31 Aug 2032", homes: 721, mix: "1, 2 & 3 BHK" },
];

/* Every unit type from the floor-plan document. SBA = super built-up area. */
export const UNIT_TYPES = [
  { bhk: 1, name: "1 BHK Luxe", plan: "Type M5", sba: 734, carpet: 432, wing: "Wing 14", price: "₹1.09 Cr*", image: "/img/oneworld/sobha-one-world-hoskote-floor-plan-1-bhk-734-sqft.webp" },
  { bhk: 2, name: "2 BHK Luxe", plan: "Type L5", sba: 1063, carpet: 648, wing: "Wing 10", price: "₹1.65 Cr*", image: "/img/oneworld/sobha-one-world-hoskote-floor-plan-2-bhk-luxe-1063-sqft.webp" },
  { bhk: 2, name: "2 BHK Grande", plan: "Type K3", sba: 1204, carpet: 743, wing: "Wing 13", price: "₹1.87 Cr*", image: "/img/oneworld/sobha-one-world-hoskote-floor-plan-2-bhk-grande-1204-sqft.webp" },
  { bhk: 3, name: "3 BHK Luxe", plan: "Type J8", sba: 1510, carpet: 960, wing: "Wing 9", price: "₹2.37 Cr*", image: "/img/oneworld/sobha-one-world-hoskote-floor-plan-3-bhk-luxe-1510-sqft.webp" },
  { bhk: 3, name: "3 BHK Grande", plan: "Type F1", sba: 1820, carpet: 1102, wing: "Wing 2", price: "₹2.75 Cr*", image: "/img/oneworld/sobha-one-world-hoskote-floor-plan-3-bhk-grande-1820-sqft.webp" },
  { bhk: 4, name: "4 BHK Luxe", plan: "Type C3", sba: 2096, carpet: 1276, wing: "Wing 8", price: "₹3.29 Cr*", image: "/img/oneworld/sobha-one-world-hoskote-floor-plan-4-bhk-luxe-2096-sqft.webp" },
  { bhk: 4, name: "4 BHK Grande", plan: "Type A", sba: 2415, carpet: 1488, wing: "Wing 1", price: "₹3.63 Cr*", image: "/img/oneworld/sobha-one-world-hoskote-floor-plan-4-bhk-grande-2415-sqft.webp" },
];

export const UNIT_MIX = [
  { bhk: "1 BHK", homes: 268 },
  { bhk: "2 BHK", homes: 714 },
  { bhk: "3 BHK", homes: 2146 },
  { bhk: "4 BHK", homes: 356 },
];

export const NAV = [
  { label: "Price", href: "/sobha-one-world-hoskote-price" },
  { label: "Floor Plans", href: "/sobha-one-world-hoskote-floor-plans" },
  { label: "Master Plan", href: "/sobha-one-world-hoskote-master-plan" },
  { label: "Amenities", href: "/sobha-one-world-hoskote-amenities" },
  { label: "Gallery", href: "/sobha-one-world-hoskote-gallery" },
  { label: "Location", href: "/sobha-one-world-hoskote-location" },
  { label: "RERA", href: "/sobha-one-world-hoskote-rera-launch-date" },
  { label: "FAQs", href: "/sobha-one-world-hoskote-faqs" },
];

export const STATS = [
  { value: 48, suffix: " Acres", label: "Net Site Area" },
  { value: 3484, label: "Homes in 14 Wings" },
  { value: 80, suffix: "%", label: "Open Space" },
  { value: 46, prefix: "G+", label: "Typical Floors" },
];

export const RESIDENCES = [
  {
    id: "1bhk",
    name: "1 BHK Luxe",
    area: "734 sq.ft. SBA",
    price: "₹1.09 Cr*",
    image: "/img/oneworld/sobha-one-world-hoskote-living-dining.webp",
    blurb:
      "A limited collection of one-bedroom homes in Wings 3, 4 and 9–14. The 432 sq ft carpet plan puts an open kitchen and a column-free living and dining room onto a balcony, with a full bedroom suite alongside.",
    highlights: [
      "432 sq ft carpet area",
      "Open kitchen with floor-to-ceiling tiling",
      "Column-free living and dining with balcony",
      "Outdoor AC units in a dedicated shaft",
    ],
  },
  {
    id: "2bhk",
    name: "2 BHK Luxe & Grande",
    area: "1,063–1,204 sq.ft. SBA",
    price: "₹1.65 Cr*",
    image: "/img/oneworld/sobha-one-world-hoskote-kids-bedroom.webp",
    blurb:
      "Two plans: the 2 BHK Luxe (1,063 sq ft, 648 sq ft carpet) and the 2 BHK Grande (1,204 sq ft, 743 sq ft carpet), which adds a foyer and a separate utility area for a washing machine and dishwasher.",
    highlights: [
      "Two bedrooms, two bathrooms",
      "Separate utility area in the Grande plan",
      "Study-desk and TV provision in every bedroom",
      "Balcony off the living room",
    ],
  },
  {
    id: "3bhk",
    name: "3 BHK Luxe & Grande",
    area: "1,510–1,838 sq.ft. SBA",
    price: "₹2.37 Cr*",
    image: "/img/oneworld/sobha-one-world-hoskote-master-bedroom.webp",
    blurb:
      "The core of the project: 2,146 of the 3,484 homes are three-bedroom. The Luxe plan is 1,510 sq ft; the Grande plans run 1,735–1,838 sq ft with a 23-foot living and dining room and a master suite with its own balcony.",
    highlights: [
      "960–1,102 sq ft carpet area",
      "Guest bedroom placed near the entrance",
      "Master bedroom with private balcony",
      "Grand foyer with storage",
    ],
  },
  {
    id: "4bhk",
    name: "4 BHK Luxe & Grande",
    area: "2,096–2,415 sq.ft. SBA",
    price: "₹3.29 Cr*",
    image: "/img/oneworld/sobha-one-world-hoskote-balcony.webp",
    blurb:
      "The largest homes: the 4 BHK Luxe (2,096 sq ft) and the 4 BHK Grande (2,415 sq ft, 1,488 sq ft carpet) with a powder room, a walk-in closet in the master suite and a 24-foot living and dining room.",
    highlights: [
      "Four bedrooms, four bathrooms + powder room",
      "Walk-in closet in the Grande master suite",
      "Two balconies",
      "Utility area for washing machine and dishwasher",
    ],
  },
];

export const BENTO = [
  { src: "/img/oneworld/sobha-one-world-hoskote-world-stadium-cricket-ground.webp", kicker: "World Stadium", title: "90 m Cricket Ground & Football Field", span: "md:col-span-2 md:row-span-2" },
  { src: "/img/oneworld/sobha-one-world-hoskote-oneworld-plaza.webp", kicker: "Temperate Enclave", title: "OneWorld Plaza", span: "md:col-span-2" },
  { src: "/img/oneworld/sobha-one-world-hoskote-tranquillity-falls.webp", kicker: "Tropical Zen", title: "Tranquillity Falls", span: "" },
  { src: "/img/oneworld/sobha-one-world-hoskote-zen-courtyard.webp", kicker: "Tropical Zen", title: "Zen Courtyard", span: "" },
  { src: "/img/oneworld/sobha-one-world-hoskote-mediterranean-serenity.webp", kicker: "Mediterranean Serenity", title: "Tuscan Gardens & Oasis Trail", span: "md:col-span-2" },
  { src: "/img/oneworld/sobha-one-world-hoskote-lagoon-cove.webp", kicker: "Tropical Zen", title: "Lagoon Cove", span: "" },
  { src: "/img/oneworld/sobha-one-world-hoskote-towers-night-view.webp", kicker: "One Residences", title: "Towers at Night", span: "" },
];

/* The six landscape zones, lettered as on the master plan. */
export const ZONES = [
  {
    name: "Temperate Enclave",
    blurb: "Broad plazas, layered native trees and seasonal colour, inspired by the urban parks of the Americas.",
    items: ["OneWorld Plaza", "Festival Lawn", "Activity Deck", "Wellness Gardens", "Observation Deck", "Leisure Pool", "Kids' Pool"],
  },
  {
    name: "Mediterranean Serenity",
    blurb: "Olive-like trees, stone planters, dry gardens and rustic hardscape in the manner of southern Europe.",
    items: ["Oasis Trail", "Dry Stream", "Tuscan Gardens", "Exhibition Square", "Amphitheatre"],
  },
  {
    name: "Tropical Zen",
    blurb: "Lush tropical planting, water, mist and a grove-like retreat drawn from Asian gardens.",
    items: ["Tranquillity Falls", "Lagoon Cove", "Reflexology Walk", "Rainforest Field", "Yoga Lawn", "Zen Courtyard", "Play Park", "Skating Rink", "Tropicana Gardens"],
  },
  {
    name: "World Stadium",
    blurb: "A sunken sports hub on the podium, with trails of 750 m and 1,070 m running through the wider landscape.",
    items: ["90 m-diameter cricket ground & football field", "350 m running track", "750 m jogging & cycling track"],
  },
  {
    name: "Continental Grounds",
    blurb: "Ground-level courts and lawns set among native planting.",
    items: ["3 pickleball courts", "2 tennis courts", "Multi-sport court", "Play Lawn", "Fitness Lawn", "Pet Park"],
  },
  {
    name: "One Club",
    blurb: "A three-tiered clubhouse of about 1,20,000 sq ft for work, recreation, wellness, celebration, dining and learning, built around a central green plaza.",
    items: ["Indoor sports & fitness", "Wellness & leisure", "Co-working & learning spaces", "Banquet & celebration spaces", "Dining"],
  },
];

export const AMENITIES = ZONES.flatMap((z) => (z.name === "One Club" ? [] : z.items)).concat([
  "One Club — 1,20,000 sq ft clubhouse",
  "One Emporium — 65,000 sq ft retail",
  "School-bus bays at tower drop-offs",
  "Sewage treatment plant & organic waste converter",
  "DG power backup",
  "Pedestrian-first pathways",
]);

export const DISTANCES = [
  { place: "Old Madras Road (NH-75)", time: "On the road" },
  { place: "Orion Uptown Mall", time: "2 km" },
  { place: "VIBGYOR High School", time: "2 km" },
  { place: "Bengaluru Business Corridor (PRR)", time: "8 min" },
  { place: "Satellite Town Ring Road (STRR)", time: "10 min" },
  { place: "Bengaluru–Chennai Expressway", time: "10 min" },
  { place: "ITPL, Whitefield", time: "11 km · 25 min" },
  { place: "Kempegowda International Airport", time: "40–45 min" },
];

/* Nearby places with distances, grouped as in the developer's brochure. */
export const NEARBY = {
  Schools: [
    ["VIBGYOR High School", "2 km"],
    ["EuroKids PreSchool", "3 km"],
    ["Chrysalis High School", "5 km"],
    ["Klay BST", "5 km"],
    ["New Baldwin International School", "6 km"],
    ["Oracle Public School", "7 km"],
    ["The Polaris International School", "8 km"],
    ["National Public School", "8 km"],
    ["DPS Whitefield Mallasandra", "10 km"],
  ],
  Hospitals: [
    ["Motherhood Clinic", "4 km"],
    ["MVJ Hospital", "6 km"],
    ["East Point Hospital", "8 km"],
    ["Aster Whitefield Hospital", "13 km"],
    ["Manipal Hospital ITPL", "13 km"],
    ["Vydehi Hospital", "13 km"],
  ],
  "Offices & tech parks": [
    ["Bearys Global Research", "3 km"],
    ["Brigade Signature Towers", "4 km"],
    ["GR Tech Park", "10 km"],
    ["ITPL (International Tech Park Bangalore)", "11 km"],
    ["EPIP Zone, RMZ Infinity, Bagmane WTC", "15 km"],
    ["KIADB Aerospace Park", "20 km"],
  ],
  "Shopping & leisure": [
    ["Orion Uptown Mall", "2 km"],
    ["Decathlon Old Madras Road", "4 km"],
    ["Park Square Mall", "11 km"],
    ["Inorbit Mall, Nexus Shantiniketan", "13 km"],
    ["Phoenix Marketcity, VR Bengaluru", "14 km"],
  ],
} as const;

export const GALLERY = [
  { src: "/img/oneworld/sobha-one-world-hoskote-banner.webp", alt: "Sobha One World Hoskote towers lit up at night on Old Madras Road (artist's impression)" },
  { src: "/img/oneworld/sobha-one-world-hoskote-towers-day-view.webp", alt: "Sobha One World Hoskote high-rise wings by day (artist's impression)" },
  { src: "/img/oneworld/sobha-one-world-hoskote-oneworld-plaza.webp", alt: "OneWorld Plaza at Sobha One World Hoskote (artist's impression)" },
  { src: "/img/oneworld/sobha-one-world-hoskote-world-stadium-cricket-ground.webp", alt: "World Stadium with the 90 m cricket ground at Sobha One World Hoskote (artist's impression)" },
  { src: "/img/oneworld/sobha-one-world-hoskote-tranquillity-falls.webp", alt: "Tranquillity Falls water feature at Sobha One World Hoskote (artist's impression)" },
  { src: "/img/oneworld/sobha-one-world-hoskote-zen-courtyard.webp", alt: "Zen Courtyard in the Tropical Zen zone of Sobha One World Hoskote (artist's impression)" },
  { src: "/img/oneworld/sobha-one-world-hoskote-mediterranean-serenity.webp", alt: "Mediterranean Serenity landscape zone at Sobha One World Hoskote (artist's impression)" },
  { src: "/img/oneworld/sobha-one-world-hoskote-lagoon-cove.webp", alt: "Lagoon Cove at Sobha One World Hoskote (artist's impression)" },
  { src: "/img/oneworld/sobha-one-world-hoskote-living-dining.webp", alt: "Living and dining room in a Sobha One World Hoskote apartment (artist's impression)" },
  { src: "/img/oneworld/sobha-one-world-hoskote-open-kitchen.webp", alt: "Open kitchen in a Sobha One World Hoskote apartment (artist's impression)" },
  { src: "/img/oneworld/sobha-one-world-hoskote-master-bedroom.webp", alt: "Master bedroom at Sobha One World Hoskote (artist's impression)" },
  { src: "/img/oneworld/sobha-one-world-hoskote-kids-bedroom.webp", alt: "Children's bedroom at Sobha One World Hoskote (artist's impression)" },
  { src: "/img/oneworld/sobha-one-world-hoskote-balcony.webp", alt: "Balcony view from a Sobha One World Hoskote apartment (artist's impression)" },
  { src: "/img/oneworld/sobha-one-world-hoskote-elevation-evening.webp", alt: "Evening elevation of One Residences at Sobha One World Hoskote (artist's impression)" },
];

export const FAQS = [
  {
    q: "What is Sobha One World Hoskote?",
    a: "Sobha One World Hoskote (marketed as SOBHA OneWorld, Greater Whitefield) is an integrated residential community by Sobha Limited on Old Madras Road near the Hoskote Toll Gate, East Bengaluru. Its first residential project, One Residences, has 3,484 apartments (1, 2, 3 and 4 BHK) in 14 wings of 45–46 floors on 48 acres, with 80% open space, the 1,20,000 sq ft One Club and the 65,000 sq ft One Emporium retail block.",
  },
  {
    q: "What is the price of Sobha One World Hoskote?",
    a: "Prices start from about ₹1.09 Cr* for the limited 1 BHK homes (734 sq ft) and ₹1.65 Cr* for a 2 BHK Luxe (1,063 sq ft). 3 BHK homes start around ₹2.37 Cr* and 4 BHK homes around ₹3.29 Cr*, going up to roughly ₹3.6 Cr* for the 2,415 sq ft 4 BHK Grande. Prices vary by wing, floor and view; ask for the current cost sheet.",
  },
  {
    q: "Is Sobha One World Hoskote RERA approved?",
    a: "Yes. All six phases were registered with the Karnataka Real Estate Regulatory Authority on 8 May 2026, under numbers PRM/KA/RERA/1250/304/PR/080526/008634 to 008639. You can check each number on rera.karnataka.gov.in.",
  },
  {
    q: "When was Sobha One World launched and when is possession?",
    a: "Sobha One World launched in June 2026, with the grand allotment held on 13 June 2026. RERA completion dates are phase-wise: Wings 1 & 2 by 31 July 2032, Wings 12–14 by 31 August 2032, Wings 3 & 4 by 30 November 2032, Wings 9–11 by 28 February 2033, and Wings 5–8 by 30 September 2033.",
  },
  {
    q: "Where exactly is Sobha One World Hoskote located?",
    a: "The project is at Amanidoddakere village on the 60 m-wide Old Madras Road (NH-75), near the Hoskote Toll Gate, Bengaluru 562114. It is about 2 km from Orion Uptown Mall and VIBGYOR High, 11 km from ITPL, 8 minutes from the Bengaluru Business Corridor, 10 minutes from the STRR and the Bengaluru–Chennai Expressway, and 40–45 minutes from the airport.",
  },
  {
    q: "Is Sobha One World a 300-acre township?",
    a: "No. The registered project, One Residences, is on 48 acres 15.32 guntas. The master plan marks the adjoining land as future development, but only the 48-acre project with 3,484 homes is RERA-registered today.",
  },
  {
    q: "How many towers and floors does Sobha One World have?",
    a: "There are 14 wings. Wings 1, 2 and 9–14 have 46 typical floors and Wings 3–8 have 45, each above 3 basements and two podium parking levels. The wings ring a central yard with a 90 m cricket ground.",
  },
  {
    q: "What are the apartment sizes at Sobha One World Hoskote?",
    a: "Super built-up areas are: 1 BHK Luxe 734 sq ft, 2 BHK Luxe 1,063 sq ft, 2 BHK Grande 1,204 sq ft, 3 BHK Luxe 1,510 sq ft, 3 BHK Grande 1,735–1,838 sq ft, 4 BHK Luxe 2,096 sq ft and 4 BHK Grande 2,415 sq ft. Carpet areas run from 432 sq ft to 1,488 sq ft.",
  },
  {
    q: "Is Sobha Hoskote the same as Sobha One World?",
    a: "Yes. Buyers search for the project as Sobha Hoskote, Sobha World City Hoskote, Sobha Trinity Hoskote and Shobha One World; all refer to SOBHA OneWorld and its first project, One Residences, on Old Madras Road at Hoskote.",
  },
  {
    q: "Is Hoskote a good place to invest in property?",
    a: "Hoskote sits where Old Madras Road meets three big projects: the Satellite Town Ring Road, the Bengaluru–Chennai Expressway (opening early 2027) and the Bengaluru Business Corridor. A metro extension from KR Puram to Hoskote is proposed, with a station near the toll gate. Prices are below Whitefield's for a branded township. The trade-off is a long build: possession runs from 2032.",
  },
];

export const POSTS = [
  {
    href: "/blog/sobha-one-world-hoskote-complete-project-overview-2026.html",
    image: "/img/oneworld/sobha-one-world-hoskote-towers-day-view.webp",
    alt: "Sobha One World Hoskote towers: project overview",
    date: "2026-07-24",
    dateLabel: "Jul 24, 2026",
    read: "5 min",
    title: "Sobha One World Hoskote — Complete Project Overview",
    excerpt: "Master plan, wings, unit types, pricing, RERA phases and possession for East Bangalore's largest launch of 2026.",
  },
  {
    href: "/blog/why-hoskote-is-bangalore-next-big-real-estate-hotspot.html",
    image: "/img/blog2.jpg",
    alt: "Aerial view of urban growth representing Hoskote real estate investment",
    date: "2026-07-11",
    dateLabel: "Jul 11, 2026",
    read: "4 min",
    title: "Why Hoskote is Bangalore's Next Big Real Estate Hotspot",
    excerpt: "The infrastructure pipeline and price gap driving property values in East Bangalore.",
  },
  {
    href: "/blog/connectivity-guide-hoskote-to-whitefield.html",
    image: "/img/blog3.jpg",
    alt: "Metro rail transit representing connectivity from Hoskote to Whitefield",
    date: "2026-06-27",
    dateLabel: "Jun 27, 2026",
    read: "6 min",
    title: "Connectivity Guide: Hoskote to Whitefield, ITPL & Airport",
    excerpt: "Real commute times, upcoming transport links and what the STRR changes.",
  },
];

export const SPECS = [
  {
    head: "Structure & Towers",
    body:
      "Fourteen high-rise wings of 45–46 typical floors, each over 3 basements and two podium parking levels (ground and first floor). The wings are oriented towards a central yard, so homes look onto landscape rather than into each other, and plans are laid out for cross-ventilation and daylight. Every home goes through 1,456 quality checks before handover.",
  },
  {
    head: "Plans & Layouts",
    body:
      "Column-free living and dining rooms that open onto a balcony; a grand foyer with storage at the entrance; guest bedrooms placed near the door for privacy; and provision for wardrobes, study desks and TV points in every bedroom. The larger plans add a powder room and a walk-in closet, and entrances and bedrooms are Vastu-aligned.",
  },
  {
    head: "Kitchen & Utility",
    body:
      "Open kitchens with floor-to-ceiling wall tiling planned around a working triangle, and (in the 2 BHK Grande and larger homes) a separate, ventilated utility area with space for a washing machine and a dishwasher. Outdoor air-conditioning units sit in designated shafts, so they stay off the façade and balconies.",
  },
  {
    head: "Backward Integration & Services",
    body:
      "Sobha Limited makes its own concrete products, glazing and metalwork, and interiors and joinery in-house rather than buying them from contractors. Township services include a sewage treatment plant, an organic waste converter, DG power backup, school-bus bays at tower drop-offs, and pedestrian-first pathways throughout the campus.",
  },
];
