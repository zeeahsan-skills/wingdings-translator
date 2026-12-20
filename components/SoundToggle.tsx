"use client";

import { useSyncExternalStore } from "react";
import { isSoundEnabled, playClick, setSoundEnabled, subscribeSound } from "@/lib/sound";
import { trackEvent } from "@/lib/analytics";

/**
 * Speaker switch for the optional UI sounds. The sound module is an external
 * store, so useSyncExternalStore is the right bridge: the server snapshot is
 * the default (OFF), which is also what the server renders — no hydration
 * mismatch — and the saved preference applies immediately after hydration.
 */
export default function SoundToggle() {
  const on = useSyncExternalStore(subscribeSound, isSoundEnabled, () => false);

  function toggle() {
    const next = !on;
    trackEvent("sound_toggle", { state: next ? "on" : "off" });
    setSoundEnabled(next);
    if (next) playClick(); // let the visitor hear what they just turned on
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={on ? "Turn sound off" : "Turn sound on"}
      aria-pressed={on}
      title={on ? "Sound on" : "Sound off"}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:border-indigo-700 hover:text-indigo-400"
    >
      {on ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5 6 9H2v6h4l5 4V5Z" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5 6 9H2v6h4l5 4V5Z" />
          <line x1="22" x2="16" y1="9" y2="15" />
          <line x1="16" x2="22" y1="9" y2="15" />
        </svg>
      )}
    </button>
  );
}
