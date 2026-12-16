import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { SITE } from "@/lib/content";

const HREF = "/privacy-policy";

export const metadata: Metadata = {
  title: "Privacy Policy | Sobha One World Hoskote",
  description:
    "Privacy policy for the Sobha One World Hoskote channel-partner website: what enquiry data we collect, how it is used and shared, and your choices.",
  alternates: { canonical: HREF },
  robots: { index: true, follow: true },
};

const UPDATED = "16 December 2026";

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Privacy Policy"
      intro={`How this website collects and uses the details you share when you enquire about Sobha One World Hoskote. Last updated ${UPDATED}.`}
      image="/img/oneworld/sobha-one-world-hoskote-elevation-evening.webp"
      imageAlt="Sobha One World Hoskote elevation (artist's impression)"
      crumbs={[{ name: "Privacy Policy", href: HREF }]}
      currentHref={HREF}
    >
      <div className="space-y-5 text-ink-soft [&_h2]:mt-12 [&_h2]:text-ink">
        <p>
          This website, {SITE.url.replace("https://", "")}, is an independent information website
          run by an authorised channel partner for Sobha One World Hoskote. It is not the official
          website of Sobha Limited. This policy explains what personal information we collect
          through the site and what we do with it.
        </p>

        <h2>Information we collect</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Details you give us</strong> in an enquiry, brochure or site-visit form: your
            name, mobile number, email address (if given) and the configuration you are interested
            in.
          </li>
          <li>
            <strong>Campaign and referral data</strong> attached to your enquiry: the page you
            enquired from, the page you landed on, the referring website, and advertising
            parameters such as UTM source, medium, campaign, term and content, and ad-click
            identifiers (for example gclid, gbraid, wbraid, fbclid, msclkid).
          </li>
          <li>
            <strong>Technical data</strong> collected automatically by our hosting provider and any
            analytics or advertising tags, such as IP address, browser type and pages viewed.
          </li>
        </ul>

        <h2>How we use your information</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>To call, message or email you about Sobha One World Hoskote: prices, floor plans, availability, site visits and offers.</li>
          <li>To arrange site visits and share brochures, cost sheets and documents you ask for.</li>
          <li>To understand which pages and advertising campaigns bring enquiries, so we can improve the site and our advertising.</li>
          <li>To meet legal and regulatory requirements.</li>
        </ul>

        <h2>Who we share it with</h2>
        <p>
          Your enquiry is stored with our website host&apos;s form service and in our lead-management
          records, and shared with Sobha
          Limited&apos;s sales team so that they can attend to your requirement and register you as a
          customer sourced through us. We use service providers for hosting, email, messaging and
          analytics who process data on our behalf. We do not sell or rent your personal
          information to anyone.
        </p>

        <h2>Calls, WhatsApp and messages</h2>
        <p>
          By submitting a form, you agree that we and Sobha Limited may contact you by phone,
          SMS, WhatsApp or email about your enquiry, even if your number is registered on the
          National Do Not Call registry. You can ask us to stop at any time.
        </p>

        <h2>Cookies and tracking</h2>
        <p>
          The site may use cookies and similar technologies from analytics and advertising
          providers (such as Google) to measure visits and the performance of ads. You can block or
          delete cookies in your browser settings; the site will still work.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep enquiry data for as long as needed to respond to you and for our legitimate
          business records, after which it is deleted or anonymised.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask to see, correct or delete the personal information we hold about you, or
          withdraw your consent to being contacted, by calling {SITE.phoneDisplay}. We will act on
          your request within a reasonable time.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this policy from time to time. The date at the top shows when it last
          changed.
        </p>
      </div>
    </PageShell>
  );
}
