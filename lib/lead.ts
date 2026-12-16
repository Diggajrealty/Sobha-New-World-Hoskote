/* Lead capture: first-touch attribution + Netlify Forms submission.
   Netlify detects the "enquiry" form from public/__forms.html at deploy time;
   every field sent here must also be declared there or Netlify drops it. */

export const TRACK = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
  "gclid",
  "gbraid",
  "wbraid",
  "gad_source",
  "gclsrc",
  "msclkid",
  "fbclid",
  "tblci",
] as const;

const KEY = "sow_attr";
const NINETY_DAYS = 90 * 24 * 60 * 60 * 1000;

type Attr = Record<string, string> & { t: string };

function read(): Attr | null {
  try {
    const a = JSON.parse(localStorage.getItem(KEY) || "null") as Attr | null;
    if (a && Date.now() - Number(a.t) < NINETY_DAYS) return a;
  } catch {}
  return null;
}

/* First touch is kept for 90 days; a later visit from a new ad (new UTM or click id) replaces it. */
export function captureAttribution() {
  const qs = new URLSearchParams(location.search);
  const hasNew = TRACK.some((k) => qs.get(k));
  if (read() && !hasNew) return;
  const a: Attr = {
    t: String(Date.now()),
    landing_url: location.href,
    landing_referrer: document.referrer || "",
  };
  TRACK.forEach((k) => (a[k] = qs.get(k) || ""));
  try {
    localStorage.setItem(KEY, JSON.stringify(a));
  } catch {}
}

export function leadPayload(fields: Record<string, string>, formName: string) {
  const a = read() ?? ({} as Partial<Attr>);
  const p: Record<string, string> = {
    "form-name": "enquiry",
    name: fields.name ?? "",
    phone: fields.phone ?? "",
    email: fields.email ?? "",
    configuration: fields.configuration ?? "",
    consent: fields.consent ? "yes" : "",
    form_name: formName,
    page_url: location.href.split("#")[0],
    page_title: document.title,
    referrer: document.referrer || "",
    landing_url: a.landing_url ?? "",
    landing_referrer: a.landing_referrer ?? "",
    submission_id: crypto.randomUUID?.() ?? String(Date.now()),
    submitted_at: new Date().toISOString(),
  };
  TRACK.forEach((k) => (p[k] = a[k] ?? ""));
  return p;
}

/* POST to the static form file, as the Netlify Next.js runtime requires. */
export async function submitLead(payload: Record<string, string>) {
  const r = await fetch("/__forms.html", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(payload).toString(),
  });
  if (!r.ok) throw new Error(`form submit failed: ${r.status}`);
}
