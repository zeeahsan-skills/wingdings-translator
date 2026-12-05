"use client";

import { useEffect } from "react";
import { enableGlobalClicks } from "@/lib/sound";

/**
 * Mounts the site-wide click sound once (from the root layout, so it covers
 * every page). Renders nothing. The listener itself lives in lib/sound.ts —
 * this component only switches it on after hydration.
 */
export default function GlobalClickSound() {
  useEffect(() => {
    enableGlobalClicks();
  }, []);
  return null;
}
