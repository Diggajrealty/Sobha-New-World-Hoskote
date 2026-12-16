"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { Lock } from "lucide-react";
import { isUnlocked, onLeadDone, openLead, previewOf } from "@/lib/lead";

/* A floor plan behind the enquiry form. Locked, it shows only a tiny low-res
   preview, blurred, so the real plan is not downloaded until the visitor
   enquires; any successful enquiry on the site unlocks every plan. */
export default function GatedPlan({
  src,
  alt,
  name,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  src: string;
  alt: string;
  name: string;
  className?: string;
  sizes?: string;
}) {
  // Locked on the server; reads the browser's unlock flag after hydration.
  const unlocked = useSyncExternalStore(onLeadDone, isUnlocked, () => false);

  const unlock = () =>
    openLead({
      formName: `Floor plan: ${name}`,
      title: `Unlock the ${name} floor plan`,
      note: "Share your details to view every Sobha One World Hoskote floor plan instantly.",
    });

  if (unlocked) {
    return (
      <a href={src} target="_blank" rel="noopener" className={`relative block ${className}`}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-contain" />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={unlock}
      aria-label={`Unlock the ${name} floor plan`}
      className={`group relative block w-full overflow-hidden ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- 400-byte placeholder, no optimisation needed */}
      <img
        src={previewOf(src)}
        alt={`${alt} (locked preview)`}
        className="absolute inset-0 h-full w-full scale-110 object-contain blur-md"
      />
      <span className="absolute inset-0 bg-forest-deep/35 transition-colors duration-500 group-hover:bg-forest-deep/50" />
      <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center text-white">
        <span className="flex size-12 items-center justify-center rounded-full border border-gold-light bg-forest-deep/60">
          <Lock size={18} />
        </span>
        <span className="label-caps border border-gold bg-gold px-5 py-3 text-white transition-colors duration-500 group-hover:bg-ink group-hover:border-ink">
          Unlock floor plan
        </span>
        <span className="max-w-[15rem] text-[12px] text-white/85">{name}</span>
      </span>
    </button>
  );
}
