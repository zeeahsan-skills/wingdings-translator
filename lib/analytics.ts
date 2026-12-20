/**
 * GA4 event tracking helper.
 *
 * The gtag script itself is loaded in app/layout.tsx; this only forwards
 * named events to it. Privacy rule: callers must pass ONLY non-content
 * params (tool name, direction, state, success) — never user-typed text,
 * decoded text, or file names.
 */

type EventParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      params?: EventParams,
    ) => void;
  }
}

/** Send a GA4 event if gtag is present. Never throws. */
export function trackEvent(name: string, params?: EventParams): void {
  try {
    if (typeof window === "undefined") return;
    if (typeof window.gtag !== "function") return;
    window.gtag("event", name, params);
  } catch {
    // Analytics must never break the tool.
  }
}
