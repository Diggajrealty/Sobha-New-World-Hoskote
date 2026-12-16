import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { SITE, FACTS, UNIT_TYPES } from "@/lib/content";

const OG_IMAGE = "/img/oneworld/sobha-one-world-hoskote-og.jpg";
import PopupForm from "@/components/PopupForm";
import Attribution from "@/components/Attribution";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Sobha One World Hoskote | Price, Floor Plans, Master Plan & RERA",
  description:
    "Sobha One World Hoskote: 3,484 RERA-registered 1–4 BHK homes on 48 acres off Old Madras Road by Sobha Limited. From ₹1.09 Cr*. Price list, floor plans, master plan.",
  keywords: [
    "Sobha One World Hoskote",
    "Sobha One World",
    "Sobha Hoskote",
    "SOBHA OneWorld Greater Whitefield",
    "One Residences at Sobha One World",
    "Sobha One World price",
    "Sobha World City Hoskote",
    "apartments in Hoskote",
  ],
  alternates: { canonical: "/" },
  manifest: "/site.webmanifest",
  verification: {
    google: "pVvMmkgWTFn8jkycfnej6c1aPcORyRyex7qAgePqhwQ",
  },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: "Sobha One World Hoskote",
    title: "Sobha One World Hoskote | 1–4 BHK Homes from ₹1.09 Cr*",
    description:
      "3,484 RERA-registered homes in 14 wings on 48 acres, 80% open space, a 1,20,000 sq ft clubhouse. Price list, floor plans and master plan.",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Sobha One World Hoskote towers at night (artist's impression)" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sobha One World Hoskote | 1–4 BHK Homes from ₹1.09 Cr*",
    description: "3,484 RERA-registered homes on 48 acres off Old Madras Road, Hoskote. Price list, floor plans, master plan.",
    images: [OG_IMAGE],
  },
};

const BUILD_DATE = new Date().toISOString().slice(0, 10);

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: SITE.address.street,
  addressLocality: SITE.address.locality,
  addressRegion: SITE.address.region,
  postalCode: SITE.address.postal,
  addressCountry: "IN",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ApartmentComplex",
      "@id": `${SITE.url}/#property`,
      name: "Sobha One World Hoskote",
      alternateName: ["SOBHA OneWorld", "One Residences at SOBHA OneWorld", "Sobha Hoskote", "Sobha World City Hoskote"],
      description: `RERA-registered residential project by Sobha Limited on Old Madras Road, Hoskote: ${FACTS.homes} 1–4 BHK apartments in ${FACTS.wings} wings on ${FACTS.landExact}, ${FACTS.openSpace} open space.`,
      url: `${SITE.url}/`,
      image: [`${SITE.url}${OG_IMAGE}`, `${SITE.url}/img/oneworld/sobha-one-world-hoskote-master-plan.webp`],
      telephone: SITE.phone,
      priceRange: "₹1.09 Cr – ₹3.6 Cr*",
      numberOfAccommodationUnits: 3484,
      numberOfRooms: "1-4",
      tourBookingPage: `${SITE.url}/#enquire`,
      address: ADDRESS,
      dateModified: BUILD_DATE,
      containedInPlace: { "@type": "Place", name: "Hoskote, East Bengaluru" },
      makesOffer: UNIT_TYPES.map((u) => {
        const inr = Math.round(Number(u.price.replace(/[^0-9.]/g, "")) * 1e7);
        return {
          "@type": "Offer",
          name: `${u.name} — Sobha One World Hoskote`,
          url: `${SITE.url}/sobha-one-world-hoskote-price`,
          availability: "https://schema.org/InStock",
          priceCurrency: "INR",
          price: inr,
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: inr,
            priceCurrency: "INR",
            valueAddedTaxIncluded: false,
          },
          itemOffered: {
            "@type": "Apartment",
            name: `${u.name} (${u.plan})`,
            numberOfRooms: u.bhk,
            floorSize: { "@type": "QuantitativeValue", value: u.sba, unitCode: "FTK" },
          },
        };
      }),
      amenityFeature: [
        "One Club (1,20,000 sq ft clubhouse)",
        "90 m cricket ground and football field",
        "350 m running track",
        "750 m jogging and cycling track",
        "Leisure pool and kids' pool",
        "Tennis and pickleball courts",
        "Amphitheatre",
        "Pet park",
        "Skating rink",
        "One Emporium retail",
      ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    },
    {
      // channel partner entity — RealEstateAgent is the correct LocalBusiness subtype
      "@type": "RealEstateAgent",
      "@id": `${SITE.url}/#business`,
      name: "Sobha One World Hoskote — Authorised Channel Partner",
      url: `${SITE.url}/`,
      telephone: SITE.phone,
      image: `${SITE.url}${OG_IMAGE}`,
      priceRange: "₹₹₹",
      address: ADDRESS,
      areaServed: ["Hoskote", "East Bangalore", "Whitefield", "Old Madras Road", "Bangalore"].map((name) => ({
        "@type": "Place",
        name,
      })),
      contactPoint: {
        "@type": "ContactPoint",
        telephone: SITE.phone,
        contactType: "Sales",
        availableLanguage: ["English", "Hindi", "Kannada"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: "Sobha One World Hoskote",
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <PopupForm />
        <Attribution />
      </body>
    </html>
  );
}
