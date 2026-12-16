/* The 3D walkthrough video: one source for the page, its VideoObject schema and
   the video sitemap entry. Chapter times match the edit made by scripts/walkthrough/assemble.py. */

export const WALKTHROUGH = {
  href: "/sobha-one-world-hoskote-3d-walkthrough",
  title: "Sobha One World Hoskote 3D Walkthrough — 3 BHK Luxe Sample Flat (1,510 sq ft)",
  description:
    "A 3D aerial view of the 14 wings and a walkthrough of the 3 BHK Luxe (Type J8, 1,510 sq ft super built-up) at Sobha One World, Hoskote: foyer, living and dining, TV wall, kitchen, two bedrooms and the master suite, finished as the sample flat. 3D visualisation, artist's impression.",
  src: "/video/sobha-one-world-hoskote-3d-walkthrough.mp4",
  poster: "/img/oneworld/walkthrough/sobha-one-world-hoskote-3d-walkthrough-poster.jpg",
  durationIso: "PT35S",
  durationSec: 35,
  uploadDate: "2026-12-16T18:00:00+05:30",
  chapters: [
    { name: "Aerial view of the 14 wings", start: 3, end: 7 },
    { name: "Foyer", start: 7, end: 11 },
    { name: "Living and dining room", start: 11, end: 14 },
    { name: "TV wall and balcony", start: 14, end: 18 },
    { name: "Kitchen", start: 18, end: 21 },
    { name: "Bedroom 2", start: 21, end: 25 },
    { name: "Bedroom 3", start: 25, end: 28 },
    { name: "Master bedroom", start: 28, end: 31 },
  ],
};
