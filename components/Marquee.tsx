"use client";

const ITEMS = [
  "48 Acres · 3,484 Homes",
  "14 Wings · G+46",
  "80% Open Space",
  "1,20,000 Sq Ft One Club",
  "90 M Cricket Ground",
  "K-RERA Registered",
  "On Old Madras Road",
  "Sobha Backward Integration",
];

/* Infinite gold ribbon — pure CSS translate, duplicated track for a seamless loop. */
export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-gold/25 bg-forest py-5">
      <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-14 pr-14 hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-14" aria-hidden={copy === 1}>
            {ITEMS.map((item) => (
              <span
                key={item}
                className="flex items-center gap-14 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.28em] text-[#EADFC8]"
              >
                {item}
                <span className="size-1 rotate-45 bg-gold" />
              </span>
            ))}
          </div>
        ))}
      </div>
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-forest to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-forest to-transparent" />
    </div>
  );
}
