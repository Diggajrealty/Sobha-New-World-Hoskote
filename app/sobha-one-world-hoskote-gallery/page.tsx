import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import GatedPlan from "@/components/GatedPlan";
import PageShell from "@/components/PageShell";
import CtaBanner from "@/components/CtaBanner";
import { GALLERY, SITE, UNIT_TYPES } from "@/lib/content";

const HREF = "/sobha-one-world-hoskote-gallery";

export const metadata: Metadata = {
  title: "Sobha One World Hoskote Photos, Images & Renders",
  description:
    "Sobha One World Hoskote photos and images: towers, OneWorld Plaza, Tranquillity Falls, the cricket ground, interiors, master plan and floor plans.",
  alternates: { canonical: HREF },
  openGraph: {
    title: "Sobha One World Hoskote Photos & Images",
    description: "Elevations, landscape zones, sample interiors, master plan and floor plans.",
    url: `${SITE.url}${HREF}`,
    images: ["/img/oneworld/sobha-one-world-hoskote-banner.webp"],
  },
};

type Img = { src: string; alt: string; tall?: boolean; gated?: boolean; name?: string };

const pick = (words: string[]) =>
  GALLERY.filter((g) => words.some((w) => g.src.includes(w)));

const GROUPS: { title: string; blurb: string; images: Img[] }[] = [
  {
    title: "Sobha One World Hoskote Elevation Images",
    blurb: "The high-rise wings of One Residences by day, at dusk and at night, as seen from Old Madras Road.",
    images: pick(["banner", "towers-day", "elevation-evening"]),
  },
  {
    title: "Sobha One World Landscape & Amenity Photos",
    blurb: "Scenes from the six landscape zones: the plaza, the water features, the gardens and the World Stadium.",
    images: pick(["plaza", "world-stadium", "tranquillity", "zen-courtyard", "mediterranean", "lagoon"]),
  },
  {
    title: "Sobha One World Hoskote Interior Images",
    blurb: "Sample interiors showing the column-free living and dining room, the open kitchen, bedrooms and balcony.",
    images: pick(["living-dining", "open-kitchen", "master-bedroom", "kids-bedroom", "balcony"]),
  },
  {
    title: "Sobha One World Master Plan & Floor Plan Images",
    blurb: "The site master plan and all seven unit plans, from the 734 sq ft 1 BHK to the 2,415 sq ft 4 BHK Grande.",
    images: [
      {
        src: "/img/oneworld/sobha-one-world-hoskote-master-plan.webp",
        alt: "Sobha One World Hoskote master plan with 14 wings around the central cricket ground",
      },
      ...UNIT_TYPES.map((u) => ({
        src: u.image,
        alt: `Sobha One World Hoskote ${u.name} floor plan, ${u.sba.toLocaleString("en-IN")} sq ft super built-up area`,
        tall: true,
        gated: true,
        name: `${u.name} · ${u.sba.toLocaleString("en-IN")} sq ft`,
      })),
    ],
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: "Sobha One World Hoskote Photos & Images",
  url: `${SITE.url}${HREF}`,
  image: GROUPS.flatMap((g) =>
    g.images.filter((i) => !i.gated).map((i) => ({
      "@type": "ImageObject",
      contentUrl: `${SITE.url}${i.src}`,
      caption: i.alt,
    }))
  ),
};

export default function GalleryPage() {
  return (
    <PageShell
      eyebrow="Gallery"
      title="Sobha One World Hoskote Photos, Images & Renders"
      intro="Elevations, landscape zones, sample interiors and plans for One Residences at Sobha One World on Old Madras Road, Hoskote. Tap any image to open it full size."
      image="/img/oneworld/sobha-one-world-hoskote-towers-night-view.webp"
      imageAlt="Sobha One World Hoskote towers at night (artist's impression)"
      crumbs={[{ name: "Gallery", href: HREF }]}
      currentHref={HREF}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <p className="text-ink-soft">
        The project is under construction, with completion due phase by phase from 2032, so the
        images below are artist&apos;s impressions of the finished community rather than site
        photographs. For the layout behind them, see the{" "}
        <Link href="/sobha-one-world-hoskote-master-plan" className="text-gold underline decoration-gold/40">
          master plan
        </Link>{" "}
        and the{" "}
        <Link href="/sobha-one-world-hoskote-floor-plans" className="text-gold underline decoration-gold/40">
          floor plans
        </Link>
        .
      </p>

      {GROUPS.map((g, gi) => (
        <section key={g.title} className="mt-14">
          <h2>{g.title}</h2>
          <p className="mt-4 text-ink-soft">{g.blurb}</p>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
            {g.images.map((img) =>
              img.gated ? (
                <figure key={img.src}>
                  <GatedPlan
                    src={img.src}
                    alt={img.alt}
                    name={img.name ?? img.alt}
                    sizes="(max-width: 768px) 50vw, 300px"
                    className="aspect-3/4 bg-[#111]"
                  />
                  <figcaption className="mt-2 text-[12px] leading-snug text-ink-soft">{img.alt}.</figcaption>
                </figure>
              ) : (
              <a key={img.src} href={img.src} target="_blank" rel="noopener" className="group block">
                <figure>
                  <div
                    className={`relative overflow-hidden ${img.tall ? "aspect-3/4 bg-[#111]" : "aspect-square bg-surface"}`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 50vw, 300px"
                      className={`${img.tall || img.src.includes("master-plan") ? "object-contain" : "object-cover"} transition-transform duration-700 group-hover:scale-105`}
                    />
                  </div>
                  <figcaption className="mt-2 text-[12px] leading-snug text-ink-soft">{img.alt.replace(/ \(artist's impression\)$/, "")}. Artist&apos;s impression.</figcaption>
                </figure>
              </a>
              )
            )}
          </div>
          {gi === 1 && (
            <CtaBanner action="visit" heading="See Sobha One World Hoskote in person" sub="Book a guided site visit on Old Madras Road, Hoskote." />
          )}
        </section>
      ))}

      <CtaBanner variant="dark" action="brochure" heading="Get the Sobha One World brochure" sub="The full brochure, high-resolution plans and the price sheet on WhatsApp." />

      <p className="mt-10 text-[11.5px] text-ink-soft">
        *All images are artist&apos;s impressions provided for representation only and may not
        reflect the final product. Interiors show suggested furnishing; fittings and finishes are
        as per the agreement for sale. This is an independent channel-partner website, not the
        official website of Sobha Limited.
      </p>
    </PageShell>
  );
}
