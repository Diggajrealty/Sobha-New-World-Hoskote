import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Residences from "@/components/Residences";
import Gallery from "@/components/Gallery";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import StickyCta from "@/components/StickyCta";
import Marquee from "@/components/Marquee";
import SectionRail from "@/components/SectionRail";
import MapEmbed from "@/components/MapEmbed";
import { Ornament, SectionNumber } from "@/components/Ornament";
import { Reveal, SectionHead, Rule } from "@/components/ui";
import {
  AMENITIES,
  BENTO,
  DISTANCES,
  FACTS,
  FAQS,
  POSTS,
  RERA_PHASES,
  SPECS,
  SITE,
  UNIT_TYPES,
  ZONES,
} from "@/lib/content";
import { INNER_PAGES } from "@/lib/pages";
import CtaBanner from "@/components/CtaBanner";
import LeadSection from "@/components/LeadSection";
import LeadButton from "@/components/LeadButton";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE.url}/#faq`,
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const H2 = "text-[clamp(2rem,4.2vw,3.6rem)]";
const LEDE = "text-[clamp(1.05rem,1.5vw,1.22rem)] leading-[1.85] text-ink-soft";
const LINK = "text-gold underline decoration-gold/40";

const HIGHLIGHTS = [
  ["48 acres", "Net site area of 48 acres 15.32 guntas on the 60 m-wide Old Madras Road"],
  ["3,484 homes", "1, 2, 3 and 4 BHK apartments in 14 wings, registered in 6 RERA phases"],
  ["G+45 / G+46", "45 or 46 typical floors over 3 basements and two podium parking levels"],
  ["80% open", "Six landscape zones with more than 30 named gardens, courts and trails"],
  ["1,20,000 sq ft", "One Club: a three-tiered clubhouse around a central green plaza"],
  ["90 m stadium", "A sunken cricket ground and football field ringed by a 350 m running track"],
  ["65,000 sq ft", "One Emporium: low-rise retail and dining on a boulevard at the entrance"],
  ["RERA 2026", "All six phases K-RERA registered on 8 May 2026; possession from July 2032"],
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <SectionRail />
      <main>
        <Hero />
        <Stats />
        <Marquee />

        {/* OVERVIEW */}
        <section id="overview" className="section-y grid-bg wash">
          <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <SectionNumber n="01" label="Overview" />
              <h2 className={H2}>Sobha One World Hoskote — Project Overview</h2>
              <Rule />
              <p className={`dropcap ${LEDE}`}>
                Sobha One World Hoskote is a {FACTS.land} residential community by Sobha Limited
                on Old Madras Road (NH-75), near the Hoskote Toll Gate in East Bengaluru. Marketed
                as SOBHA OneWorld, Greater Whitefield, its first project, One Residences, brings{" "}
                {FACTS.homes} apartments in 14 high-rise wings.
              </p>
              <p className="mt-5 text-ink-soft">
                The homes range from a limited number of 734 sq ft one-bedroom residences to
                2,415 sq ft four-bedroom Grande apartments, with three-bedroom homes making up most
                of the mix. Each wing rises 45 or 46 typical floors above three basements and two
                podium parking levels, and the 14 wings are arranged in a ring around a central
                yard, so most homes look onto landscape instead of into a neighbouring tower.
              </p>
              <p className="mt-5 text-ink-soft">
                Sobha One World launched in June 2026 after all six phases were registered with
                the Karnataka Real Estate Regulatory Authority on 8 May 2026. It was one of
                Bengaluru&apos;s largest residential launches of the year: about 40% of the
                inventory released at launch was booked in the opening weeks. RERA completion
                dates run from July 2032 for the first wings to September 2033 for the last.
              </p>
              <blockquote className="my-8 border-l border-gold py-1.5 pl-7 font-serif text-[clamp(1.25rem,2vw,1.6rem)] italic leading-snug">
                80% of the campus is open space — six themed landscape zones, a 90 m cricket
                ground and kilometres of walking and running trails.
              </blockquote>
              <p className="text-ink-soft">
                Sobha One World Hoskote price starts from {SITE.priceFrom} for a 1 BHK and ₹1.65
                Cr* for a 2 BHK. See the{" "}
                <Link href="/sobha-one-world-hoskote-price" className={LINK}>price list</Link>,{" "}
                <Link href="/sobha-one-world-hoskote-floor-plans" className={LINK}>floor plans</Link>{" "}
                and{" "}
                <Link href="/sobha-one-world-hoskote-master-plan" className={LINK}>master plan</Link>{" "}
                for the detail.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="relative">
              <div className="framed relative aspect-square max-h-[660px] w-full">
                <Image
                  src="/img/oneworld/sobha-one-world-hoskote-towers-day-view.webp"
                  alt="Sobha One World Hoskote high-rise wings on Old Madras Road (artist's impression)"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-[11px] text-ink-soft">Artist&apos;s impression</p>
            </Reveal>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section id="highlights" className="section-y bg-surface">
          <div className="wrap">
            <div className="mb-14">
              <SectionHead
                eyebrow="Highlights"
                title="Sobha One World Hoskote Highlights"
                lede="The project in eight numbers: land, homes, height, open space, clubhouse, sports, retail and approvals."
              />
            </div>
            <div className="grid gap-px border border-stone bg-stone sm:grid-cols-2 lg:grid-cols-4">
              {HIGHLIGHTS.map(([big, small], i) => (
                <Reveal key={big} delay={(i % 4) * 0.05} className="bg-canvas p-8">
                  <b className="mb-3 block font-serif text-3xl font-normal text-gold">{big}</b>
                  <p className="text-sm text-ink-soft">{small}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PRICE */}
        <section id="price" className="section-y">
          <div className="wrap">
            <div className="mb-12">
              <SectionHead
                eyebrow="Price List"
                title="Sobha One World Hoskote Price List"
                lede="Indicative starting prices for every unit type, from the 734 sq ft 1 BHK Luxe to the 2,415 sq ft 4 BHK Grande. Prices rise with floor, view and wing."
              />
            </div>
            <Reveal delay={0.1}>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left">
                  <caption className="eyebrow mb-5 text-left">
                    Sobha One World Hoskote price &amp; size chart
                  </caption>
                  <thead>
                    <tr className="border-y border-stone">
                      {["Unit type", "Super built-up area", "Carpet area", "Starting price*", ""].map((h) => (
                        <th
                          key={h}
                          className="py-4 pr-6 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-soft"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {UNIT_TYPES.map((u) => (
                      <tr key={u.plan} className="border-b border-stone">
                        <td className="py-5 pr-6 font-serif text-xl">{u.name}</td>
                        <td className="py-5 pr-6 text-sm text-ink-soft">{u.sba.toLocaleString("en-IN")} sq ft</td>
                        <td className="py-5 pr-6 text-sm text-ink-soft">{u.carpet.toLocaleString("en-IN")} sq ft</td>
                        <td className="py-5 pr-6 font-serif text-lg text-gold">{u.price}</td>
                        <td className="py-5 text-right">
                          <LeadButton
                            formName={`Price: ${u.name}`}
                            title={`Get the exact ${u.name} price`}
                            note="Floor-wise prices, available units and the payment plan on WhatsApp."
                            className="label-caps whitespace-nowrap border border-gold px-4 py-2.5 text-ink transition-colors duration-500 hover:bg-gold hover:text-white"
                          >
                            Get exact price
                          </LeadButton>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
            <p className="mt-6 text-[11.5px] text-ink-soft">
              *Indicative starting prices, excluding GST, stamp duty, registration and other
              charges. Final prices depend on wing, floor and view and are subject to change; ask
              for the current cost sheet. The 3 BHK Grande spans 1,735–1,838 sq ft.
            </p>
            <p className="mt-6 max-w-3xl text-ink-soft">
              The full{" "}
              <Link href="/sobha-one-world-hoskote-price" className={LINK}>
                Sobha One World price list
              </Link>{" "}
              covers the per-square-foot rate, the payment plan, taxes and the total cost of
              ownership for each configuration.
            </p>
          </div>
        </section>

        <LeadSection
          eyebrow="Cost Sheet"
          heading="Get the Sobha One World Hoskote cost sheet"
          body="Share your details and the sales desk will send the current price list for the wings on sale, with floor-wise rates and the payment plan."
          points={[
            "Unit-wise prices for 1, 2, 3 & 4 BHK",
            "All seven floor plans with carpet areas",
            "Payment plan, taxes and total cost",
            "Site-visit slot at the Old Madras Road site office",
          ]}
          formName="Home: cost sheet"
        />

        {/* FLOOR PLANS */}
        <section id="residences" className="section-y">
          <div className="wrap">
            <div className="mb-14">
              <SectionHead
                eyebrow="Floor Plans"
                title="Sobha One World Hoskote Floor Plans — 1, 2, 3 &amp; 4 BHK"
                lede="Seven plans across four configurations, from 432 to 1,488 sq ft of carpet area. Every plan has a column-free living and dining room opening onto a balcony and an open kitchen."
              />
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-3xl text-ink-soft">
                  Three-bedroom homes make up 2,146 of the 3,484 apartments, followed by 714
                  two-bedroom, 356 four-bedroom and 268 one-bedroom homes. The Grande plans add a
                  foyer with storage, a separate utility area for a washing machine and
                  dishwasher and, in the four-bedroom Grande, a powder room and a walk-in closet.
                  Room-by-room dimensions are on the{" "}
                  <Link href="/sobha-one-world-hoskote-floor-plans" className={LINK}>
                    Sobha One World floor plans page
                  </Link>
                  , or watch the{" "}
                  <Link href="/sobha-one-world-hoskote-3d-walkthrough" className={LINK}>
                    Sobha One World Hoskote 3D walkthrough
                  </Link>{" "}
                  of the 3 BHK sample flat.
                </p>
              </Reveal>
            </div>
            <Residences />
          </div>
        </section>

        {/* MASTER PLAN */}
        <section id="master-plan" className="section-y bg-surface">
          <div className="wrap">
            <div className="mb-12">
              <SectionHead
                eyebrow="Master Plan"
                title="Sobha One World Hoskote Master Plan"
                lede="Fourteen wings in a ring around a sunken cricket ground, six landscape zones, One Club at the entrance and One Emporium on the boulevard."
              />
            </div>
            <Reveal>
              <a
                href="/img/oneworld/sobha-one-world-hoskote-master-plan.webp"
                className="framed relative block aspect-2/1 w-full overflow-hidden bg-[#111]"
              >
                <Image
                  src="/img/oneworld/sobha-one-world-hoskote-master-plan.webp"
                  alt="Sobha One World Hoskote master plan showing 14 wings, the World Stadium and six landscape zones"
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </a>
            </Reveal>
            <div className="mt-12 grid gap-px border border-stone bg-stone md:grid-cols-3">
              {ZONES.map((z, i) => (
                <Reveal key={z.name} delay={(i % 3) * 0.05} className="bg-canvas p-8">
                  <span className="eyebrow mb-2">Zone {["I", "II", "III", "IV", "V", "VI"][i]}</span>
                  <h3 className="mb-3 text-2xl">{z.name}</h3>
                  <p className="text-sm text-ink-soft">{z.blurb}</p>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 max-w-3xl text-ink-soft">
              Wings 1, 2 and 9–14 have 46 typical floors and Wings 3–8 have 45. The entrance
              gateway and roundabout sit on Old Madras Road, with tower drop-offs and school-bus
              bays inside. The{" "}
              <Link href="/sobha-one-world-hoskote-master-plan" className={LINK}>
                Sobha One World master plan page
              </Link>{" "}
              has the full legend.
            </p>
          </div>
        </section>

        {/* AMENITIES */}
        <section id="amenities" className="section-y">
          <div className="wrap">
            <div className="mb-14">
              <SectionHead
                eyebrow="Amenities"
                title="Sobha One World Hoskote Amenities"
                lede="Sobha Limited plans the campus so that a new experience appears every 100 metres: plazas, water features, sports grounds and a 1,20,000 sq ft clubhouse."
              />
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-3xl text-ink-soft">
                  One Club is a three-tiered clubhouse built around a central green plaza, with
                  spaces for work, fitness, wellness, dining, celebrations and learning. In the
                  podium, the World Stadium holds a 90 m-diameter cricket ground and football
                  field inside a 350 m running loop, with 750 m and 1,070 m trails beyond it.
                  Outdoors you get a leisure pool and kids&apos; pool, three pickleball courts, two
                  tennis courts, a multi-sport court, a skating rink, an amphitheatre, a yoga lawn
                  and a pet park. See all{" "}
                  <Link href="/sobha-one-world-hoskote-amenities" className={LINK}>
                    Sobha One World amenities
                  </Link>
                  .
                </p>
              </Reveal>
            </div>

            <div className="grid auto-rows-[200px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[220px] md:grid-cols-4">
              {BENTO.map((tile, i) => (
                <Reveal
                  key={tile.src + i}
                  delay={(i % 4) * 0.06}
                  className={`group relative overflow-hidden ${tile.span}`}
                >
                  <Image
                    src={tile.src}
                    alt={`${tile.title} at Sobha One World Hoskote (artist's impression)`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-1000 ease-lux group-hover:scale-107"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(36,29,22,0.76),rgba(36,29,22,0)_58%)]" />
                  <figcaption className="absolute inset-x-6 bottom-5 z-10 font-serif text-xl leading-tight text-white">
                    <small className="mb-1.5 block font-sans text-[10px] tracking-[0.2em] uppercase text-gold-light">
                      {tile.kicker}
                    </small>
                    {tile.title}
                  </figcaption>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <ul className="mt-14 grid gap-px border border-stone bg-stone sm:grid-cols-2 lg:grid-cols-4">
                {AMENITIES.map((a) => (
                  <li key={a} className="bg-canvas px-5 py-4 text-[13px] text-ink-soft">
                    <span className="mr-2.5 text-gold">—</span>
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <div className="wrap">
          <CtaBanner variant="dark" action="visit" heading="Visit the Sobha One World site office" sub="See the show apartments and the master-plan model on Old Madras Road before you choose a wing." />
        </div>

        {/* SPECIFICATIONS */}
        <section id="specifications" className="section-y">
          <div className="wrap">
            <div className="mb-14">
              <SectionHead
                eyebrow="Specifications"
                title="Sobha One World Hoskote Specifications"
                lede="How the homes are planned and built, from the towers to the kitchen."
              />
            </div>
            <div className="grid gap-px border border-stone bg-stone md:grid-cols-2">
              {SPECS.map((s, i) => (
                <Reveal key={s.head} delay={(i % 2) * 0.06} className="bg-canvas p-8 sm:p-10">
                  <h3 className="mb-3 text-2xl">{s.head}</h3>
                  <p className="text-[15px] text-ink-soft">{s.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Ornament className="py-4" />

        {/* GALLERY */}
        <section id="gallery" className="section-y">
          <div className="wrap">
            <div className="mb-14">
              <SectionHead
                center
                eyebrow="Gallery"
                title="Sobha One World Hoskote Gallery"
                lede="Towers, landscape zones and sample interiors. All images are artist's impressions. Click any frame to open the full-screen viewer."
              />
            </div>
            <Gallery />
            <p className="mt-8 text-center">
              <Link href="/sobha-one-world-hoskote-gallery" className="label-caps inline-flex items-center gap-2 border-b border-gold pb-1 text-ink">
                All Sobha One World photos <ArrowRight size={14} />
              </Link>
            </p>
          </div>
        </section>

        {/* LOCATION */}
        <section id="location" className="section-y bg-surface">
          <div className="wrap grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <SectionNumber n="08" label="Location" />
              <h2 className={H2}>Sobha One World Hoskote Location</h2>
              <Rule />
              <p className={LEDE}>
                Sobha One World sits at Amanidoddakere on the 60 m-wide Old Madras Road, near the
                Hoskote Toll Gate — the eastern edge of Greater Whitefield, with Hoskote town just
                beyond.
              </p>
              <p className="mt-5 text-ink-soft">
                Three big road projects meet here. The Bengaluru Business Corridor (the
                Peripheral Ring Road) is 8 minutes west, and the Satellite Town Ring Road and the
                Bengaluru–Chennai Expressway, due to open in early 2027, are about 10 minutes
                away. A 16 km metro extension from KR Puram to Hoskote is proposed, with a
                station near the toll gate within walking distance of the project. Orion Uptown
                Mall and VIBGYOR High are 2 km away, and ITPL is 11 km.
              </p>

              <ul className="mt-8 border-t border-stone">
                {DISTANCES.map((d) => (
                  <li
                    key={d.place}
                    className="flex items-baseline justify-between gap-5 border-b border-stone py-4"
                  >
                    <b className="text-[14.5px] font-medium">{d.place}</b>
                    <span className="whitespace-nowrap font-serif text-lg text-gold">{d.time}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/sobha-one-world-hoskote-location"
                className="label-caps mt-7 inline-flex items-center gap-2 border-b border-gold pb-1 text-ink"
              >
                Sobha One World location &amp; nearby schools <ArrowRight size={14} />
              </Link>
            </Reveal>

            <Reveal delay={0.1}>
              <MapEmbed />
            </Reveal>
          </div>
        </section>

        {/* RERA & LAUNCH */}
        <section id="rera" className="section-y">
          <div className="wrap">
            <div className="mb-12">
              <SectionHead
                eyebrow="RERA & Possession"
                title="Sobha One World Hoskote RERA, Launch Date &amp; Possession"
                lede={`Registered with K-RERA on ${FACTS.reraDate} in six phases; launched in ${FACTS.launch}; possession phase-wise from ${FACTS.firstPossession}.`}
              />
            </div>
            <Reveal delay={0.1}>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse text-left">
                  <caption className="eyebrow mb-5 text-left">Sobha One World RERA numbers by phase</caption>
                  <thead>
                    <tr className="border-y border-stone">
                      {["Phase", "Wings", "K-RERA number", "RERA completion"].map((h) => (
                        <th key={h} className="py-4 pr-6 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {RERA_PHASES.map((p) => (
                      <tr key={p.rera} className="border-b border-stone">
                        <td className="py-4 pr-6 font-serif text-lg">Phase {p.phase}</td>
                        <td className="py-4 pr-6 text-sm text-ink-soft">{p.wings}</td>
                        <td className="py-4 pr-6 font-mono text-[12.5px]">{p.rera}</td>
                        <td className="py-4 pr-6 text-sm text-gold">{p.completion}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
            <p className="mt-6 max-w-3xl text-ink-soft">
              Verify any number on rera.karnataka.gov.in before you book. The{" "}
              <Link href="/sobha-one-world-hoskote-rera-launch-date" className={LINK}>
                Sobha One World RERA and launch date page
              </Link>{" "}
              covers the unit mix in each phase, the building-plan approval and the launch
              timeline.
            </p>
          </div>
        </section>

        {/* NAME VARIANTS */}
        <section className="section-y bg-surface">
          <div className="wrap max-w-4xl">
            <Reveal>
              <span className="eyebrow mb-4">One Project, Many Names</span>
              <h2 className={H2}>Sobha One World, Sobha Hoskote or Sobha World City?</h2>
              <Rule />
              <p className="text-ink-soft">
                Buyers search for this project in several ways. Sobha Limited&apos;s own name for
                it is <b>SOBHA OneWorld, Greater Whitefield</b>, and its first residential
                project is <b>One Residences at SOBHA OneWorld</b>. Before launch it was widely
                called <b>Sobha Hoskote</b>, <b>Sobha World City Hoskote</b> and{" "}
                <b>Sobha Trinity Hoskote</b>, and it is often spelt <b>Shobha One World</b>. All
                of these point to the same 48-acre project on Old Madras Road, which this site
                calls Sobha One World Hoskote.
              </p>
            </Reveal>
          </div>
        </section>

        {/* INVESTMENT */}
        <section className="section-y">
          <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative order-1 lg:order-none">
              <div className="relative aspect-square w-full">
                <Image
                  src="/img/oneworld/sobha-one-world-hoskote-oneworld-plaza.webp"
                  alt="OneWorld Plaza, the community square at Sobha One World Hoskote (artist's impression)"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <SectionNumber n="11" label="Investment" />
              <h2 className={H2}>Why Buy at Sobha One World Hoskote</h2>
              <Rule />
              <p className={LEDE}>
                The case rests on three things: the address, the scale of the infrastructure
                arriving around it, and the price gap with Whitefield.
              </p>
              <h3 className="mt-9 text-2xl">Infrastructure at the gate</h3>
              <p className="mt-3 text-ink-soft">
                Few addresses in Bengaluru sit this close to three new corridors at once: the
                Satellite Town Ring Road linking 12 satellite towns, the Bengaluru–Chennai
                Expressway bringing Chennai within about three hours, and the Bengaluru Business
                Corridor bypass. Add the proposed metro station near the Hoskote Toll Gate, and the
                commute picture in 2032, when the first wings are handed over, looks very different
                from today&apos;s.
              </p>
              <h3 className="mt-9 text-2xl">A branded township below Whitefield prices</h3>
              <p className="mt-3 text-ink-soft">
                Grade-A apartments in central Whitefield trade well above the Sobha One World
                Hoskote per-square-foot rate, while the travel time between them keeps shrinking.
                Rental demand comes from two pools: technology staff from ITPL, EPIP and the
                Old Madras Road offices, and the manufacturing and logistics belt around Hoskote.
              </p>
              <h3 className="mt-9 text-2xl">The trade-off</h3>
              <p className="mt-3 text-ink-soft">
                This is a long build. RERA possession dates run from July 2032 to September 2033,
                so the purchase suits buyers who can wait six to seven years. Read our{" "}
                <Link href="/sobha-one-world-hoskote-review" className={LINK}>
                  Sobha One World Hoskote review
                </Link>{" "}
                for the full list of pros and cons.
              </p>
            </Reveal>
          </div>
        </section>

        {/* DEVELOPER */}
        <section id="developer" className="section-y bg-surface">
          <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <SectionNumber n="12" label="The Developer" />
              <h2 className={H2}>Sobha Limited — Builder of Sobha One World Hoskote</h2>
              <Rule />
              <p className={LEDE}>
                Sobha Limited, founded in 1995, has delivered well over 100 million sq ft of
                residential and contract projects across India, and it is one of the few Indian
                developers that builds almost entirely in-house.
              </p>
              <p className="mt-5 text-ink-soft">
                Sobha Limited runs its own concrete products, glazing and metalwork, and interiors
                and joinery divisions, so one company is accountable for everything from the slab
                to the wardrobe hinges. Every Sobha One World home goes through 1,456 quality
                checks. With a total sale potential of about ₹7,500 Cr, Sobha One World is among
                the largest projects in Sobha Limited&apos;s portfolio, and over ₹2,500 Cr of
                homes were booked within four months of launch.
              </p>
              <p className="mt-5 text-ink-soft">
                <Link href="/sobha-limited-builder" className={LINK}>
                  Read the Sobha Limited builder profile
                </Link>{" "}
                for its delivery record and other Sobha projects in Bangalore.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="relative">
              <div className="relative aspect-square w-full">
                <Image
                  src="/img/oneworld/sobha-one-world-hoskote-elevation-evening.webp"
                  alt="Evening elevation of One Residences at Sobha One World Hoskote (artist's impression)"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faqs" className="section-y">
          <div className="wrap max-w-4xl">
            <div className="mb-12">
              <SectionHead eyebrow="FAQs" title="Sobha One World Hoskote FAQs" />
            </div>
            <Reveal>
              <Faq />
            </Reveal>
            <p className="mt-8">
              <Link href="/sobha-one-world-hoskote-faqs" className="label-caps inline-flex items-center gap-2 border-b border-gold pb-1 text-ink">
                More Sobha One World questions answered <ArrowRight size={14} />
              </Link>
            </p>
          </div>
        </section>

        <div className="wrap">
          <CtaBanner action="whatsapp" heading="Questions about price, RERA or possession?" sub="Message the sales desk on WhatsApp — replies within working hours." />
        </div>

        {/* BLOG */}
        <section id="blog" className="section-y">
          <div className="wrap">
            <div className="mb-14">
              <SectionHead
                eyebrow="Guides"
                title="Sobha One World Hoskote Guides &amp; Comparisons"
                lede="Research, comparisons and commute analysis on East Bangalore's fastest-changing corridor."
              />
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {POSTS.map((post, i) => (
                <Reveal key={post.href} delay={i * 0.08}>
                  <Link href={post.href} className="group flex h-full flex-col">
                    <div className="relative mb-5 aspect-16/10 overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-1000 ease-lux group-hover:scale-106"
                      />
                    </div>
                    <time dateTime={post.date} className="text-[10.5px] uppercase tracking-[0.2em] text-gold">
                      {post.dateLabel} · {post.read}
                    </time>
                    <h3 className="mb-2 mt-2.5 text-[1.35rem]">{post.title}</h3>
                    <p className="mb-5 flex-1 text-sm text-ink-soft">{post.excerpt}</p>
                    <span className="label-caps self-start border-b border-gold pb-1">Read More</span>
                  </Link>
                </Reveal>
              ))}
            </div>
            <p className="mt-10">
              <Link href="/blog/index.html" className="label-caps inline-flex items-center gap-2 border-b border-gold pb-1 text-ink">
                All guides <ArrowRight size={14} />
              </Link>
            </p>
          </div>
        </section>

        {/* PAGE HUB */}
        <section className="section-y bg-surface">
          <div className="wrap">
            <div className="mb-12">
              <SectionHead
                eyebrow="Project Guides"
                title="Explore Sobha One World Hoskote"
                lede="Detailed pages on every part of the project, written for buyers comparing Hoskote with Whitefield and the rest of East Bangalore."
              />
            </div>
            <div className="grid gap-px border border-stone bg-stone sm:grid-cols-2 lg:grid-cols-3">
              {INNER_PAGES.map((p, i) => (
                <Reveal key={p.href} delay={(i % 3) * 0.06}>
                  <Link
                    href={p.href}
                    className="group flex h-full flex-col bg-canvas p-8 transition-colors duration-500 hover:bg-surface"
                  >
                    <span className="eyebrow mb-3">{p.eyebrow}</span>
                    <h3 className="mb-3 text-xl">{p.linkTitle}</h3>
                    <p className="mb-5 flex-1 text-sm text-ink-soft">{p.linkBlurb}</p>
                    <span className="label-caps flex items-center gap-2 text-gold">
                      Read <ArrowRight size={13} className="transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BAND */}
        <section className="section-y bg-forest text-center">
          <div className="wrap max-w-3xl">
            <Reveal>
              <span className="eyebrow mb-4 text-gold-light">Now Selling</span>
              <h2 className={`${H2} text-white`}>Book Your Home at Sobha One World Hoskote</h2>
              <Rule className="mx-auto" />
              <p className="text-[clamp(1.05rem,1.5vw,1.22rem)] leading-[1.85] text-[#F3EDE1]/80">
                Sobha Limited is releasing wings in stages, and the best floors and views in each
                release go first. Register for the current price list, the floor plans of the wings
                on sale and a site-visit slot.
              </p>
              <LeadButton
                formName="Home: final CTA"
                title="Register for Sobha One World Hoskote"
                className="label-caps mt-8 inline-flex border border-gold bg-gold px-8 py-4 text-white transition-all duration-500 hover:bg-canvas hover:text-ink"
              >
                Register Your Interest
              </LeadButton>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
      <StickyCta />
    </>
  );
}
