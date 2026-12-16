import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import CtaBanner from "@/components/CtaBanner";
import { FACTS, RERA_PHASES, SITE, UNIT_TYPES, ZONES } from "@/lib/content";

const HREF = "/sobha-one-world-hoskote-master-plan";
const MP = "/img/oneworld/sobha-one-world-hoskote-master-plan.webp";

export const metadata: Metadata = {
  title: "Sobha One World Hoskote Master Plan | 48 Acres, 14 Wings",
  description:
    "Sobha One World Hoskote master plan: 48 acres, 14 wings around a 90 m cricket ground, six landscape zones, One Club and 80% open space.",
  alternates: { canonical: HREF },
  openGraph: {
    title: "Sobha One World Hoskote Master Plan",
    description: "48 acres, 14 wings, six landscape zones and 80% open space on Old Madras Road, Hoskote.",
    url: `${SITE.url}${HREF}`,
    images: [MP],
  },
};

const LEGEND: { zone: string; items: [string, string][] }[] = [
  {
    zone: "I. Temperate Enclave",
    items: [["A", "OneWorld Plaza"], ["B", "Festival Lawn"], ["C", "Activity Deck"], ["D", "Wellness Gardens"], ["E", "Observation Deck"], ["F", "Leisure Pool"], ["G", "Kids' Pool"]],
  },
  {
    zone: "II. Mediterranean Serenity",
    items: [["H", "Oasis Trail"], ["I", "Dry Stream"], ["J", "Tuscan Gardens"], ["K", "Exhibition Square"], ["L", "Amphitheatre"]],
  },
  {
    zone: "III. Tropical Zen",
    items: [["M", "Tranquillity Falls"], ["N", "Lagoon Cove"], ["O", "Reflexology Walk"], ["P", "Rainforest Field"], ["Q", "Yoga Lawn"], ["R", "Zen Courtyard"], ["S", "Play Park"], ["T", "Skating Rink"], ["U", "Tropicana Gardens"]],
  },
  {
    zone: "IV. World Stadium",
    items: [["V", "750 m Jogging / Cycling Track"], ["W", "90 m-dia Cricket Ground & Football Field"], ["X", "350 m Running Track"]],
  },
  {
    zone: "V. Continental Grounds",
    items: [["Y", "Pickleball Courts (3 nos.)"], ["Z", "Play Lawn"], ["AA", "Tennis Courts (2 nos.)"], ["AB", "Multi-sport Court"], ["AC", "Fitness Lawn"], ["AD", "Pet Park"]],
  },
];

const ACCESS = [
  "Entrance Gateway",
  "Common Exit",
  "Entry / Exit Roundabout",
  "Exit Gateway",
  "One Club Drop-off",
  "Jogging / Pathway",
  "Tower Drop-off & School Bus Bay",
  "Entrance to One Emporium",
  "Parking to One Emporium",
  "Organic Waste Converter (OWC)",
  "DG Power House",
];

const link = "text-gold underline decoration-gold/40";

