import type { Metadata } from "next";
import Link from "next/link";
import { Check, X } from "lucide-react";
import PageShell from "@/components/PageShell";
import CtaBanner from "@/components/CtaBanner";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sobha One World Hoskote Review 2026 | Pros & Cons",
  description:
    "An honest Sobha One World Hoskote review: pros, cons, RERA status, possession timeline, prices and which buyers the project suits in 2026.",
  keywords: [
    "Sobha One World Hoskote review",
    "Sobha Hoskote reviews",
    "Sobha One World review",
    "is Sobha One World worth buying",
    "Sobha One World reddit",
  ],
  alternates: { canonical: "/sobha-one-world-hoskote-review" },
  openGraph: {
    title: "Sobha One World Hoskote Review 2026 | Pros, Cons & Verdict",
    description:
      "What works at Sobha One World Hoskote, what to weigh carefully, and who the project suits.",
    url: `${SITE.url}/sobha-one-world-hoskote-review`,
    images: ["/img/oneworld/sobha-one-world-hoskote-elevation-evening.webp"],
  },
};

const PROS = [
  "Sobha Limited builds almost everything in-house (concrete products, glazing, metalwork, interiors), and every home goes through 1,456 quality checks.",
  "Fully RERA-registered: six phases, numbers 008634 to 008639, with phase-wise completion dates on record.",
  "80% open space, a 90 m cricket ground at the centre and a 1,20,000 sq ft clubhouse: amenities a smaller plot cannot fit.",
  "Strong launch demand: about 40% of the first release sold at launch, and more than ₹2,500 Cr of homes were booked by October 2026.",
  "Located on Old Madras Road between three big projects: the STRR, the Bengaluru–Chennai Expressway and the Bengaluru Business Corridor.",
  "Real 3 BHK choice: 2,146 of the 3,484 homes are three-bedroom, in plans from 1,510 to 1,838 sq ft.",
];

const CONS = [
  "Long wait: RERA completion runs from July 2032 for Wings 1 & 2 to September 2033 for Wings 5–8.",
  "High-rise living at scale: 3,484 homes in 45–46-floor wings means busy lifts and a large community, not a boutique project.",
  "Carpet area is about 60% of the quoted super built-up area, so the effective rate on usable space is high.",
  "The metro extension to Hoskote is proposed, not yet built; price it in only as upside.",
  "Hoskote's specialist healthcare and premium retail still trail Whitefield's, though Orion Uptown Mall and MVJ Hospital are close by.",
  "Sobha's brand premium is priced in; cheaper per-sq-ft options exist nearby from smaller developers.",
];

const VERDICT = [
  ["End-user family, 6–8 year horizon", "Strong fit", "A 3 BHK in a gated community with a clubhouse and a cricket ground, below Whitefield prices, and time to plan the move."],
  ["Long-term investor", "Good fit", "Rental demand from Whitefield and the Hoskote industrial belt, and a branded township that tends to resell well."],
  ["First-time buyer on a budget", "Consider carefully", "The 1 BHK starts near ₹1.09 Cr*, but taxes add about 11% and EMIs run for years before possession."],
  ["Short-hold investor", "Weak fit", "Possession is 2032–33; exits before then depend on assignment rules and the resale market."],
  ["Buyer who needs a home now", "Not a fit", "This is under construction; look at ready-to-move stock."],
];

