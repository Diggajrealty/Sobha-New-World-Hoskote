"use client";

import type { ReactNode } from "react";
import { openLead, type LeadRequest } from "@/lib/lead";

/* A button that opens the shared enquiry modal, usable from server components. */
export default function LeadButton({
  children,
  className = "",
  ...req
}: LeadRequest & { children: ReactNode; className?: string }) {
  return (
    <button type="button" onClick={() => openLead(req)} className={className}>
      {children}
    </button>
  );
}
