import type { Metadata } from "next";
import Link from "next/link";
import GatedPlan from "@/components/GatedPlan";
import PageShell from "@/components/PageShell";
import CtaBanner from "@/components/CtaBanner";
import { SITE, UNIT_MIX, UNIT_TYPES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sobha One World Hoskote Floor Plans | 1-4 BHK Sizes",
  description:
    "Sobha One World Hoskote floor plans: 1, 2, 3 & 4 BHK from 734 to 2,415 sq ft, with carpet areas and room dimensions for all seven unit types.",
  keywords: [
    "Sobha One World Hoskote floor plans",
    "Sobha One World floor plan",
    "Sobha Hoskote floor plan",
    "Sobha One World 3 BHK size",
    "Sobha One World 2 BHK carpet area",
  ],
  alternates: { canonical: "/sobha-one-world-hoskote-floor-plans" },
  openGraph: {
    title: "Sobha One World Hoskote Floor Plans | 734–2,415 sq ft",
    description: "All seven unit plans with super built-up area, carpet area and room sizes.",
    url: `${SITE.url}/sobha-one-world-hoskote-floor-plans`,
    images: ["/img/oneworld/sobha-one-world-hoskote-og.jpg"],
  },
};

/* Room dimensions transcribed from the floor-plan document. */
const ROOMS: Record<string, [string, string][]> = {
  "Type M5": [
    ["Living & dining", "16'9\" × 11'2\""],
    ["Bedroom", "11'2\" × 11'2\""],
    ["Kitchen", "9'3\" × 8'0\""],
    ["Balcony", "3'9\" × 7'7\""],
  ],
  "Type L5": [
    ["Living & dining", "15'7\" × 11'2\""],
    ["Bedroom 1", "11'6\" × 10'10\""],
    ["Bedroom 2", "11'6\" × 10'6\""],
    ["Kitchen", "10'4\" × 7'10\""],
  ],
  "Type K3": [
    ["Living & dining", "17'1\" × 11'6\""],
    ["Bedroom 1", "11'8\" × 11'2\""],
    ["Bedroom 2", "11'6\" × 11'2\""],
    ["Kitchen + utility", "8'10\" × 7'5\" + 6'3\" × 5'3\""],
  ],
  "Type J8": [
    ["Living & dining", "18'3\" × 11'6\""],
    ["Bedrooms 1 & 2", "12'8\" × 11'2\" each"],
    ["Bedroom 3", "11'2\" × 11'4\""],
    ["Kitchen + utility", "7'10\" × 8'10\" + 7'10\" × 5'0\""],
  ],
  "Type F1": [
    ["Living & dining", "23'7\" × 11'6\""],
    ["Master bedroom", "13'1\" × 11'4\""],
    ["Bedrooms 2 & 3", "11'2\" × 11'2\" each"],
    ["Kitchen + utility", "8'2\" × 11'6\" + 7'9\" × 5'3\""],
  ],
  "Type C3": [
    ["Living & dining", "23'7\" × 11'6\""],
    ["Master bedroom", "12'10\" × 11'6\""],
    ["Bedrooms 2–4", "11'5\"–12'8\" × 11'2\""],
    ["Kitchen + utility", "9'4\" × 9'10\" + 9'4\" × 4'11\""],
  ],
  "Type A": [
    ["Living & dining", "24'3\" × 12'2\""],
    ["Master bedroom + walk-in", "11'6\" × 13'5\" + 5'3\" × 5'11\""],
    ["Bedrooms 2–4", "11'2\"–12'10\" × 11'2\"–12'10\""],
    ["Kitchen + utility", "11'6\" × 9'2\" + 9'7\" × 5'3\""],
  ],
};

