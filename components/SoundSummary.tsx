"use client";

import type { ReactNode } from "react";
import { playClick } from "@/lib/sound";

/**
 * A <summary> that plays the UI click sound. Exists so the server-rendered
 * FAQ components (Faq, PageFaq) can wire the accordion toggle without
 * becoming client components themselves. Renders a plain <summary> element —
 * markup and native details behaviour are unchanged.
 */
export default function SoundSummary({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <summary onClick={() => playClick()} className={className}>
      {children}
    </summary>
  );
}
