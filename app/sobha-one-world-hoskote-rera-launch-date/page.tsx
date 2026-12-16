import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import CtaBanner from "@/components/CtaBanner";
import { FACTS, RERA_PHASES, SITE } from "@/lib/content";

const HREF = "/sobha-one-world-hoskote-rera-launch-date";

export const metadata: Metadata = {
  title: "Sobha One World Hoskote RERA, Launch Date & Possession",
  description:
    "Sobha One World Hoskote RERA numbers for all 6 phases, the June 2026 launch date, EOI history and phase-wise possession dates from July 2032.",
  alternates: { canonical: HREF },
  openGraph: {
    title: "Sobha One World Hoskote RERA & Launch Date",
    description: "Six K-RERA registrations, the June 2026 launch and possession from July 2032.",
    url: `${SITE.url}${HREF}`,
    images: ["/img/oneworld/sobha-one-world-hoskote-elevation-evening.webp"],
  },
};

const TIMELINE = [
  ["Early 2026", "Pre-launch interest builds for the Hoskote project, then known by names such as Sobha Hoskote and Sobha World City."],
  ["7 May 2026", `Building plan approved by the STRR Planning Authority (${FACTS.planApproval.split(" (")[0]}).`],
  ["8 May 2026", "All six phases registered with the Karnataka Real Estate Regulatory Authority."],
  ["May 2026", "Expression-of-interest (EOI) window runs and closes ahead of launch."],
  ["June 2026", "Sobha One World launches; the grand allotment event is held on 13 June 2026."],
  ["Jul–Oct 2026", "Further wings released; around two-thirds of the inventory is open for sale by October 2026."],
  ["Jul 2032 – Sep 2033", "Phase-wise RERA completion dates."],
];

const link = "text-gold underline decoration-gold/40";

