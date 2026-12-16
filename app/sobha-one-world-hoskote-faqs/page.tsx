import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import CtaBanner from "@/components/CtaBanner";
import { SITE } from "@/lib/content";

const HREF = "/sobha-one-world-hoskote-faqs";

export const metadata: Metadata = {
  title: "Sobha One World Hoskote FAQs | Price, RERA, Possession",
  description:
    "Sobha One World Hoskote FAQs: starting price, RERA numbers, possession dates, floor plans, location, home loans, NRI buying and the Sobha Hoskote name.",
  alternates: { canonical: HREF },
  openGraph: {
    title: "Sobha One World Hoskote FAQs",
    description: "Answers on price, RERA, possession, sizes, location and buying at Sobha One World.",
    url: `${SITE.url}${HREF}`,
    images: ["/img/oneworld/sobha-one-world-hoskote-towers-day-view.webp"],
  },
};

type QA = { q: string; a: string };

const GROUPS: { title: string; items: QA[] }[] = [
  {
    title: "Sobha One World Hoskote Project FAQs",
    items: [
      {
        q: "Who is building Sobha One World Hoskote?",
        a: "Sobha Limited, the Bengaluru-headquartered developer known for building almost everything in-house: concrete products, glazing, metalwork, interiors and joinery. Sobha One World is one of its largest Bengaluru launches, with a total sale value of about ₹7,500 crore.",
      },
      {
        q: "What is One Residences at Sobha One World?",
        a: "One Residences is the residential project inside Sobha One World: 3,484 apartments in 14 wings on 48 acres. When people say they booked at Sobha One World, they mean a home in One Residences.",
      },
      {
        q: "How big is the Sobha One World project?",
        a: "The net site area is 48 acres 15.32 guntas, with 3,484 homes in 14 wings, about 53.9 lakh sq ft of saleable area, 80% open space, a 1,20,000 sq ft clubhouse (One Club) and a 65,000 sq ft retail block (One Emporium).",
      },
      {
        q: "Is Sobha One World a gated community with retail inside?",
        a: "Yes. The campus is gated, with an entrance gateway and roundabout on Old Madras Road, and the One Emporium retail block sits on a boulevard within the master plan, planned for F&B outlets and lifestyle stores.",
      },
      {
        q: "Why is Sobha so expensive compared with other builders?",
        a: "Sobha Limited prices at a premium because of its backward-integration model and finishing standards: it manufactures key components itself and runs 1,456 quality checks per home. Buyers pay for consistency of construction and resale value; whether the premium is worth it depends on how much you value build quality over the lowest per-sq-ft rate.",
      },
      {
        q: "Who is bigger, Sobha or Prestige?",
        a: "By annual sales Prestige Group is the larger developer, with more projects across segments (residential, office, retail, hospitality). Sobha Limited is smaller but focused on residential and known for in-house construction. For a buyer the useful comparison is project by project: location, price per sq ft, specifications and delivery record.",
      },
    ],
  },
  {
    title: "Sobha One World Price & Payment FAQs",
    items: [
      {
        q: "What is the starting price of Sobha One?",
        a: "Sobha One World starts at about ₹1.09 Cr* for a 734 sq ft 1 BHK, available in limited numbers. The 2 BHK Luxe (1,063 sq ft) starts at about ₹1.65 Cr*, which is the entry price Sobha Limited quotes for the project.",
      },
      {
        q: "What is the price range for the Sobha Hoskote project?",
        a: "Roughly ₹1.09 Cr* to ₹3.6 Cr*. That spans the 1 BHK up to the 2,415 sq ft 4 BHK Grande. Higher floors, corner units and views of the central cricket ground cost more within each type.",
      },
      {
        q: "What is the price per sq ft at Sobha One World Hoskote?",
        a: "The base rate works out to roughly ₹15,000–15,700 per sq ft of super built-up area at present, before GST, registration and other charges. Sobha Limited revises prices as wings are released, so the rate at booking is what counts.",
      },
      {
        q: "What charges are added on top of the base price?",
        a: "Expect GST at 5% on under-construction homes, stamp duty and registration (about 6% together in Bengaluru Rural), car parking, the clubhouse fee, the maintenance deposit and the legal and documentation charges. Ask for the full cost sheet for the specific unit before booking.",
      },
      {
        q: "Is there a construction-linked payment plan?",
        a: "Payments are linked to construction milestones as set out in the agreement for sale, with a booking amount up front and the balance spread across stages. Plans can change between releases, so ask for the current schedule with your cost sheet.",
      },
    ],
  },
  {
    title: "Sobha One World RERA & Possession FAQs",
    items: [
      {
        q: "What are the RERA numbers for Sobha One World?",
        a: "There are six, one per phase: PRM/KA/RERA/1250/304/PR/080526/008634 (Wings 1 & 2), 008637 (Wings 3 & 4), 008635 (Wings 5 & 6), 008636 (Wings 7 & 8), 008638 (Wings 9–11) and 008639 (Wings 12–14). All were registered on 8 May 2026.",
      },
      {
        q: "When will Sobha One World be ready for possession?",
        a: "RERA completion dates run from 31 July 2032 (Wings 1 & 2) to 30 September 2033 (Wings 5–8). Wings 12–14 are due by 31 August 2032, Wings 3 & 4 by 30 November 2032 and Wings 9–11 by 28 February 2033.",
      },
      {
        q: "Which wing of Sobha One World is completing first?",
        a: "Wings 1 and 2, the 3 and 4 BHK wings nearest the main entrance, have the earliest RERA date: 31 July 2032. If an earlier move-in matters to you, ask for inventory in those wings or in Wings 12–14.",
      },
      {
        q: "Has construction started at Sobha One World?",
        a: "Yes. Construction is under way after the June 2026 launch. Progress is reported quarterly on the Karnataka RERA portal against each registration number.",
      },
    ],
  },
  {
    title: "Sobha One World Floor Plan FAQs",
    items: [
      {
        q: "What is the difference between Luxe and Grande homes?",
        a: "Grande plans are the larger version of each BHK. The 2 BHK Grande (1,204 sq ft) adds a foyer and a separate utility area over the 2 BHK Luxe (1,063 sq ft); the 4 BHK Grande (2,415 sq ft) adds a powder room, a walk-in closet and a bigger living room over the 4 BHK Luxe (2,096 sq ft).",
      },
      {
        q: "What is the carpet area of a 3 BHK at Sobha One World?",
        a: "The 3 BHK Luxe has a carpet area of about 960 sq ft on 1,510 sq ft super built-up; the 3 BHK Grande has about 1,102 sq ft carpet on 1,820 sq ft super built-up.",
      },
      {
        q: "Are Sobha One World apartments Vastu compliant?",
        a: "Entrances and bedrooms are Vastu-aligned in the plans. Exact orientation varies by wing and unit position, so check the facing of the specific unit before booking.",
      },
      {
        q: "How many homes of each type are there?",
        a: "Across the 3,484 homes there are 268 one-bedroom, 714 two-bedroom, 2,146 three-bedroom and 356 four-bedroom apartments. The 4 BHK homes are the scarcest.",
      },
    ],
  },
  {
    title: "Sobha One World Hoskote Location FAQs",
    items: [
      {
        q: "Is Sobha One World in Whitefield or Hoskote?",
        a: "It is on Old Madras Road near the Hoskote Toll Gate, in Amanidoddakere village, Hoskote taluk, PIN 562114. Sobha Limited markets the area as Greater Whitefield; ITPL is about 11 km away.",
      },
      {
        q: "Where is the Sobha One World site and marketing office?",
        a: "The site and its marketing office are on Old Madras Road (NH-75) near the Hoskote Toll Gate, Bengaluru 562114. Call us to book a visit slot and get directions.",
      },
      {
        q: "Is there a metro station near Sobha One World?",
        a: "Not yet. The Purple Line ends at Whitefield (Kadugodi), and a 16 km extension from KR Puram to Hoskote is proposed, with a station near the Hoskote Toll Gate, within walking distance of the project. Treat the metro as a future upside, not a current amenity.",
      },
      {
        q: "How far is Sobha One World from the airport?",
        a: "About 40–45 minutes by road to Kempegowda International Airport, via the STRR and the airport corridor.",
      },
    ],
  },
  {
    title: "Investing in Sobha One World Hoskote",
    items: [
      {
        q: "Is it good to invest in Hoskote?",
        a: "Hoskote has three road projects converging on it (the STRR, the Bengaluru–Chennai Expressway and the Bengaluru Business Corridor), a proposed metro extension, and employment in Whitefield and the Hoskote industrial belt. Entry prices are below Whitefield's. The main risks are the long construction period and how quickly social infrastructure matures around the site.",
      },
      {
        q: "Will Sobha One World give good rental returns?",
        a: "Rental demand will come mainly from Whitefield and ITPL employees and the Hoskote industrial belt. Branded, amenity-rich townships usually rent faster than standalone buildings, but with possession from 2032, rental income is a long-term consideration.",
      },
      {
        q: "How many homes were sold at launch?",
        a: "About 40% of the homes released at launch in June 2026 were booked at launch, and bookings had crossed ₹2,500 crore by October 2026, with around two-thirds of total inventory released.",
      },
    ],
  },
  {
    title: "Buying at Sobha One World: Loans, NRIs & Process",
    items: [
      {
        q: "Which banks give home loans for Sobha One World?",
        a: "RERA-registered Sobha Limited projects are typically approved by the major banks and housing-finance companies. Ask for the list of approving lenders for this project along with your cost sheet.",
      },
      {
        q: "Can NRIs buy at Sobha One World Hoskote?",
        a: "Yes. NRIs can buy residential property in India and pay through NRE/NRO accounts or an Indian home loan. Documents can be signed under a power of attorney if you cannot travel.",
      },
      {
        q: "How do I book a home at Sobha One World?",
        a: "Choose a unit from the available inventory, pay the booking amount, submit KYC, and sign the application. The agreement for sale follows, with payments due as per the construction-linked schedule. We can arrange the cost sheet, a site visit and inventory options.",
      },
      {
        q: "Was there an EOI for Sobha One World?",
        a: "Yes. An expression-of-interest window ran before launch and closed in May 2026, ahead of the June 2026 launch. Bookings now are direct allotments from released inventory.",
      },
    ],
  },
  {
    title: "Sobha Hoskote and Other Names for Sobha One World",
    items: [
      {
        q: "Is Sobha Hoskote the same project as Sobha One World?",
        a: "Yes. Sobha Hoskote is the name most people search for, and it refers to Sobha One World on Old Madras Road at Hoskote.",
      },
      {
        q: "What is Sobha World City Hoskote?",
        a: "Sobha World City was a name used for the Hoskote project before launch. The launched project is Sobha One World, with One Residences as its residential phase.",
      },
      {
        q: "What is Sobha Trinity Hoskote?",
        a: "Sobha Trinity is another pre-launch name you may come across for the same Hoskote project. The registered name is Sobha One World.",
      },
      {
        q: "Is Shobha One World a different project?",
        a: "No, Shobha One World is just an alternative spelling. The developer is Sobha Limited and the project is Sobha One World Hoskote.",
      },
    ],
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: GROUPS.flatMap((g) =>
    g.items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    }))
  ),
};