export default function MasterPlanPage() {
  return (
    <PageShell
      eyebrow="Master Plan"
      title="Sobha One World Hoskote Master Plan — 48 Acres, 14 Wings, Six Worlds"
      intro="How the 48-acre site on Old Madras Road is laid out: 14 high-rise wings ringing a central cricket ground, six themed landscape zones, the One Club and the One Emporium retail block — with 80% of the land left open."
      image="/img/oneworld/sobha-one-world-hoskote-banner.webp"
      imageAlt="Sobha One World Hoskote towers at night on Old Madras Road (artist's impression)"
      crumbs={[{ name: "Master Plan", href: HREF }]}
      currentHref={HREF}
    >
      <h2>The Sobha One World Hoskote Master Plan at a Glance</h2>
      <p className="mt-5 text-ink-soft">
        Sobha One World Hoskote is planned as a single, walkable campus on the 60 m-wide Old Madras
        Road near the Hoskote Toll Gate. The 14 wings of One Residences form a loose ring around a
        sunken central yard — the World Stadium — so that most homes look inward over landscape
        rather than across at another tower. Sobha Limited describes the layout with a simple
        promise: every 100 metres of the campus brings a different setting.
      </p>

      <a href={MP} target="_blank" rel="noopener" className="group my-10 block">
        <figure className="framed relative aspect-2/1 w-full overflow-hidden bg-[#111]">
          <Image
            src={MP}
            alt="Sobha One World Hoskote master plan showing 14 wings around the central cricket ground, landscape zones and One Club"
            fill
            sizes="(max-width: 1024px) 100vw, 900px"
            className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </figure>
        <figcaption className="mt-3 text-[12px] text-ink-soft">
          Sobha One World Hoskote master plan (artist&apos;s impression, not to scale). Click to open
          the full-size plan.
        </figcaption>
      </a>

      <h2 className="mt-14">Sobha One World Project Details</h2>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-[14.5px]">
          <tbody>
            {[
              ["Net site area", FACTS.landExact],
              ["Number of homes", FACTS.homes],
              ["Number of wings", String(FACTS.wings)],
              ["Wings 1, 2, 9, 10, 11, 12, 13, 14", "3 basements + ground & first-floor parking + 46 typical floors"],
              ["Wings 3, 4, 5, 6, 7, 8", "3 basements + ground & first-floor parking + 45 typical floors"],
              ["Open space", FACTS.openSpace],
              ["Clubhouse", FACTS.club],
              ["Retail", FACTS.retail],
              ["RERA phases", `${FACTS.phases} (registered ${FACTS.reraDate})`],
              ["Plan approval", FACTS.planApproval],
            ].map(([k, v]) => (
              <tr key={k} className="border-b border-stone">
                <th className="w-[42%] py-4 pr-6 font-medium">{k}</th>
                <td className="py-4 text-ink-soft">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-14">Is Sobha Hoskote a 300-Acre Township?</h2>
      <p className="mt-5 text-ink-soft">
        You will often see Sobha Hoskote described as a 300-acre township. The project that is
        actually planned, approved and RERA-registered — One Residences at Sobha One World — sits
        on <strong>48 acres 15.32 guntas</strong>. The master plan marks the land to the north and
        east as &ldquo;future development&rdquo;, and proposed CDP roads run along the site, so the
        community may grow over time. But everything you can book today, all 3,484 homes in 14
        wings, is inside the 48-acre boundary shown above.
      </p>

      <h2 className="mt-14">Wing Layout Around the Central Cricket Ground</h2>
      <p className="mt-5 text-ink-soft">
        Wings 1 and 2 sit nearest the main entrance on Old Madras Road; Wings 3 to 8 sweep around
        the northern and eastern edges; and Wings 9 to 14 close the ring along the south, beside the
        One Club. In the middle lies the World Stadium: a 90 m-diameter shared cricket ground and
        football field with a 350 m running loop. Wider jogging and cycling trails of 750 m and
        1,070 m thread through the landscape around the wings.
      </p>
      <p className="mt-4 text-ink-soft">
        Every wing has its own drop-off with a school-bus bay, and pedestrian paths connect the
        towers to the club, the courts and the retail boulevard, so day-to-day movement inside the
        campus does not need a car. Unit types are spread across wings — the{" "}
        <Link href="/sobha-one-world-hoskote-floor-plans" className={link}>floor plans page</Link> shows
        which plan sits in which wing, from the {UNIT_TYPES[0].sba} sq ft 1 BHK to the{" "}
        {UNIT_TYPES[UNIT_TYPES.length - 1].sba.toLocaleString("en-IN")} sq ft 4 BHK Grande.
      </p>

      <CtaBanner action="brochure" heading="Get the full-size Sobha One World master plan" sub="High-resolution master plan, wing plans and the brochure, sent on WhatsApp." />

      <h2 className="mt-14">Sobha One World Master Plan Legend</h2>
      <p className="mt-5 text-ink-soft">
        The master plan labels each feature with a letter. Here is the full key, zone by zone:
      </p>
      <div className="mt-8 grid gap-px border border-stone bg-stone sm:grid-cols-2">
        {LEGEND.map((g) => (
          <div key={g.zone} className="bg-canvas p-6">
            <h3 className="mb-3 text-xl">{g.zone}</h3>
            <ul className="space-y-1.5 text-[14px] text-ink-soft">
              {g.items.map(([k, v]) => (
                <li key={k}>
                  <b className="mr-2 inline-block w-7 text-gold">{k}</b>
                  {v}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="bg-canvas p-6">
          <h3 className="mb-3 text-xl">Access &amp; Utilities</h3>
          <ul className="space-y-1.5 text-[14px] text-ink-soft">
            {ACCESS.map((a, i) => (
              <li key={a}>
                <b className="mr-2 inline-block w-7 text-gold">{i + 1}</b>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h2 className="mt-14">The Six Landscape Zones of Sobha One World Hoskote</h2>
      <p className="mt-5 text-ink-soft">
        Three zones borrow from landscapes around the world; three more are given over to sport,
        play and the clubhouse. Shared paving, lighting and signage tie them together so one flows
        into the next. See the{" "}
        <Link href="/sobha-one-world-hoskote-amenities" className={link}>amenities page</Link> for
        what each one offers.
      </p>
      <div className="mt-8 space-y-6">
        {ZONES.map((z) => (
          <div key={z.name} className="border-l border-gold pl-6">
            <h3 className="text-2xl">{z.name}</h3>
            <p className="mt-2 text-ink-soft">{z.blurb}</p>
            <p className="mt-2 text-[13.5px] text-ink-soft">{z.items.join(" · ")}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-14">Sobha One World Phases and Wings</h2>
      <p className="mt-5 text-ink-soft">
        The 14 wings are registered as six RERA phases, each with its own completion date. Details
        and verification steps are on the{" "}
        <Link href="/sobha-one-world-hoskote-rera-launch-date" className={link}>RERA and launch date page</Link>.
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-y border-stone">
              {["Phase", "Wings", "Homes", "Unit mix", "RERA completion"].map((h) => (
                <th key={h} className="py-3 pr-5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-soft">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RERA_PHASES.map((p) => (
              <tr key={p.phase} className="border-b border-stone">
                <td className="py-3 pr-5 font-serif text-lg">{p.phase}</td>
                <td className="py-3 pr-5">{p.wings}</td>
                <td className="py-3 pr-5 text-ink-soft">{p.homes}</td>
                <td className="py-3 pr-5 text-ink-soft">{p.mix}</td>
                <td className="py-3 pr-5 text-ink-soft">{p.completion}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-14">One Club and One Emporium in the Sobha One World Plan</h2>
      <p className="mt-5 text-ink-soft">
        The One Club sits at the south-west of the site with its own drop-off. At about 1,20,000 sq
        ft over three tiers, it is planned around a central green plaza and brings together work,
        recreation, wellness, celebration, dining and learning. Along the boulevard facing Old
        Madras Road, the One Emporium — a 65,000 sq ft low-rise retail block with its own entrance
        and parking — is planned for F&amp;B outlets and lifestyle stores, so daily needs are met
        inside the gates.
      </p>

      <CtaBanner variant="dark" action="visit" heading="Walk the Sobha One World master plan on site" sub="Book a guided site visit on Old Madras Road, Hoskote." />

      <p className="mt-10 text-[11.5px] text-ink-soft">
        *The master plan is an artist&apos;s impression and not to scale. Layouts, amenities and
        phasing are as proposed by Sobha Limited and are subject to change and to sanctioned plans.
        This is an independent channel-partner website, not the official website of Sobha Limited.
      </p>
    </PageShell>
  );
}
