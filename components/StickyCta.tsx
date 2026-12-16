"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, MessageCircle, FileText } from "lucide-react";
import { SITE } from "@/lib/content";
import { openLead } from "@/lib/lead";

const ENQUIRE = { formName: "Sticky bar", title: "Get the Sobha One World Hoskote price list" };

/* Mobile: a fixed bottom bar (Enquire · Call · WhatsApp), always visible.
   Desktop: floating buttons that appear once the hero has scrolled away. */
export default function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-90 grid grid-cols-[1.6fr_1fr_1fr] border-t border-gold/40 bg-forest-deep text-white md:hidden">
        <button
          type="button"
          onClick={() => openLead(ENQUIRE)}
          className="label-caps flex items-center justify-center gap-2 bg-gold py-4"
        >
          <FileText size={15} /> Enquire Now
        </button>
        <a href={`tel:${SITE.phone}`} className="label-caps flex items-center justify-center gap-2 py-4">
          <Phone size={15} /> Call
        </a>
        <a
          href={`https://wa.me/${SITE.whatsapp}`}
          className="label-caps flex items-center justify-center gap-2 border-l border-white/15 py-4"
        >
          <MessageCircle size={15} /> WhatsApp
        </a>
      </div>
      {/* keeps the footer clear of the bar on mobile */}
      <div className="h-14 md:hidden" aria-hidden="true" />

      {/* desktop floating buttons */}
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-5 right-5 z-90 hidden flex-col items-end gap-3 md:flex"
          >
            <button
              type="button"
              onClick={() => openLead(ENQUIRE)}
              className="label-caps flex items-center gap-2 rounded-full bg-gold px-6 py-4 text-white shadow-[0_14px_30px_-10px_rgba(43,36,30,0.65)] transition-all duration-400 hover:-translate-y-0.5 hover:bg-ink"
            >
              <FileText size={15} /> Get Price List
            </button>
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              aria-label="Chat on WhatsApp"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-forest bg-forest text-white shadow-[0_14px_30px_-10px_rgba(43,36,30,0.65)] transition-all duration-400 hover:-translate-y-0.5 hover:bg-forest-deep"
            >
              <MessageCircle size={21} />
            </a>
            <a
              href={`tel:${SITE.phone}`}
              aria-label="Call the sales team"
              className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-white shadow-[0_14px_30px_-10px_rgba(43,36,30,0.65)] transition-all duration-400 hover:-translate-y-0.5 hover:bg-ink"
            >
              <Phone size={20} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
