/**
 * Optional UI sound engine — the ONLY place audio logic lives.
 *
 * Sounds are synthesized live with WebAudio (a soft tick for clicks, a gentle
 * two-note chime for successful copies), so there are no audio files to
 * download and no dependencies. Sound is OFF by default; the visitor's choice
 * persists in localStorage under "wt-sound".
 *
 * Safety rules:
 * - The AudioContext is created/resumed only inside a user-gesture handler
 *   (browser autoplay policy), never on page load.
 * - Every entry point is wrapped so an audio failure can never break the UI.
 * - An 80 ms gate prevents overlapping or duplicate playback (e.g. a control
 *   that fires two handlers for one tap).
 */

const STORAGE_KEY = "wt-sound";
const GATE_MS = 80;

type Listener = (enabled: boolean) => void;

let enabledCache: boolean | null = null;
let audioCtx: AudioContext | null = null;
let lastPlayAt = 0;
const listeners = new Set<Listener>();

export function isSoundEnabled(): boolean {
  if (enabledCache !== null) return enabledCache;
  try {
    enabledCache = localStorage.getItem(STORAGE_KEY) === "on";
  } catch {
    enabledCache = false; // private mode etc. — default stays OFF
  }
  return enabledCache;
}

export function setSoundEnabled(on: boolean): void {
  enabledCache = on;
  try {
    localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
  } catch {
    /* private mode — the choice just won't persist */
  }
  listeners.forEach((l) => l(on));
}

/** Subscribe to on/off changes (used by the header toggle). Returns an unsubscribe function. */
export function subscribeSound(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function ensureContext(): AudioContext | null {
  try {
    if (!audioCtx) {
      const AC =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") void audioCtx.resume();
    return audioCtx;
  } catch {
    return null;
  }
}

function tone(freq: number, startOffset: number, duration: number, peak: number, type: OscillatorType): void {
  const ac = ensureContext();
  if (!ac) return;
  try {
    const t0 = ac.currentTime + startOffset;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(peak, t0 + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.05);
  } catch {
    /* audio unavailable — stay silent */
  }
}

function gate(): boolean {
  if (!isSoundEnabled()) return false;
  const now = performance.now();
  if (now - lastPlayAt < GATE_MS) return false;
  lastPlayAt = now;
  return true;
}

/**
 * Per-page click character: each font tool page gets its own pitch/shape, so
 * a click on the Wingdings 2 page sounds different from one on Wingdings 3,
 * Webdings or Gaster. Pages not listed use the Wingdings 1 tick.
 */
const PAGE_CLICKS: Record<string, { f: number; type: OscillatorType }> = {
  "/": { f: 620, type: "triangle" }, // Wingdings 1 (homepage)
  "/wingdings-2-translator": { f: 500, type: "triangle" },
  "/wingdings-3-translator": { f: 760, type: "triangle" },
  "/webdings-translator": { f: 430, type: "sine" },
  "/gaster-translator": { f: 300, type: "sine" },
  "/wingdings-image-translator": { f: 560, type: "triangle" },
};

/** Short, soft tick for clicks — its pitch follows the page being clicked on. */
export function playClick(): void {
  if (!gate()) return;
  let p: { f: number; type: OscillatorType } = { f: 620, type: "triangle" };
  if (typeof window !== "undefined") {
    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    p = PAGE_CLICKS[path] ?? p;
  }
  tone(p.f, 0, 0.07, 0.06, p.type);
}

/**
 * Bright, short blip for CHOOSING something — font dials, dropdowns and
 * example chips. Deliberately different from both the page click tick and
 * the two-note copy chime, and the same on every page so a selection always
 * sounds like a selection.
 */
export function playSelect(): void {
  if (!gate()) return;
  tone(880, 0, 0.055, 0.05, "sine");
}

let globalClicksWired = false;

/**
 * Wire ONE window-level click listener so that, while sound is ON, a click
 * on anything MEANINGFUL plays the soft tick — controls, content text,
 * cards and links. Clicks on empty space (bare background, padding) stay
 * silent: see isMeaningfulClick below.
 *
 * No double sounds: controls that already play a sound run their React
 * handler BEFORE this listener sees the event (React handlers fire during
 * the bubble pass at the app root; this listener sits on window, later in
 * the same pass), and the shared gate then suppresses this second sound.
 * Only primary-button clicks count; when sound is OFF, playClick stays
 * silent, so this listener changes nothing.
 */
/**
 * Decide whether a click landed on something MEANINGFUL — an interactive
 * control (link, button, input, select, label, summary…) or on actual
 * content (an element carrying visible text: headings, paragraphs, cards,
 * list items…). Clicks on empty space — bare containers, padding, the page
 * background — return false and stay silent.
 */
function isMeaningfulClick(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (
    target.closest(
      'a, button, select, input, textarea, label, summary, [role="button"], [contenteditable="true"]',
    )
  ) {
    return true;
  }
  let node: Element | null = target;
  while (node && node !== document.body) {
    for (const child of node.childNodes) {
      if (child.nodeType === 3 && child.textContent && child.textContent.trim() !== "") {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

export function enableGlobalClicks(): void {
  if (globalClicksWired || typeof window === "undefined") return;
  globalClicksWired = true;
  window.addEventListener("click", (e) => {
    if (e.button !== 0) return;
    if (!isMeaningfulClick(e.target)) return;
    playClick();
  });
}

/** Gentle two-note confirmation — successful copy actions only. */
export function playConfirm(): void {
  if (!gate()) return;
  tone(740, 0, 0.08, 0.05, "sine");
  tone(988, 0.07, 0.11, 0.045, "sine");
}
