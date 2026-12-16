import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import CtaBanner from "@/components/CtaBanner";
import MapEmbed from "@/components/MapEmbed";
import { DISTANCES, NEARBY, SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sobha One World Hoskote Location | Old Madras Road",
  description:
    "Sobha One World Hoskote location: Old Madras Road near Hoskote Toll Gate, 11 km to ITPL, 10 min to STRR, 40 min to the airport. Site office & map.",
  keywords: [
    "Sobha One World Hoskote location",
    "Sobha One World location",
    "Sobha Hoskote location",
    "Sobha One World marketing office",
    "Sobha Hoskote Bengaluru Karnataka",
    "Hoskote to Whitefield distance",
  ],
  alternates: { canonical: "/sobha-one-world-hoskote-location" },
  openGraph: {
    title: "Sobha One World Hoskote Location & Connectivity",
    description:
      "On Old Madras Road near the Hoskote Toll Gate: schools, hospitals, tech parks and drive times.",
    url: `${SITE.url}/sobha-one-world-hoskote-location`,
    images: ["/img/oneworld/sobha-one-world-hoskote-banner.webp"],
  },
};

const INFRA = [
  ["Bengaluru Business Corridor", "8 min west", "The 116 km Peripheral Ring Road, linked with NICE Road, is planned as a bypass around the city. Its eastern arm meets Old Madras Road just west of the project."],
  ["Satellite Town Ring Road (STRR)", "10 min east", "Links 12 satellite towns (Hoskote, Devanahalli, Doddaballapura, Sarjapura, Attibele and others) without routing through the city, and gives a direct run to the airport."],
  ["Bengaluru–Chennai Expressway", "10 min", "Scheduled to open in early 2027, bringing Chennai within about three hours by road."],
  ["Purple Line metro extension", "Proposed", "A 16 km extension of the Purple Line from KR Puram to Hoskote is proposed, with a station near the Hoskote Toll Gate, within walking distance of the project."],
];

export default function LocationPage() {
  return (
    <PageShell
      eyebrow="Location & Connectivity"
      title="Sobha One World Hoskote Location — Old Madras Road, East Bengaluru"
      intro="Amanidoddakere village on the 60 m-wide Old Madras Road (NH-75), near the Hoskote Toll Gate: where Greater Whitefield meets the STRR, the Chennai Expressway and a proposed metro line."
      image="/img/oneworld/sobha-one-world-hoskote-banner.webp"
      imageAlt="Sobha One World Hoskote towers along Old Madras Road at night (artist's impression)"
      crumbs={[{ name: "Location", href: "/sobha-one-world-hoskote-location" }]}
      currentHref="/sobha-one-world-hoskote-location"
    >
      <h2>Sobha One World Hoskote Address and Location Map</h2>
      <p className="mt-5 text-ink-soft">
        Sobha One World Hoskote is at Amanidoddakere village, Kasaba Hobli, Hoskote taluk, on Old
        Madras Road near the Hoskote Toll Gate, Bengaluru, Karnataka 562114. Sobha Limited markets
        the address as Greater Whitefield: it sits on the same NH-75 corridor that runs west to KR
        Puram, with Whitefield to the south-west. The main entrance gateway and roundabout open
        directly onto Old Madras Road, and a service road runs along the frontage.
      </p>
      <div className="my-10">
        <MapEmbed />
      </div>

      <h2 className="mt-14">Sobha One World Marketing Office: Site Office & Directions</h2>
      <p className="mt-5 text-ink-soft">
        The Sobha One World marketing office (sales gallery and site office) is on the project
        site on Old Madras Road, close to the Hoskote Toll Gate. Coming from KR Puram or
        Whitefield, drive east on Old Madras Road towards Hoskote; the site is on the highway
        close to the toll plaza. From the airport, take the STRR south to Hoskote and come back
        west on NH-75. Visits run every day; book a slot below and our team will meet you there
        with the cost sheet and floor plans for the wings that are open.
      </p>

      <CtaBanner action="visit" heading="Book a visit to the Sobha One World site office" sub="Pick a day and time; we confirm on WhatsApp with directions." />

      <h2 className="mt-14">Distances from Sobha One World Hoskote</h2>
      <ul className="my-8 border-t border-stone">
        {DISTANCES.map((d) => (
          <li key={d.place} className="flex items-baseline justify-between gap-5 border-b border-stone py-4">
            <b className="text-[14.5px] font-medium">{d.place}</b>
            <span className="whitespace-nowrap font-serif text-lg text-gold">{d.time}</span>
          </li>
        ))}
      </ul>

      <h2 className="mt-14">Schools, Hospitals and Offices Near Sobha Hoskote</h2>
      <p className="mt-5 text-ink-soft">
        Much of what a family needs is already within 10 km of the Sobha Hoskote site. Approximate
        road distances:
      </p>
      <div className="my-8 grid gap-px border border-stone bg-stone sm:grid-cols-2">
        {Object.entries(NEARBY).map(([group, rows]) => (
          <div key={group} className="bg-canvas p-7">
            <h3 className="mb-4 text-xl">{group}</h3>
            <ul>
              {rows.map(([name, km]) => (
                <li key={name} className="flex justify-between gap-4 border-b border-stone/70 py-2 text-[13.5px] text-ink-soft last:border-0">
                  <span>{name}</span>
                  <span className="whitespace-nowrap text-gold">{km}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2 className="mt-14">Hoskote to Whitefield Distance and Commute</h2>
      <p className="mt-5 text-ink-soft">
        ITPL is about 11 km from Sobha One World, roughly 25 minutes by road outside peak hours;
        GR Tech Park is 10 km and Brigade Signature Towers 4 km. Peak-hour traffic on Old Madras
        Road and the Whitefield–Hoskote Road can stretch the Whitefield commute, which is why the
        proposed metro station near the toll gate matters. Our{" "}
        <Link href="/blog/connectivity-guide-hoskote-to-whitefield.html" className="text-gold underline decoration-gold/40">
          Hoskote to Whitefield connectivity guide
        </Link>{" "}
        covers routes and timings in detail.
      </p>

      <h2 className="mt-14">Infrastructure Around Sobha One World Hoskote</h2>
      <div className="my-8 grid gap-px border border-stone bg-stone">
        {INFRA.map(([name, when, body]) => (
          <div key={name} className="bg-canvas p-7">
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-xl">{name}</h3>
              <span className="label-caps text-gold">{when}</span>
            </div>
            <p className="text-sm text-ink-soft">{body}</p>
          </div>
        ))}
      </div>
      <p className="text-ink-soft">
        Taken together, these give Sobha One World three ways out of the city that avoid central
        Bengaluru: west to the business corridor, east to the STRR and the airport, and south-east
        to Chennai. The site falls under the STRR planning authority and the Hoskote Town
        Municipal Council, outside the BBMP limits.
      </p>

      <CtaBanner variant="dark" action="brochure" heading="Get the location map and price list" sub="The Sobha One World location map, distances and current prices on WhatsApp." />

      <p className="mt-10 text-[11.5px] text-ink-soft">
        *Distances and travel times are approximate and depend on traffic. Infrastructure marked
        proposed or upcoming depends on government approvals and timelines. This is not the
        official website of Sobha Limited.
      </p>
    </PageShell>
  );
}
