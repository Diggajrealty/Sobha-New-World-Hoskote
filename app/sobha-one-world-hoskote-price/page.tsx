import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import CtaBanner from "@/components/CtaBanner";
import { FACTS, SITE, UNIT_TYPES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sobha One World Hoskote Price List 2026 | 1-4 BHK",
  description:
    "Sobha One World Hoskote price list 2026: 1 BHK from ₹1.09 Cr*, 2 BHK from ₹1.65 Cr*, 3 and 4 BHK prices, per sq ft rate, GST and stamp duty.",
  keywords: [
    "Sobha One World Hoskote price",
    "Sobha One World price",
    "Sobha Hoskote price",
    "Sobha One World Hoskote price list",
    "One Residences at Sobha One World price",
    "flat price in Hoskote Bangalore",
  ],
  alternates: { canonical: "/sobha-one-world-hoskote-price" },
  openGraph: {
    title: "Sobha One World Hoskote Price List 2026 | 1-4 BHK from ₹1.09 Cr*",
    description:
      "Unit-wise prices, per sq ft rate and the all-in cost of an apartment at Sobha One World Hoskote.",
    url: `${SITE.url}/sobha-one-world-hoskote-price`,
    images: ["/img/oneworld/sobha-one-world-hoskote-towers-day-view.webp"],
  },
};

const crore = (p: string) => Math.round(Number(p.replace(/[^0-9.]/g, "")) * 1e7);

const COSTS = [
  ["Indicative base rate", "₹14,700/sq ft at launch; about ₹15,700/sq ft now*"],
  ["Floor rise", "Charged per floor above a threshold, as per the cost sheet"],
  ["Car parking", "Covered podium or basement bay, charged separately"],
  ["One Club membership", "One-time, charged at booking"],
  ["GST (under construction)", "5% of agreement value, without input tax credit"],
  ["Stamp duty (Bengaluru Rural)", "About 5% of agreement value*"],
  ["Registration", "1% of agreement value"],
  ["Maintenance corpus & advance", "Collected at handover"],
];

const PAYMENT = [
  ["Booking amount", "Paid on allotment of the unit"],
  ["Agreement", "Balance up to about 10–20% of the agreement value"],
  ["Construction-linked instalments", "Released at structural and finishing milestones of your wing"],
  ["Offer of possession", "Final instalment, registration charges and deposits"],
];

const offers = {
  "@context": "https://schema.org",
  "@type": "AggregateOffer",
  url: `${SITE.url}/sobha-one-world-hoskote-price`,
  priceCurrency: "INR",
  lowPrice: crore(UNIT_TYPES[0].price),
  highPrice: crore(UNIT_TYPES[UNIT_TYPES.length - 1].price),
  offerCount: UNIT_TYPES.length,
  availability: "https://schema.org/InStock",
  itemOffered: { "@id": `${SITE.url}/#property` },
};

