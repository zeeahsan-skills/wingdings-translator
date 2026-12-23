"use client";

import { useMemo, useRef, useState } from "react";
import { ALL_TAGGED, VARIANTS, type VariantId } from "@/lib/wingdings-maps";
import { copyText } from "@/lib/clipboard";
import { playConfirm, playSelect } from "@/lib/sound";
import { trackEvent } from "@/lib/analytics";

type Filter = VariantId | "all";

export default function SymbolReference({ defaultFilter = "all" }: { defaultFilter?: Filter }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>(defaultFilter);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = JSON.parse(localStorage.getItem("wt-favorite-symbols") ?? "[]");
      return Array.isArray(saved) ? saved.filter((x) => typeof x === "string") : [];
    } catch { return []; }
  });
  const [showFavorites, setShowFavorites] = useState(false);
  const [randomKey, setRandomKey] = useState<string | null>(null);
  const searchTracked = useRef(false);

  function toggleFavorite(key: string, name: string) {
    setFavorites((prev) => {
      const next = prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key];
      try { localStorage.setItem("wt-favorite-symbols", JSON.stringify(next)); } catch { /* storage unavailable */ }
      trackEvent("symbol_favorite", { symbol_name: name, state: prev.includes(key) ? "removed" : "added" });
      return next;
    });
  }

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    // Common words users type that differ from the canonical symbol names.
    const aliases: Record<string, string[]> = {
      checkbox: ["ballot box", "check mark"],
      tick: ["check mark"],
      cross: ["ballot x", "latin cross", "maltese cross"],
      star: ["star"],
      arrow: ["arrow"],
      heart: ["heart"],
      phone: ["telephone"],
      mail: ["envelope", "mailbox"],
      smiley: ["smiling face", "grin"],
    };
    const aliasHits = Object.entries(aliases)
      .filter(([key]) => q.includes(key))
      .flatMap(([, names]) => names);
    return ALL_TAGGED.filter((e) => {
      if (showFavorites && !favorites.includes(`${e.variantId}:${e.char}`)) return false;
      if (filter !== "all" && e.variantId !== filter) return false;
      if (!q) return true;
      if (aliasHits.some((name) => e.name.includes(name))) return true;
      return (
        e.name.includes(q) ||
        e.char.toLowerCase() === q ||
        e.codepoint.toLowerCase() === q.replace(/^u\+?/, "u+")
      );
    }).slice(0, 400);
  }, [query, filter, showFavorites, favorites]);

  function pickRandom() {
    const pool = results.length > 0 ? results : ALL_TAGGED;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const key = `${pick.variantId}:${pick.char}`;
    setRandomKey(key);
    trackEvent("random_symbol", { symbol_name: pick.name, variant: pick.variantId });
    handleCopy(key, pick.symbol);
  }

  async function handleCopy(key: string, symbol: string) {
    const ok = await copyText(symbol);
    if (ok) {
      playConfirm();
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1300);
    }
  }

  return (
    <section id="symbols" aria-label="Searchable symbol reference" className="scroll-mt-24">
      <h2 className="text-2xl font-bold tracking-tight text-zinc-100">Wingdings translator symbol reference</h2>
      <p className="mt-2 max-w-2xl text-zinc-400">
        Search every mapped symbol in the Wingdings translator by name — try “arrow”, “heart”, “check”, “star” — or filter
        by font. <strong>Click any card to copy that symbol instantly.</strong> It is the same chart the Wingdings translator itself converts with.
      </p>

      <div className="mt-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-4 shadow-sm sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor="symbol-search" className="sr-only">Search symbols by name</label>
          <input
            id="symbol-search"
            type="search"
            value={query}
            onChange={(e) => {
              if (!searchTracked.current && e.target.value.trim()) {
                searchTracked.current = true;
                trackEvent("symbol_search", { tool: "symbol_reference" });
              }
              setQuery(e.target.value);
            }}
            placeholder="Search: arrow, check, star, heart…"
            className="w-full rounded-xl border border-zinc-700 px-4 py-2.5 text-base text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-800"
          />
          <label htmlFor="symbol-filter" className="sr-only">Filter by font variant</label>
          <select
            id="symbol-filter"
            value={filter}
            onChange={(e) => { playSelect(); setFilter(e.target.value as Filter); }}
            className="rounded-xl border border-zinc-700 px-3 py-2.5 text-sm text-zinc-100 focus:border-indigo-600 focus:outline-none"
          >
            <option value="all">All fonts</option>
            {VARIANTS.map((v) => (
              <option key={v.id} value={v.id}>{v.label}</option>
            ))}
          </select>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Filter symbols">
          {(["all", ...VARIANTS.map((v) => v.id)] as Filter[]).map((id) => (
            <button key={id} type="button" aria-pressed={filter === id && !showFavorites}
              onClick={() => { playSelect(); setFilter(id); setShowFavorites(false); }}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${filter === id && !showFavorites ? "border-indigo-400 bg-indigo-500/20 text-indigo-200" : "border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200"}`}>
              {id === "all" ? "All fonts" : VARIANTS.find((v) => v.id === id)?.label}
            </button>
          ))}
          <button type="button" aria-pressed={showFavorites}
            onClick={() => { playSelect(); setShowFavorites((s) => !s); }}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${showFavorites ? "border-amber-400 bg-amber-500/20 text-amber-200" : "border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200"}`}>
            ★ Favorites ({favorites.length})
          </button>
          <button type="button" onClick={pickRandom}
            className="rounded-full border border-violet-500/40 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-300 transition hover:border-violet-400/70 hover:bg-violet-500/20">
            🎲 Random symbol
          </button>
        </div>
        <p className="mt-2 text-xs text-zinc-400" aria-live="polite">
          {results.length} symbol{results.length === 1 ? "" : "s"} shown — click a card to copy it.
        </p>

        {results.length === 0 ? (
          <p className="mt-4 rounded-xl bg-zinc-900 p-4 text-sm text-zinc-400">
            {showFavorites && favorites.length === 0
              ? "No favorites yet — tap the ☆ star on any symbol card to save it here."
              : <>No symbols match “{query}”. Try a simpler word like “arrow” or “check”.</>}
          </p>
        ) : (
          <>
          {/* Keyboard users can jump past the whole grid instead of tabbing
              through every card (WCAG 2.4.1-friendly bypass). */}
          <a href="#symbol-grid-end" className="skip-link">
            Skip symbol grid
          </a>
          <ul className="symbol-grid mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
            {results.map((e) => {
              const key = `${e.variantId}:${e.char}`;
              const copied = copiedKey === key;
              return (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => { trackEvent("symbol_click", { symbol_name: e.name, variant: e.variantId, key: e.char }); handleCopy(key, e.symbol); }}
                    className={`flex h-full w-full flex-col items-center gap-1 rounded-xl border p-3 text-center transition ${
                      copied
                        ? "border-emerald-700 bg-emerald-950"
                        : "border-zinc-800 bg-zinc-900 hover:border-indigo-400 hover:bg-indigo-950"
                    }`}
                  >
                    <span className="flex w-full items-start justify-between">
                      <span aria-hidden="true" className="w-5" />
                      <span aria-hidden="true" className="text-3xl leading-none">{e.symbol}</span>
                      <span
                        role="button" tabIndex={0}
                        aria-label={favorites.includes(key) ? `Remove ${e.name} from favorites` : `Save ${e.name} to favorites`}
                        aria-pressed={favorites.includes(key)}
                        title="Save to favorites"
                        onClick={(ev) => { ev.stopPropagation(); toggleFavorite(key, e.name); }}
                        onKeyDown={(ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); ev.stopPropagation(); toggleFavorite(key, e.name); } }}
                        className={`w-5 text-base leading-none transition ${favorites.includes(key) ? "text-amber-400" : "text-zinc-600 hover:text-amber-300"}`}
                      >
                        {favorites.includes(key) ? "★" : "☆"}
                      </span>
                    </span>
                    {randomKey === key && <span className="text-[11px] font-bold text-violet-300">🎲 Random pick — copied!</span>}
                    <span className="font-mono text-xs font-bold text-zinc-300">
                      key: <kbd className="rounded bg-zinc-800 px-1">{e.char}</kbd>
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400">{e.codepoint}</span>
                    <span className="text-[11px] capitalize leading-tight text-zinc-400">{e.name}</span>
                    <span className="text-[11px] font-semibold text-indigo-400">{e.variantLabel}</span>
                    <span className={`text-[11px] font-bold ${copied ? "text-emerald-400" : "text-zinc-400"}`}>
                      {copied ? "✓ Copied!" : "Click to copy"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          </>
        )}
      </div>
      {/* Skip-link landing spot: focus moves here, past the grid. */}
      <div id="symbol-grid-end" tabIndex={-1} className="scroll-mt-24 outline-none" />
    </section>
  );
}
