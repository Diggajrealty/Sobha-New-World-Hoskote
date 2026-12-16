/* Inner-page registry — single source for nav, footer, sibling hubs and sitemap,
   so a new page is linked from everywhere the moment it is added here. */
export const INNER_PAGES = [
  {
    href: "/sobha-one-world-hoskote-price",
    eyebrow: "Price List",
    linkTitle: "Sobha One World Hoskote Price List 2026",
    linkBlurb:
      "Unit-wise prices from ₹1.09 Cr*, per-sq-ft rate, payment plan, GST, stamp duty and total cost of ownership.",
    navLabel: "Price",
  },
  {
    href: "/sobha-one-world-hoskote-floor-plans",
    eyebrow: "Floor Plans",
    linkTitle: "1, 2, 3 & 4 BHK Floor Plans",
    linkBlurb:
      "All seven unit types from 734 to 2,415 sq ft, with carpet areas and room-by-room dimensions.",
    navLabel: "Floor Plans",
  },
  {
    href: "/sobha-one-world-hoskote-master-plan",
    eyebrow: "Master Plan",
    linkTitle: "Sobha One World Hoskote Master Plan",
    linkBlurb:
      "48 acres, 14 wings around a central cricket ground, six landscape zones and 80% open space.",
    navLabel: "Master Plan",
  },
  {
    href: "/sobha-one-world-hoskote-amenities",
    eyebrow: "Amenities",
    linkTitle: "Amenities, One Club & World Stadium",
    linkBlurb:
      "The 1,20,000 sq ft One Club, a 90 m cricket ground, running tracks, pools and 30+ landscape features.",
    navLabel: "Amenities",
  },
  {
    href: "/sobha-one-world-hoskote-gallery",
    eyebrow: "Gallery",
    linkTitle: "Sobha One World Hoskote Photos & Renders",
    linkBlurb:
      "Tower elevations, OneWorld Plaza, Tranquillity Falls, the World Stadium and sample interiors.",
    navLabel: "Gallery",
  },
  {
    href: "/sobha-one-world-hoskote-3d-walkthrough",
    eyebrow: "3D Walkthrough",
    linkTitle: "Sobha One World 3D Walkthrough & Sample Flat Video",
    linkBlurb:
      "A room-by-room 3D video tour of the 1,510 sq ft 3 BHK Luxe (Type J8), finished as the sample flat.",
    navLabel: "3D Walkthrough",
  },
  {
    href: "/sobha-one-world-hoskote-location",
    eyebrow: "Location",
    linkTitle: "Location & Connectivity on Old Madras Road",
    linkBlurb:
      "Distances to ITPL, Whitefield and the airport, plus nearby schools, hospitals, STRR and metro plans.",
    navLabel: "Location",
  },
  {
    href: "/sobha-one-world-hoskote-rera-launch-date",
    eyebrow: "RERA & Launch",
    linkTitle: "RERA Numbers, Launch Date & Possession",
    linkBlurb:
      "All six K-RERA registrations, the June 2026 launch, and phase-wise possession from 2032.",
    navLabel: "RERA",
  },
  {
    href: "/sobha-one-world-hoskote-faqs",
    eyebrow: "FAQs",
    linkTitle: "Sobha One World Hoskote FAQs",
    linkBlurb:
      "Answers on price, RERA, possession, sizes, loans, the 48-acre site and investment questions.",
    navLabel: "FAQs",
  },
  {
    href: "/sobha-limited-builder",
    eyebrow: "The Builder",
    linkTitle: "Sobha Limited — Builder Profile",
    linkBlurb:
      "Track record, backward integration, delivered projects and what it means for a buyer.",
    navLabel: "Builder",
  },
  {
    href: "/sobha-one-world-hoskote-review",
    eyebrow: "Honest Review",
    linkTitle: "Sobha One World Hoskote Review",
    linkBlurb:
      "A balanced pros-and-cons assessment: who this project suits, and who should look elsewhere.",
    navLabel: "Review",
  },
] as const;

/* Legal pages: linked from the footer and listed in the sitemap, kept out of the sibling hub. */
export const LEGAL_PAGES = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
] as const;