export default function PricePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offers) }}
      />
      <PageShell
        eyebrow="Price List 2026"
        title="Sobha One World Hoskote Price List — 1, 2, 3 & 4 BHK"
        intro="Unit-wise prices for every plan at Sobha One World Hoskote, from the 734 sq ft 1 BHK to the 2,415 sq ft 4 BHK Grande, and the charges that sit outside the headline figure."
        image="/img/oneworld/sobha-one-world-hoskote-towers-day-view.webp"
        imageAlt="Sobha One World Hoskote towers by day (artist's impression)"
        crumbs={[{ name: "Price List", href: "/sobha-one-world-hoskote-price" }]}
        currentHref="/sobha-one-world-hoskote-price"
      >
        <h2>Sobha One World Hoskote Price List by Unit Type</h2>
        <p className="mt-5 text-ink-soft">
          The Sobha One World Hoskote price starts at <strong>₹1.09 Cr*</strong> for the limited
          1 BHK Luxe homes (734 sq ft) and <strong>₹1.65 Cr*</strong> for a 2 BHK Luxe (1,063 sq
          ft). Sobha Limited launched One Residences at Sobha One World in {FACTS.launch}, and all
          six phases are RERA-registered. The prices below are indicative starting figures for
          each plan; the final figure depends on wing, floor, view and the price release in force
          on the day you book.
        </p>

        <div className="my-10 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="eyebrow mb-5 text-left">
              Sobha One World Hoskote price & size chart
            </caption>
            <thead>
              <tr className="border-y border-stone">
                {["Unit type", "Super built-up", "Carpet area", "Starting price*"].map((h) => (
                  <th key={h} className="py-4 pr-6 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {UNIT_TYPES.map((u) => (
                <tr key={u.plan} className="border-b border-stone">
                  <td className="py-4 pr-6 font-serif text-lg">{u.name}</td>
                  <td className="py-4 pr-6 text-sm text-ink-soft">{u.sba.toLocaleString("en-IN")} sq ft</td>
                  <td className="py-4 pr-6 text-sm text-ink-soft">{u.carpet.toLocaleString("en-IN")} sq ft</td>
                  <td className="py-4 pr-6 font-serif text-lg text-gold">{u.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <CtaBanner action="brochure" heading="Get the current Sobha One World cost sheet" sub="Wing-wise availability, floor rise and the payment schedule, sent on WhatsApp." />

        <h2 className="mt-14">Sobha One World Price per Sq Ft</h2>
        <p className="mt-5 text-ink-soft">
          At launch, the base rate for Sobha One World was about ₹14,700 per sq ft of super
          built-up area. After the launch releases, the indicative rate is around ₹15,700 per sq
          ft. That puts a 3 BHK Luxe of 1,510 sq ft at about ₹2.37 Cr* and a 4 BHK Grande of 2,415
          sq ft at about ₹3.6 Cr*. Higher floors, corner units and homes that face the central
          cricket ground carry a premium.
        </p>
        <p className="mt-4 text-ink-soft">
          Per-square-foot comparisons only work on the same measure. Sobha Limited quotes super
          built-up area, which includes a share of the lobbies, lift cores and walls; carpet area
          is the usable floor inside your walls. For a Sobha One World 3 BHK Luxe the carpet area
          is 960 sq ft, so the effective rate on carpet is roughly 1.6 times the quoted rate.
          Use carpet area when you compare against other Hoskote and Whitefield projects.
        </p>

        <h2 className="mt-14">All-In Cost of a Sobha Hoskote Apartment</h2>
        <p className="mt-5 text-ink-soft">
          The headline Sobha Hoskote price is the base cost. Plan for these charges on top:
        </p>
        <dl className="my-8 border-t border-stone">
          {COSTS.map(([k, v]) => (
            <div key={k} className="grid gap-1 border-b border-stone py-4 sm:grid-cols-[1fr_1.3fr] sm:gap-6">
              <dt className="text-[14.5px] font-medium">{k}</dt>
              <dd className="text-sm text-ink-soft">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="text-ink-soft">
          As a rule of thumb, GST, stamp duty and registration add about 11% to the agreement
          value. A ₹2.37 Cr* 3 BHK therefore lands near ₹2.63 Cr* before parking, club membership
          and interiors.
        </p>

        <h2 className="mt-14">Sobha One World Hoskote Payment Plan</h2>
        <p className="mt-5 text-ink-soft">
          Sobha One World is under construction, with RERA completion dates from{" "}
          {FACTS.possession.replace(" (phase-wise, as per RERA)", "")}. Payments follow a
          construction-linked schedule tied to the progress of your wing:
        </p>
        <dl className="my-8 border-t border-stone">
          {PAYMENT.map(([k, v]) => (
            <div key={k} className="grid gap-1 border-b border-stone py-4 sm:grid-cols-[1fr_1.3fr] sm:gap-6">
              <dt className="text-[14.5px] font-medium">{k}</dt>
              <dd className="text-sm text-ink-soft">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="text-ink-soft">
          Because Sobha One World is RERA-registered, all major banks can sanction home loans
          against it, with disbursal in step with the construction schedule. See the{" "}
          <Link href="/sobha-one-world-hoskote-rera-launch-date" className="text-gold underline decoration-gold/40">
            RERA numbers and possession dates
          </Link>{" "}
          for each phase, and the{" "}
          <Link href="/sobha-one-world-hoskote-floor-plans" className="text-gold underline decoration-gold/40">
            floor plans
          </Link>{" "}
          for room sizes before you pick a unit.
        </p>

        <CtaBanner variant="dark" action="whatsapp" heading="Want a price for a specific wing and floor?" sub="Tell us the unit type and budget; we will share what is open today." />

        <p className="mt-10 text-[11.5px] text-ink-soft">
          *All prices and rates are indicative, exclusive of GST, stamp duty, registration,
          parking, club membership and other charges, and subject to change without notice.
          Confirm the current price with the cost sheet before booking. This is not the official
          website of Sobha Limited.
        </p>
      </PageShell>
    </>
  );
}