export default function FaqsPage() {
  return (
    <PageShell
      eyebrow="FAQs"
      title="Sobha One World Hoskote FAQs — Price, RERA, Possession & More"
      intro="Straight answers to the questions buyers ask most about Sobha One World: what it costs, when it completes, how big the homes are, where it is and how to book."
      image="/img/oneworld/sobha-one-world-hoskote-towers-day-view.webp"
      imageAlt="Sobha One World Hoskote wings by day (artist's impression)"
      crumbs={[{ name: "FAQs", href: HREF }]}
      currentHref={HREF}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <p className="text-ink-soft">
        For the numbers behind these answers, see the{" "}
        <Link href="/sobha-one-world-hoskote-price" className="text-gold underline decoration-gold/40">price list</Link>,{" "}
        <Link href="/sobha-one-world-hoskote-floor-plans" className="text-gold underline decoration-gold/40">floor plans</Link> and{" "}
        <Link href="/sobha-one-world-hoskote-rera-launch-date" className="text-gold underline decoration-gold/40">RERA details</Link>.
      </p>

      {GROUPS.map((g, i) => (
        <section key={g.title} className="mt-14">
          <h2>{g.title}</h2>
          <div className="mt-6 border-t border-stone">
            {g.items.map((f) => (
              <details key={f.q} className="group border-b border-stone py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-serif text-xl">
                  <h3 className="text-xl">{f.q}</h3>
                  <span className="mt-1 text-gold transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
          {i === 2 && (
            <CtaBanner action="whatsapp" heading="Still have a question about Sobha One World?" sub="Message the sales desk on WhatsApp for unit-specific answers." />
          )}
        </section>
      ))}

      <CtaBanner variant="dark" action="brochure" heading="Get the Sobha One World Hoskote cost sheet" sub="Unit-wise prices, the payment schedule and current availability." />

      <p className="mt-10 text-[11.5px] text-ink-soft">
        *Prices are indicative and subject to change; taxes and charges extra. Information is as
        available at the time of writing; verify details with the agreement for sale and the
        Karnataka RERA portal. This is an independent channel-partner website, not the official
        website of Sobha Limited.
      </p>
    </PageShell>
  );
}
