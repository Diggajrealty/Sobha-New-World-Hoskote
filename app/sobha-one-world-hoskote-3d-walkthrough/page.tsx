import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import CtaBanner from "@/components/CtaBanner";
import LeadButton from "@/components/LeadButton";
import WalkthroughPlayer from "@/components/WalkthroughPlayer";
import { SITE, UNIT_TYPES } from "@/lib/content";
import { WALKTHROUGH } from "@/lib/walkthrough";

const HREF = WALKTHROUGH.href;
const J8 = UNIT_TYPES.find((u) => u.plan === "Type J8")!;
const IMG = "/img/oneworld/walkthrough/sobha-one-world-hoskote-3-bhk-sample-flat-";
const link = "text-gold underline decoration-gold/40";

export const metadata: Metadata = {
  title: "Sobha One World Hoskote 3D Walkthrough | 3 BHK Sample Flat Video",
  description:
    "Watch the Sobha One World Hoskote 3D walkthrough: a room-by-room video tour of the 1,510 sq ft 3 BHK Luxe, with sizes, finishes and the sample flat.",
  alternates: { canonical: HREF },
  openGraph: {
    title: "Sobha One World Hoskote 3D Walkthrough",
    description: "Room-by-room 3D video tour of the 1,510 sq ft 3 BHK Luxe sample flat.",
    url: `${SITE.url}${HREF}`,
    type: "video.other",
    images: [WALKTHROUGH.poster],
    videos: [{ url: `${SITE.url}${WALKTHROUGH.src}`, type: "video/mp4", width: 1920, height: 1080 }],
  },
};

const ROOMS = [
  {
    name: "Foyer",
    img: "foyer",
    size: "Entry from the corridor",
    text: "The entrance opens onto a full-height white fluted panel wall with a cove light above it, a round backlit mirror and a black floating shelf. Glossy cream vitrified tile runs from here through the living room, dining area, kitchen and two of the bedrooms, so the home reads as one continuous floor.",
  },
  {
    name: "Living and dining room",
    img: "living-dining",
    size: "18'3\" × 11'6\"",
    text: "The living and dining room is one 18'3\" by 11'6\" space that runs to a full-height sliding door and the balcony. An open bookshelf separates it from the foyer. The dining end takes a six-seat table under a pendant light, and the sofa wall has picture-frame mouldings.",
  },
  {
    name: "TV wall and balcony",
    img: "tv-wall",
    size: "Balcony off the living room",
    text: "The TV wall is a white fluted panel with a floating console and shelves. Beside it, black-framed sliding doors open to the balcony, which has a dark matt floor tile and a vertical-bar railing on a granite ledge.",
  },
  {
    name: "Kitchen and utility",
    img: "kitchen",
    size: "7'10\" × 8'10\" + utility 7'10\" × 5'0\"",
    text: "The L-shaped kitchen measures 7'10\" by 8'10\", with a separate 7'10\" by 5'0\" utility behind a glass door. The sample flat shows handleless matt cabinets, a granite counter, a four-burner hob and a chimney. The utility has its own sink and a small window.",
  },
  {
    name: "Bedroom 2",
    img: "bedroom2",
    size: "12'8\" × 11'2\"",
    text: "Bedrooms 1 and 2 are each 12'8\" by 11'2\". The black-framed window carries a desk ledge, and the common bathroom is next door, in grey stone-look porcelain with a wall-hung WC.",
  },
  {
    name: "Bedroom 3",
    img: "bedroom3",
    size: "11'2\" × 11'4\"",
    text: "The third bedroom is 11'2\" by 11'4\", close to square, which suits a study, a guest room or a child's room. It has the same cream tile floor and black-framed window.",
  },
  {
    name: "Master bedroom",
    img: "master-bedroom",
    size: "12'8\" × 11'2\", with ensuite and balcony",
    text: "The master bedroom changes to a wood-look plank floor tile, with a dark accent wall and slatted panelling behind the bed. A full-wall sliding wardrobe faces the bed. The ensuite and a second balcony open off this room.",
  },
];