export default function FloorPlansPage() {
  return (
    <PageShell
      eyebrow="Floor Plans"
      title="Sobha One World Hoskote Floor Plans — 1, 2, 3 & 4 BHK"
      intro="Seven unit types from 734 to 2,415 sq ft super built-up, with carpet areas, plan types and room dimensions taken from the floor-plan set for One Residences."
      image="/img/oneworld/sobha-one-world-hoskote-living-dining.webp"
      imageAlt="Living and dining room at Sobha One World Hoskote (artist's impression)"
      crumbs={[{ name: "Floor Plans", href: "/sobha-one-world-hoskote-floor-plans" }]}
      currentHref="/sobha-one-world-hoskote-floor-plans"
    >
      <h2>Sobha One World Hoskote Unit Types at a Glance</h2>
      <p className="mt-5 text-ink-soft">
        One Residences at Sobha One World has 3,484 homes in seven plans. Every Sobha One World
        floor plan shares the same design rules: a column-free living and dining room that opens
        onto a balcony, an open kitchen with floor-to-ceiling tiling, outdoor AC units hidden in
        shafts, and provision for wardrobes, study desks and TV points in every bedroom. The
        bigger plans add a grand foyer, a separate utility area, guest bedrooms placed by the
        entrance and, in the 4 BHK Grande, a powder room and a walk-in closet.
      </p>

      <div className="my-10 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <caption className="eyebrow mb-5 text-left">Sobha One World floor plan sizes</caption>
          <thead>
            <tr className="border-y border-stone">
              {["Unit type", "Plan", "Super built-up", "Carpet area", "Example wing"].map((h) => (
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
                <td className="py-4 pr-6 text-sm text-ink-soft">{u.plan}</td>
                <td className="py-4 pr-6 text-sm text-ink-soft">{u.sba.toLocaleString("en-IN")} sq ft</td>
                <td className="py-4 pr-6 text-sm text-ink-soft">{u.carpet.toLocaleString("en-IN")} sq ft</td>
                <td className="py-4 pr-6 text-sm text-ink-soft">{u.wing}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-ink-soft">
        The 3 BHK Grande comes in several plans from 1,735 to 1,838 sq ft; the 1,820 sq ft Type
        F1 is shown below. The project mix leans heavily to three-bedroom homes:{" "}
        {UNIT_MIX.map((m) => `${m.homes.toLocaleString("en-IN")} × ${m.bhk}`).join(", ")}.
      </p>

      {UNIT_TYPES.map((u, i) => (
        <section key={u.plan} className="mt-16">
          <h2>
            {u.name} Floor Plan — {u.sba.toLocaleString("en-IN")} sq ft
          </h2>
          <p className="mt-4 text-ink-soft">
            {u.plan} in {u.wing}: super built-up area {u.sba.toLocaleString("en-IN")} sq ft, carpet
            area {u.carpet.toLocaleString("en-IN")} sq ft. Indicative starting price {u.price}.
            {u.plan === "Type J8" && (
              <>
                {" "}Watch the{" "}
                <Link href="/sobha-one-world-hoskote-3d-walkthrough" className="text-gold underline decoration-gold/40">
                  Sobha One World 3 BHK 3D walkthrough
                </Link>{" "}
                to see this plan room by room.
              </>
            )}
          </p>
          <div className="mt-8 grid items-start gap-8 md:grid-cols-[1.1fr_0.9fr]">
            <figure className="w-full overflow-hidden border border-stone bg-black">
              <GatedPlan
                src={u.image}
                name={`${u.name} · ${u.sba.toLocaleString("en-IN")} sq ft`}
                alt={`Sobha One World Hoskote ${u.name} floor plan, ${u.sba} sq ft (${u.plan})`}
                className="aspect-[1100/1519]"
              />
            </figure>
            <dl className="border-t border-stone">
              {ROOMS[u.plan].map(([room, size]) => (
                <div key={room} className="flex items-baseline justify-between gap-4 border-b border-stone py-3.5">
                  <dt className="text-[14px] font-medium">{room}</dt>
                  <dd className="text-right text-sm text-ink-soft">{size}</dd>
                </div>
              ))}
            </dl>
          </div>
          {i === 2 && (
            <div className="mt-12">
              <CtaBanner action="brochure" heading="Get the full Sobha One World floor plan set" sub="Every plan type, wing-wise, with the current price for each." />
            </div>
          )}
        </section>
      ))}

      <h2 className="mt-16">Reading the Sobha Hoskote Floor Plans</h2>
      <p className="mt-5 text-ink-soft">
        Sobha Limited quotes super built-up area (SBA). Carpet area is the usable floor inside
        your walls and is the figure registered with RERA; across Sobha One World it works out to
        roughly 59–61% of SBA. Compare carpet areas when you set Sobha Hoskote against other
        projects. For prices by plan, see the{" "}
        <Link href="/sobha-one-world-hoskote-price" className="text-gold underline decoration-gold/40">
          Sobha One World Hoskote price list
        </Link>
        ; for where each wing sits, see the{" "}
        <Link href="/sobha-one-world-hoskote-master-plan" className="text-gold underline decoration-gold/40">
          master plan
        </Link>
        .
      </p>

      <CtaBanner variant="dark" action="visit" heading="See the plans at the site" sub="Walk the sample flat and the master plan model on Old Madras Road." />

      <p className="mt-10 text-[11.5px] text-ink-soft">
        *Plans, dimensions and areas are as per the floor-plan document and are indicative; they
        may vary slightly by wing and floor. Prices are indicative and exclude taxes and other
        charges. This is not the official website of Sobha Limited.
      </p>
    </PageShell>
  );
}
