"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/lead";

/* Records first-touch UTM / ad-click parameters on whichever page a visitor lands. */
export default function Attribution() {
  useEffect(() => captureAttribution(), []);
  return null;
}