const FAQ = [
  {
    q: "Is there a 3D walkthrough of Sobha One World Hoskote?",
    a: `Yes. The video on this page is a 3D walkthrough of the 3 BHK Luxe (Type J8, ${J8.sba.toLocaleString("en-IN")} sq ft super built-up) at Sobha One World, Hoskote. It goes room by room through the foyer, living and dining room, kitchen, two bedrooms and the master bedroom.`,
  },
  {
    q: "Is the walkthrough the actual Sobha One World sample flat?",
    a: "It is a 3D visualisation, not a video shot on site. The room layout follows the Type J8 floor plan, and the finishes and furniture follow the sample flat shown at the Sobha One World site office. It is an artist's impression, and the actual apartment will be built to Sobha Limited's specification.",
  },
  {
    q: "What is the size of the 3 BHK in the walkthrough?",
    a: `The 3 BHK Luxe is ${J8.sba.toLocaleString("en-IN")} sq ft super built-up with a carpet area of ${J8.carpet} sq ft. The living and dining room is 18'3" × 11'6", bedrooms 1 and 2 are 12'8" × 11'2" each, bedroom 3 is 11'2" × 11'4", and the kitchen is 7'10" × 8'10" plus a utility.`,
  },
  {
    q: "What is the price of the 3 BHK shown in the walkthrough?",
    a: `The indicative starting price of the 3 BHK Luxe at Sobha One World Hoskote is ${J8.price}. Prices vary by wing and floor, so ask the sales desk for the current cost sheet.`,
  },
  {
    q: "Can I see the sample flat in person?",
    a: "Yes. The sample flat and the master-plan model are at the Sobha One World site office on Old Madras Road, near the Hoskote toll gate. Book a slot through the form on this page.",
  },
  {
    q: "Are 3D walkthroughs available for the 2 BHK and 4 BHK?",
    a: "This video covers the 3 BHK Luxe. For the 1, 2 and 4 BHK homes, see the floor plans page, or ask the sales desk to share the plans and walkthroughs available for the unit you are considering.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "VideoObject",
      "@id": `${SITE.url}${HREF}#video`,
      name: WALKTHROUGH.title,
      description: WALKTHROUGH.description,
      thumbnailUrl: [`${SITE.url}${WALKTHROUGH.poster}`],
      uploadDate: WALKTHROUGH.uploadDate,
      duration: WALKTHROUGH.durationIso,
      contentUrl: `${SITE.url}${WALKTHROUGH.src}`,
      embedUrl: `${SITE.url}${HREF}`,
      inLanguage: "en-IN",
      isFamilyFriendly: true,
      about: { "@type": "ApartmentComplex", name: "Sobha One World", url: SITE.url },
      hasPart: WALKTHROUGH.chapters.map((c) => ({
        "@type": "Clip",
        name: c.name,
        startOffset: c.start,
        endOffset: c.end,
        url: `${SITE.url}${HREF}?t=${c.start}`,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function WalkthroughPage() {
  return (
    <PageShell
      eyebrow="3D Walkthrough"
      title="Sobha One World Hoskote 3D Walkthrough — 3 BHK Sample Flat Video"
      intro={`Walk through the ${J8.sba.toLocaleString("en-IN")} sq ft 3 BHK Luxe at Sobha One World, room by room, finished as the sample flat: foyer, living and dining, kitchen, three bedrooms and the balconies.`}
      image={`${IMG}living-dining.webp`}
      imageAlt="Sobha One World Hoskote 3 BHK sample flat living and dining room, 3D visualisation"
      crumbs={[{ name: "3D Walkthrough", href: HREF }]}
      currentHref={HREF}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <h2>Watch the Sobha One World Hoskote 3D Walkthrough</h2>
      <p className="mt-5 text-ink-soft">
        This {WALKTHROUGH.durationSec}-second video tours the 3 BHK Luxe at Sobha One World, plan
        Type J8: {J8.sba.toLocaleString("en-IN")} sq ft super built-up and {J8.carpet} sq ft
        carpet. It opens with an aerial view of the 3D site model, with the 14 wings ringed around
        the central cricket ground, then moves inside the apartment. Use the chapter buttons to
        jump to a room.
      </p>
      <div className="mt-8">
        <WalkthroughPlayer />
      </div>
      <p className="mt-3 text-[12px] text-ink-soft">
        3D visualisation, artist&apos;s impression. The site model is not to scale and leaves out
        landscaping. Apartment layout as per the Type J8 floor plan, with
        finishes and furniture as seen in the sample flat. Furniture and décor are not part of the
        offering.
      </p>

      <div className="mt-10 grid gap-px border border-stone bg-stone sm:grid-cols-3">
        {[
          ["Full HD video on WhatsApp", "The walkthrough in full resolution, to share with family."],
          ["Live 3D site tour", "The interactive 3D model of the 48-acre site, on a video call or at the site office."],
          ["Your unit's walkthrough", "Plans and walkthroughs for the 1, 2 or 4 BHK you are considering."],
        ].map(([h, p]) => (
          <div key={h} className="flex flex-col bg-canvas p-6">
            <p className="font-serif text-lg">{h}</p>
            <p className="mt-2 flex-1 text-sm text-ink-soft">{p}</p>
            <LeadButton
              formName={`3D walkthrough: ${h}`}
              title={`Get the ${h.toLowerCase()}`}
              note="The sales desk will share it on WhatsApp, with the current Sobha One World Hoskote price list."
              className="label-caps mt-5 self-start border border-gold bg-gold px-5 py-3 text-white transition-colors duration-500 hover:bg-ink hover:border-ink"
            >
              Request now
            </LeadButton>
          </div>
        ))}
      </div>

      <h2 className="mt-16">Room-by-Room Sobha One World Sample Flat Tour</h2>
      <p className="mt-5 text-ink-soft">
        The 3 BHK Luxe is the most common home at Sobha One World. Three-bedroom homes make up
        2,146 of the project&apos;s 3,484 homes, and the Luxe is the compact one at{" "}
        {J8.sba.toLocaleString("en-IN")} sq ft. Here is what each room in the walkthrough shows,
        with the sizes from the floor plan.
      </p>

      {ROOMS.map((r, i) => (
        <section key={r.name} className="mt-12">
          <h3 className="text-2xl">
            {r.name} <span className="text-base text-ink-soft">· {r.size}</span>
          </h3>
          <div className="mt-5 grid items-start gap-6 md:grid-cols-2">
            <figure className="relative aspect-video overflow-hidden bg-surface">
              <Image
                src={`${IMG}${r.img}.webp`}
                alt={`Sobha One World Hoskote 3 BHK sample flat ${r.name.toLowerCase()}, 3D visualisation`}
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover"
                loading={i < 2 ? "eager" : "lazy"}
              />
            </figure>
            <p className="text-ink-soft">{r.text}</p>
          </div>
          {i === 3 && (
            <CtaBanner
              action="visit"
              heading="See the Sobha One World sample flat in person"
              sub="Walk the show apartment and the master-plan model at the Old Madras Road site office."
            />
          )}
        </section>
      ))}

      <h2 className="mt-16">How the 3 BHK Luxe Compares at Sobha One World</h2>
      <p className="mt-5 text-ink-soft">
        Sobha One World Hoskote offers three-bedroom homes in two formats. The 3 BHK Luxe in this
        walkthrough is {J8.sba.toLocaleString("en-IN")} sq ft. The 3 BHK Grande runs from 1,735
        to 1,838 sq ft and adds a larger living room and master bedroom. Every plan, with carpet
        areas, is on the{" "}
        <Link href="/sobha-one-world-hoskote-floor-plans" className={link}>
          Sobha One World Hoskote floor plans
        </Link>{" "}
        page, and indicative prices for each are on the{" "}
        <Link href="/sobha-one-world-hoskote-price" className={link}>
          price list
        </Link>
        .
      </p>
      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[520px] border-t border-stone text-left text-sm">
          <thead>
            <tr className="border-b border-stone">
              {["Unit type", "Plan", "Super built-up", "Carpet", "Starting price*"].map((h) => (
                <th key={h} className="py-3 pr-4 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {UNIT_TYPES.filter((u) => u.bhk === 3).map((u) => (
              <tr key={u.plan} className="border-b border-stone">
                <td className="py-3 pr-4">{u.name}</td>
                <td className="py-3 pr-4 text-ink-soft">{u.plan}</td>
                <td className="py-3 pr-4">{u.sba.toLocaleString("en-IN")} sq ft</td>
                <td className="py-3 pr-4">{u.carpet.toLocaleString("en-IN")} sq ft</td>
                <td className="py-3 pr-4 text-gold">{u.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-16">Beyond the Apartment: Sobha One World Hoskote</h2>
      <p className="mt-5 text-ink-soft">
        The walkthrough shows the inside of one home. The community around it covers 48 acres on
        Old Madras Road, with 14 wings around a central cricket ground and about 80% of the land
        left open. For the layout, see the{" "}
        <Link href="/sobha-one-world-hoskote-master-plan" className={link}>master plan</Link>; for
        the One Club and landscape zones, see the{" "}
        <Link href="/sobha-one-world-hoskote-amenities" className={link}>amenities</Link>; and for
        renders of the towers, see the{" "}
        <Link href="/sobha-one-world-hoskote-gallery" className={link}>gallery</Link>.
      </p>

      <h2 className="mt-16">Sobha One World 3D Walkthrough FAQs</h2>
      <div className="mt-6 divide-y divide-stone border-y border-stone">
        {FAQ.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="cursor-pointer list-none font-medium">{f.q}</summary>
            <p className="mt-3 text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>

      <CtaBanner
        variant="dark"
        action="brochure"
        heading="Get the Sobha One World walkthrough and price list"
        sub="The full HD video, all seven floor plans and the current cost sheet on WhatsApp."
      />
    </PageShell>
  );
}
