"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import EnquiryForm from "./EnquiryForm";
import { isUnlocked, onLeadDone, onOpenLead, type LeadRequest } from "@/lib/lead";

const DELAY_MS = 8500;
const STORAGE_KEY = "sow-popup-seen";
const TIMED: LeadRequest = { formName: "Popup", title: "Get the Sobha One World Hoskote price list" };

/* The site's one enquiry modal. It opens on its own once per session after
   DELAY_MS (skipped for visitors who already enquired), and on demand whenever
   any button calls openLead() — brochure, site visit, price, floor-plan unlock. */
export default function PopupForm() {
  const [req, setReq] = useState<LeadRequest | null>(null);
  // Re-mount the form for each opening so a finished form starts fresh next time.
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    const off = onOpenLead((r) => {
      setReq(r);
      setNonce((n) => n + 1);
    });

    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      // private mode / storage blocked — fall through and show once
    }
    if (seen || isUnlocked()) return off;

    const t = setTimeout(() => setReq((cur) => cur ?? TIMED), DELAY_MS);
    return () => {
      off();
      clearTimeout(t);
    };
  }, []);

  // A submission closes the modal a moment after the thank-you shows.
  useEffect(() => onLeadDone(() => setTimeout(() => setReq(null), 2600)), []);

  function dismiss() {
    setReq(null);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  }

  const open = req !== null;

  // Esc to close + lock background scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && dismiss();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {req && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={dismiss}
          role="dialog"
          aria-modal="true"
          aria-labelledby="popup-heading"
          className="fixed inset-0 z-200 flex items-center justify-center bg-forest-deep/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-md overflow-y-auto"
          >
            <button
              onClick={dismiss}
              aria-label="Close enquiry form"
              className="absolute right-4 top-4 z-10 p-1.5 text-ink-soft transition-colors hover:text-gold"
            >
              <X size={20} />
            </button>

            <div className="border-t-2 border-gold bg-canvas">
              <p id="popup-heading" className="px-6 pt-8 text-center font-serif text-lg text-ink sm:px-9">
                {req.title ?? TIMED.title}
              </p>
              {req.note && (
                <p className="px-6 pt-2 text-center text-[12.5px] text-ink-soft sm:px-9">{req.note}</p>
              )}
              <EnquiryForm key={nonce} compact formName={req.formName} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
