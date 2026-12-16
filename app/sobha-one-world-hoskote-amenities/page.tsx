import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import CtaBanner from "@/components/CtaBanner";
import { BENTO, SITE, ZONES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sobha One World Hoskote Amenities | One Club & Stadium",
  description:
    "Sobha One World Hoskote amenities: 1,20,000 sq ft One Club, 90 m cricket ground, running tracks, pools, six landscape zones and 80% open space.",
  keywords: [
    "Sobha One World Hoskote amenities",
    "Sobha One World clubhouse",
    "One Club Sobha One World",
    "Sobha Hoskote amenities",
    "township amenities Hoskote",
  ],
  alternates: { canonical: "/sobha-one-world-hoskote-amenities" },
  openGraph: {
    title: "Sobha One World Hoskote Amenities | One Club & World Stadium",
    description:
      "A 1,20,000 sq ft clubhouse, a 90 m cricket ground and six themed landscape zones on 48 acres.",
    url: `${SITE.url}/sobha-one-world-hoskote-amenities`,
    images: ["/img/oneworld/sobha-one-world-hoskote-world-stadium-cricket-ground.webp"],
  },
};

export default function AmenitiesPage() {
  return (
    <PageShell
      eyebrow="Amenities & Lifestyle"
      title="Sobha One World Hoskote Amenities — One Club, World Stadium & Six Zones"
      intro="A three-tiered 1,20,000 sq ft clubhouse, a sunken stadium with a 90 m cricket ground, 65,000 sq ft of retail and more than 30 landscape features across 48 acres with 80% open space."
      image="/img/oneworld/sobha-one-world-hoskote-world-stadium-cricket-ground.webp"
      imageAlt="World Stadium with the cricket ground at Sobha One World Hoskote (artist's impression)"
      crumbs={[{ name: "Amenities", href: "/sobha-one-world-hoskote-amenities" }]}
      currentHref="/sobha-one-world-hoskote-amenities"
    >
      <h2>How Sobha One World Hoskote Amenities Are Planned</h2>
      <p className="mt-5 text-ink-soft">
        Sobha Limited planned the Sobha One World Hoskote amenities as a walk through six zones,
        each with its own mood and character, joined by unified paving, lighting and wayfinding.
        Three are landscape zones inspired by gardens around the world (Temperate Enclave,
        Mediterranean Serenity and Tropical Zen). The other three are the World Stadium, the
        Continental Grounds and the One Club. The design brief is that every 100 metres brings
        something new to step into.
      </p>
      <p className="mt-4 text-ink-soft">
        Scale makes this possible. With 3,484 homes on 48 acres and 80% of the land left open,
        Sobha One World can carry a cricket ground, three running and cycling loops and a
        clubhouse the size of a small mall, and still spread the running cost across thousands
        of households.
      </p>

      <div className="my-10 grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[210px] md:grid-cols-4">
        {BENTO.slice(0, 5).map((t, i) => (
          <figure key={t.src} className={`relative overflow-hidden ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
            <Image src={t.src} alt={`${t.title} at Sobha One World Hoskote (artist's impression)`} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(36,29,22,0.75),transparent_58%)]" />
            <figcaption className="absolute inset-x-5 bottom-4 font-serif text-lg text-white">
              <small className="mb-1 block font-sans text-[9.5px] tracking-[0.2em] uppercase text-gold-light">{t.kicker}</small>
              {t.title}
            </figcaption>
          </figure>
        ))}
      </div>

      <h2 className="mt-14">One Club: the Sobha One World Clubhouse</h2>
      <p className="mt-5 text-ink-soft">
        One Club is a three-tiered leisure building of about 1,20,000 sq ft, set around a central
        green plaza. Sobha Limited has planned it to bring work, recreation, wellness,
        celebration, dining and learning under one roof, so it doubles as the community&apos;s
        co-working space, fitness centre and party venue. It has its own drop-off off the main
        entry boulevard.
      </p>

      <h2 className="mt-14">World Stadium and the Sports Grounds</h2>
      <p className="mt-5 text-ink-soft">
        At the centre of the master plan, ringed by the 14 wings, is the World Stadium: a sunken
        sports hub on the podium with a 90 m-diameter cricket ground that doubles as a football
        field, and a 350 m running track around it. A 750 m jogging and cycling track and a
        1,070 m trail run through the wider landscape. The Continental Grounds add three
        pickleball courts, two tennis courts, a multi-sport court, a play lawn, a fitness lawn
        and a pet park.
      </p>

      <CtaBanner action="visit" heading="See the Sobha One World master plan model" sub="Book a site visit on Old Madras Road and walk through the amenity zones." />

      <h2 className="mt-14">Sobha Hoskote Amenities, Zone by Zone</h2>
      <div className="my-8 grid gap-px border border-stone bg-stone sm:grid-cols-2">
        {ZONES.map((z) => (
          <div key={z.name} className="bg-canvas p-7">
            <h3 className="mb-2 text-xl">{z.name}</h3>
            <p className="mb-4 text-sm text-ink-soft">{z.blurb}</p>
            <ul className="space-y-1.5">
              {z.items.map((a) => (
                <li key={a} className="text-[13.5px] text-ink-soft">
                  <span className="mr-2.5 text-gold">—</span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2 className="mt-14">One Emporium Retail at Sobha One World</h2>
      <p className="mt-5 text-ink-soft">
        One Emporium is a 65,000 sq ft low-rise retail block facing the entry boulevard, planned
        for food and beverage outlets, lifestyle stores and daily needs, with its own entrance and
        parking so shoppers from outside do not drive through the residential campus. Together
        with Orion Uptown Mall, 2 km away on Old Madras Road, it covers most errands without a
        trip into Whitefield. See the{" "}
        <Link href="/sobha-one-world-hoskote-location" className="text-gold underline decoration-gold/40">
          location page
        </Link>{" "}
        for nearby schools and hospitals.
      </p>

      <h2 className="mt-14">Open Space and Township Services</h2>
      <p className="mt-5 text-ink-soft">
        Eighty percent of the Sobha One World campus is open space. The wings face a central
        yard, so most homes look onto landscape rather than into another tower. Paths are laid
        out pedestrian-first, school-bus bays sit at the tower drop-offs, and the services
        include a sewage treatment plant below the landscape, an organic waste converter and a DG
        power house. See how it all fits together on the{" "}
        <Link href="/sobha-one-world-hoskote-master-plan" className="text-gold underline decoration-gold/40">
          Sobha One World Hoskote master plan
        </Link>
        .
      </p>

      <CtaBanner variant="dark" action="brochure" heading="Get the amenity list and maintenance estimate" sub="The full zone-wise amenity plan, plus the projected maintenance rate." />

      <p className="mt-10 text-[11.5px] text-ink-soft">
        *Amenities are as per the proposed master plan and may be delivered in phases; they are
        subject to change and to sanctioned plans. Images are artist&apos;s impressions. This is not
        the official website of Sobha Limited.
      </p>
    </PageShell>
  );
}
