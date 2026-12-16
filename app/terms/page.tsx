import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { SITE } from "@/lib/content";

const HREF = "/terms";

export const metadata: Metadata = {
  title: "Terms of Use | Sobha One World Hoskote",
  description:
    "Terms of use for the Sobha One World Hoskote channel-partner website: indicative information, no offer for sale, images, RERA verification and liability.",
  alternates: { canonical: HREF },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Terms of Use"
      intro="The terms on which this Sobha One World Hoskote information website is provided. By using the site you accept them."
      image="/img/oneworld/sobha-one-world-hoskote-towers-day-view.webp"
      imageAlt="Sobha One World Hoskote wings by day (artist's impression)"
      crumbs={[{ name: "Terms of Use", href: HREF }]}
      currentHref={HREF}
    >
      <div className="space-y-5 text-ink-soft [&_h2]:mt-12 [&_h2]:text-ink">
        <h2>About this website</h2>
        <p>
          {SITE.url.replace("https://", "")} is an independent website run by an authorised
          channel partner. It is not the official website of Sobha Limited, and Sobha Limited is
          not responsible for its content. Sobha, SOBHA OneWorld and related names and marks
          belong to Sobha Limited.
        </p>

        <h2>Information is indicative</h2>
        <p>
          Prices, sizes, floor plans, specifications, amenities, timelines and other details on
          this site are indicative, based on information available when they were written, and may
          change without notice. Prices exclude taxes and other charges unless stated. Nothing here
          is an offer, an invitation to buy, or part of any contract. The agreement for sale signed
          with Sobha Limited is the only document that governs a purchase.
        </p>

        <h2>Images</h2>
        <p>
          Renders, elevations, interiors and plans are artist&apos;s impressions for representation
          only. Furniture, fittings and finishes shown may not be part of the standard offering, and
          plans are not to scale.
        </p>

        <h2>RERA</h2>
        <p>
          Sobha One World is registered with the Karnataka Real Estate Regulatory Authority under
          PRM/KA/RERA/1250/304/PR/080526/008634 to 008639. Verify registration details, approved
          plans and completion dates on rera.karnataka.gov.in before you decide. See the{" "}
          <Link href="/sobha-one-world-hoskote-rera-launch-date" className="text-gold underline decoration-gold/40">
            RERA page
          </Link>{" "}
          for the wing-wise numbers.
        </p>

        <h2>Your enquiries</h2>
        <p>
          When you submit a form, you agree to be contacted about Sobha One World Hoskote as set out
          in our{" "}
          <Link href="/privacy-policy" className="text-gold underline decoration-gold/40">
            privacy policy
          </Link>
          . Please give accurate details and only your own contact information.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          We take care to keep the site accurate but make no warranty that it is complete or
          current. We are not liable for any loss arising from reliance on the site; please verify
          all information independently with Sobha Limited before booking.
        </p>

        <h2>Links</h2>
        <p>
          Links to other websites are for convenience. We are not responsible for their content or
          privacy practices.
        </p>

        <h2>Governing law</h2>
        <p>
          These terms are governed by the laws of India, and the courts at Bengaluru have
          jurisdiction. Questions about these terms: call {SITE.phoneDisplay}.
        </p>
      </div>
    </PageShell>
  );
}
