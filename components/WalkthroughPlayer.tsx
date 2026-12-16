"use client";

import { useEffect, useRef } from "react";
import { Play } from "lucide-react";
import { WALKTHROUGH } from "@/lib/walkthrough";

/* The walkthrough video with chapter buttons that jump to each room. The video
   itself is never gated: Google only indexes a video it can watch on the page. */
export default function WalkthroughPlayer() {
  const ref = useRef<HTMLVideoElement>(null);

  // ?t=SECONDS (used by the chapter URLs in the video schema) starts at that room.
  useEffect(() => {
    const t = Number(new URLSearchParams(window.location.search).get("t"));
    if (t > 0 && ref.current) ref.current.currentTime = t;
  }, []);

  const seek = (t: number) => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = t;
    void v.play();
  };

  return (
    <div>
      <video
        ref={ref}
        controls
        playsInline
        preload="metadata"
        poster={WALKTHROUGH.poster}
        className="aspect-video w-full bg-black"
        aria-label={WALKTHROUGH.title}
      >
        <source src={WALKTHROUGH.src} type="video/mp4" />
        <a href={WALKTHROUGH.src}>Download the Sobha One World Hoskote 3D walkthrough video</a>
      </video>
      <ol className="mt-4 flex flex-wrap gap-2" aria-label="Video chapters">
        {WALKTHROUGH.chapters.map((c) => (
          <li key={c.name}>
            <button
              type="button"
              onClick={() => seek(c.start)}
              className="flex items-center gap-1.5 border border-stone bg-canvas px-3 py-2 text-[12.5px] text-ink transition-colors hover:border-gold hover:text-gold"
            >
              <Play size={11} />
              <span className="tabular-nums text-ink-soft">0:{String(c.start).padStart(2, "0")}</span> {c.name}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