export default function ReviewPage() {
  return (
    <PageShell
      eyebrow="Honest Review 2026"
      title="Sobha One World Hoskote Review — Pros, Cons and Who Should Buy"
      intro="A balanced look at East Bangalore's largest launch of 2026: what works at Sobha One World Hoskote, what carries real risk, and which buyers the project suits."
      image="/img/oneworld/sobha-one-world-hoskote-elevation-evening.webp"
      imageAlt="Evening elevation of the Sobha One World Hoskote wings (artist's impression)"
      crumbs={[{ name: "Review", href: "/sobha-one-world-hoskote-review" }]}
      currentHref="/sobha-one-world-hoskote-review"
    >
      <h2>Sobha One World Hoskote Review — Summary Verdict</h2>
      <p className="mt-5 text-ink-soft">
        Sobha One World Hoskote is a large, well-planned and RERA-registered community from one of
        India&apos;s most reliable builders. Its weak points are time and scale: possession is six
        to seven years out, and 3,484 homes in 45–46-floor wings is a big community. For a family
        buying a 3 BHK to live in after 2032, or an investor holding for the long term, it is one
        of the stronger options in East Bangalore. For anyone who needs a home soon, it is not.
      </p>

      <div className="my-10 grid gap-px border border-stone bg-stone md:grid-cols-2">
        <div className="bg-canvas p-7">
          <h3 className="mb-5 text-xl">What works</h3>
          <ul className="space-y-3.5">
            {PROS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-ink-soft">
                <Check size={15} className="mt-1 shrink-0 text-gold" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-canvas p-7">
          <h3 className="mb-5 text-xl">What to weigh</h3>
          <ul className="space-y-3.5">
            {CONS.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm text-ink-soft">
                <X size={15} className="mt-1 shrink-0 text-ink-soft" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h2 className="mt-14">Is Sobha One World Hoskote a Good Investment?</h2>
      <p className="mt-5 text-ink-soft">
        The case rests on location and execution. Old Madras Road at Hoskote is where the STRR,
        the Bengaluru–Chennai Expressway (due early 2027) and the Bengaluru Business Corridor
        converge, and a Purple Line metro extension to a station near the toll gate is proposed.
        Sobha Limited has a long record of delivering what it sells. Launch demand was strong:
        with a total sale potential of around ₹7,500 Cr, Sobha One World was the main driver of
        Sobha&apos;s Bengaluru sales in the quarter it launched.
      </p>
      <p className="mt-4 text-ink-soft">
        The counterweight is price. At an indicative ₹15,700 per sq ft of super built-up area, a
        Sobha One World 3 BHK is not cheap for Hoskote; you pay for the brand, the amenities and
        the build quality. Check the{" "}
        <Link href="/sobha-one-world-hoskote-price" className="text-gold underline decoration-gold/40">
          price list
        </Link>{" "}
        against your budget, including GST and stamp duty.
      </p>

      <CtaBanner action="brochure" heading="Get the numbers before you decide" sub="Current price list, availability by wing and the payment plan." />

      <h2 className="mt-14">Construction Timeline and Risk</h2>
      <p className="mt-5 text-ink-soft">
        All six phases were registered with Karnataka RERA on 8 May 2026, so buyers have the
        statutory protections: escrow of project funds, a registered completion date and
        compensation for delay. The completion dates on record run from 31 July 2032 to 30
        September 2033 depending on the wing. Construction work was scheduled to start in August
        2026. See every number on the{" "}
        <Link href="/sobha-one-world-hoskote-rera-launch-date" className="text-gold underline decoration-gold/40">
          RERA and possession page
        </Link>
        .
      </p>

      <h2 className="mt-14">Who Should Buy at Sobha One World?</h2>
      <div className="my-8 overflow-x-auto">
        <table className="w-full min-w-[620px] border-collapse text-left">
          <thead>
            <tr className="border-y border-stone">
              {["Buyer profile", "Fit", "Why"].map((h) => (
                <th key={h} className="py-4 pr-6 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {VERDICT.map(([who, fit, why]) => (
              <tr key={who} className="border-b border-stone align-top">
                <td className="py-4 pr-6 font-serif text-lg">{who}</td>
                <td className="py-4 pr-6 text-sm text-gold">{fit}</td>
                <td className="py-4 pr-6 text-sm text-ink-soft">{why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-14">Sobha Hoskote Reviews: What Buyers Ask Most</h2>
      <p className="mt-5 text-ink-soft">
        In Sobha Hoskote reviews and online forum threads, the same questions come up: whether the
        project is really 300 acres (it is 48 acres; the rest of the land is marked future
        development), whether Hoskote is too far (ITPL is 11 km away), and whether the 1 BHK is
        worth it (there are only 268 of them, so they go early). The{" "}
        <Link href="/sobha-one-world-hoskote-faqs" className="text-gold underline decoration-gold/40">
          Sobha One World Hoskote FAQs
        </Link>{" "}
        answer each of these, and the{" "}
        <Link href="/sobha-limited-builder" className="text-gold underline decoration-gold/40">
          Sobha Limited builder profile
        </Link>{" "}
        covers the delivery record.
      </p>

      <CtaBanner variant="dark" action="visit" heading="Judge it on site" sub="See the land, the sample flat and the master plan model before you decide." />

      <p className="mt-10 text-[11.5px] text-ink-soft">
        *This review is an independent opinion for information only and is not investment
        advice. Prices are indicative. This is not the official website of Sobha Limited.
      </p>
    </PageShell>
  );
}