export default function ReraPage() {
  return (
    <PageShell
      eyebrow="RERA & Launch Date"
      title="Sobha One World Hoskote RERA Numbers, Launch Date & Possession"
      intro="Sobha One World is RERA-registered in six phases and launched in June 2026. Here are the registration numbers, the wings each one covers, and the completion date Sobha Limited has committed to for each."
      image="/img/oneworld/sobha-one-world-hoskote-elevation-evening.webp"
      imageAlt="Evening elevation of One Residences at Sobha One World Hoskote (artist's impression)"
      crumbs={[{ name: "RERA & Launch Date", href: HREF }]}
      currentHref={HREF}
    >
      <h2>Sobha One World RERA Registration Numbers</h2>
      <p className="mt-5 text-ink-soft">
        One Residences at Sobha One World was registered with the Karnataka Real Estate Regulatory
        Authority (K-RERA) on <strong>{FACTS.reraDate}</strong> as six separate projects, one per
        phase. Each registration covers specific wings, so when you book a unit, the RERA number on
        your agreement depends on the wing.
      </p>
      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-y border-stone">
              {["Phase", "Wings", "K-RERA number", "Homes", "Unit mix", "RERA completion"].map((h) => (
                <th key={h} className="py-3 pr-5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-soft">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RERA_PHASES.map((p) => (
              <tr key={p.phase} className="border-b border-stone">
                <td className="py-4 pr-5 font-serif text-lg">{p.phase}</td>
                <td className="py-4 pr-5">{p.wings}</td>
                <td className="py-4 pr-5 font-mono text-[12.5px]">{p.rera}</td>
                <td className="py-4 pr-5 text-ink-soft">{p.homes}</td>
                <td className="py-4 pr-5 text-ink-soft">{p.mix}</td>
                <td className="py-4 pr-5 text-ink-soft">{p.completion}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-[13px] text-ink-soft">
        Plan approval: {FACTS.planApproval}. Total: 3,484 homes in 14 wings.
      </p>

      <h2 className="mt-14">How to Verify the Sobha One World RERA Details</h2>
      <ol className="mt-5 list-decimal space-y-3 pl-6 text-ink-soft">
        <li>Go to <strong>rera.karnataka.gov.in</strong> and open the registered-projects search.</li>
        <li>Search by promoter name (Sobha Limited) or by the registration number for your wing.</li>
        <li>Open the project page to see the approved plans, the declared completion date, the land documents and the quarterly progress updates.</li>
        <li>Check that the RERA number printed on your allotment letter and agreement matches the wing of your unit.</li>
      </ol>
      <p className="mt-5 text-ink-soft">
        RERA registration means Sobha Limited must build to the approved plans, keep buyer money
        in a designated project account, and deliver by the registered date or pay interest for the
        delay as the Act provides.
      </p>

      <CtaBanner action="brochure" heading="Get the RERA certificates and cost sheet" sub="Wing-wise registration details, approved plans and current prices on WhatsApp." />

      <h2 className="mt-14">Sobha One World Launch Date</h2>
      <p className="mt-5 text-ink-soft">
        Sobha One World launched in <strong>June 2026</strong>, with the grand allotment event held
        on <strong>13 June 2026</strong>. Demand was strong: about 40% of the homes released at
        launch were booked at the launch itself, and bookings had passed ₹2,500 crore by October
        2026. By then Sobha Limited had released around two-thirds of the total inventory, so later
        wings are still coming to market.
      </p>
      <ul className="mt-8 border-t border-stone">
        {TIMELINE.map(([when, what]) => (
          <li key={when} className="grid gap-2 border-b border-stone py-4 sm:grid-cols-[180px_1fr]">
            <b className="font-serif text-lg text-gold">{when}</b>
            <span className="text-ink-soft">{what}</span>
          </li>
        ))}
      </ul>

      <h2 className="mt-14">Sobha Hoskote EOI: What Happened to It</h2>
      <p className="mt-5 text-ink-soft">
        Before launch, buyers could register an expression of interest (EOI) with a refundable
        token to get priority at allotment. That EOI window closed in May 2026, ahead of the June
        launch. There is no EOI now: homes are booked directly from released inventory at the
        current price. If you see &ldquo;Sobha Hoskote EOI open&rdquo; advertised today, it refers to
        the earlier stage, not to an open window.
      </p>

      <h2 className="mt-14">Sobha One World Possession Date by Phase</h2>
      <p className="mt-5 text-ink-soft">
        Possession is phase-wise. In date order, the RERA completion dates are:
      </p>
      <ul className="mt-5 space-y-2 text-ink-soft">
        {[...RERA_PHASES]
          .sort((a, b) => new Date(a.completion).getTime() - new Date(b.completion).getTime())
          .map((p) => (
            <li key={p.phase}>
              <span className="text-gold">—</span> <strong>{p.completion}</strong>: Phase {p.phase}, {p.wings} ({p.mix})
            </li>
          ))}
      </ul>
      <p className="mt-5 text-ink-soft">
        These are the dates registered with K-RERA, not handover promises for a particular unit.
        Large high-rise wings sometimes hand over in stages, so ask which wing your unit is in and
        check that wing&apos;s date. The{" "}
        <Link href="/sobha-one-world-hoskote-master-plan" className={link}>master plan</Link> shows
        where each wing sits on the site.
      </p>

      <h2 className="mt-14">What the Launch Stage Means for Sobha One World Buyers</h2>
      <p className="mt-5 text-ink-soft">
        Buying now means buying an under-construction home with six or seven years to completion.
        The advantages are a wider choice of wings, floors and views, and a price below what
        completed homes in the project are likely to command. The costs are the long wait, GST on
        under-construction property, and paying EMIs while possibly still paying rent. Compare
        the{" "}
        <Link href="/sobha-one-world-hoskote-price" className={link}>price list</Link> with your
        timeline, and read our{" "}
        <Link href="/sobha-one-world-hoskote-review" className={link}>Sobha One World review</Link>{" "}
        for a balanced view.
      </p>

      <CtaBanner variant="dark" action="phone" heading="Ask which Sobha One World wings are open" sub="Current releases, completion dates and unit availability by wing." />

      <p className="mt-10 text-[11.5px] text-ink-soft">
        *RERA details are as registered with K-RERA; verify them on rera.karnataka.gov.in before
        booking. Launch and sales figures are approximate. This is an independent channel-partner
        website, not the official website of Sobha Limited.
      </p>
    </PageShell>
  );
}
