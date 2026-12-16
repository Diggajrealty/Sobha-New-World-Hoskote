/* Lead capture: first-touch attribution, then every enquiry goes to two places:
   1. the CRM intake (same feed as srivanam.info / myhomebangalore.info), routed to the
      CRM project "Sobha One World" by crm_project;
   2. Netlify Forms, as a backup and for email alerts. Netlify detects the "enquiry"
      form from public/__forms.html at deploy time; every field sent there must also be
      declared in that file or Netlify drops it.
   The visitor sees success if either one accepts the lead.
   The intake key is public by design (browser-side form); the CRM's
   INTAKE_ALLOWED_ORIGINS is what limits which sites can post with it. */

export const CRM = {
  url: "https://api-production-f375.up.railway.app/intake/acfec0ab-3f54-4f86-adb1-9d652ad9ecee",
  key: "3b3e75f5-6a84-4201-abd5-207b1216c28a",
  project: "Sobha One World",
  builder: "Sobha",
};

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

function crmBody(p: Record<string, string>) {
  const path = location.pathname;
  const { "form-name": _formName, ...rest } = p;
  void _formName;
  return {
    ...rest,
    message: "",
    crm_project: CRM.project,
    crm_builder: CRM.builder,
    source_host: location.hostname,
    site_url: location.origin,
    site_name: "Sobha One World Hoskote",
    page_path: path,
    page_slug: path.split("/").filter(Boolean).pop() || "home",
    route_key: location.hostname + path,
  };
}

async function toCrm(p: Record<string, string>) {
  const r = await fetch(CRM.url, {
    method: "POST",
    headers: { "content-type": "application/json", "x-luna-key": CRM.key },
    body: JSON.stringify(crmBody(p)),
    keepalive: true,
  });
  if (!r.ok) throw new Error(`crm ${r.status}`);
}

/* POST to the static form file, as the Netlify Next.js runtime requires. */
async function toNetlify(p: Record<string, string>) {
  const r = await fetch("/__forms.html", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(p).toString(),
    keepalive: true,
  });
  if (!r.ok) throw new Error(`netlify ${r.status}`);
}

/* Sends to both; resolves when either accepts the lead, throws only if both fail. */
export async function submitLead(payload: Record<string, string>) {
  const res = await Promise.allSettled([toCrm(payload), toNetlify(payload)]);
  if (res.every((r) => r.status === "rejected")) {
    throw new Error(res.map((r) => (r as PromiseRejectedResult).reason).join("; "));
  }
}

/* ---- Site-wide lead modal and gated content ---------------------------------
   Any button can open the shared enquiry modal with openLead(); a successful
   submission unlocks gated content (floor plans) for this browser. */

export type LeadRequest = { formName: string; title?: string; note?: string };

const OPEN_EVENT = "sow:open-lead";
const DONE_EVENT = "sow:lead-done";
const UNLOCK_KEY = "sow_unlocked";

export function openLead(req: LeadRequest) {
  window.dispatchEvent(new CustomEvent<LeadRequest>(OPEN_EVENT, { detail: req }));
}

export function onOpenLead(fn: (req: LeadRequest) => void) {
  const h = (e: Event) => fn((e as CustomEvent<LeadRequest>).detail);
  window.addEventListener(OPEN_EVENT, h);
  return () => window.removeEventListener(OPEN_EVENT, h);
}

export function isUnlocked() {
  try {
    return localStorage.getItem(UNLOCK_KEY) === "1";
  } catch {
    return false;
  }
}

export function markLeadDone() {
  try {
    localStorage.setItem(UNLOCK_KEY, "1");
  } catch {}
  window.dispatchEvent(new Event(DONE_EVENT));
}

export function onLeadDone(fn: () => void) {
  window.addEventListener(DONE_EVENT, fn);
  return () => window.removeEventListener(DONE_EVENT, fn);
}

/* Low-res preview shown while a floor plan is locked. */
export function previewOf(src: string) {
  return src.replace("/img/oneworld/", "/img/oneworld/preview/");
}
