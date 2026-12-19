import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import TranslatorSection from "@/components/TranslatorSection";
import FontCompare from "@/components/FontCompare";
import BatchConverter from "@/components/BatchConverter";
import PracticeMode from "@/components/PracticeMode";
import SymbolReference from "@/components/SymbolReference";
import CompatibilityGuide from "@/components/CompatibilityGuide";
import SymbolField from "@/components/SymbolField";
import SymbolTicker from "@/components/SymbolTicker";
import Faq from "@/components/Faq";
import WebAppJsonLd from "@/components/WebAppJsonLd";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Convert & Decode Symbols Free`,
  description: "Free Wingdings translator: convert English to Wingdings symbols and decode Wingdings back to English instantly. Wingdings 1, 2, 3 & Webdings — try it free, no sign-up.",
};

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-16">
      <WebAppJsonLd
        name="Wingdings Translator"
        path="/"
        description="Free online Wingdings translator: convert English text to Wingdings, Wingdings 2, Wingdings 3 and Webdings symbols instantly. No sign-up."
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to use the Wingdings translator",
            description: "Convert English text to Wingdings symbols, or decode Wingdings back to English, in four steps.",
            step: [
              { "@type": "HowToStep", name: "Type your text", text: "Type or paste your text into the Wingdings translator's input box at the top of this page." },
              { "@type": "HowToStep", name: "Pick a font", text: "Choose Wingdings 1, Wingdings 2, Wingdings 3 or Webdings. Use the Swap button if you want to decode symbols back to English instead." },
              { "@type": "HowToStep", name: "Watch it convert", text: "Symbols appear live as you type — every character is converted instantly." },
              { "@type": "HowToStep", name: "Copy and paste", text: "Hit Copy result and paste your symbols anywhere — chats, bios, documents or posts." },
            ],
          }),
        }}
      />
      {/* Hero — a living cipher universe */}
      <div className="relative overflow-hidden py-14 text-center sm:py-20">
        <SymbolField />
        <div className="bg-blueprint pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="animate-orb pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-indigo-600/25" aria-hidden="true" />
        <div className="animate-orb pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-fuchsia-600/20" style={{ animationDelay: "-5s" }} aria-hidden="true" />

        <div className="relative">
          <p className="badge-shimmer hero-badge mx-auto inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold tracking-wide">
            <span className="live-dot relative inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            FREE FOREVER · NO SIGN-UP · INSTANT
          </p>
          <h1
            className="font-title mx-auto mt-5 text-balance text-[clamp(1.8rem,3.4vw,2.35rem)] font-extrabold leading-tight tracking-tight lg:whitespace-nowrap"
            aria-label="Wingdings Translator — Convert and Decode Symbols"
          >
            {"Wingdings Translator — Convert & Decode Symbols".split(" ").map((word, wi, words) => {
              const startIdx = words.slice(0, wi).join(" ").length + (wi > 0 ? 1 : 0);
              return (
              <Fragment key={wi}>
                <span className="inline-block whitespace-nowrap">
                  {word.split("").map((ch, i) => {
                  const idx = startIdx + i;
                  return (
                    <span
                      key={i}
                      aria-hidden="true"
                      className="animate-letter-jerk text-gradient-flow-letter"
                      style={
                        {
                          animationDelay: `${0.15 + idx * 0.05}s`,
                          "--i": idx,
                        } as React.CSSProperties
                      }
                    >
                      {ch}
                    </span>
                  );
                  })}
                </span>
                {wi < words.length - 1 ? " " : null}
              </Fragment>
              );
            })}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400">
            This free online Wingdings translator and generator converts English into Wingdings
            symbols live as you type — get an instant Wingdings translation across{" "}
            <strong className="text-zinc-200">Wingdings 1, Wingdings 2, Wingdings 3 and Webdings</strong>.
            One Wingdings translator for writing symbols, reading them back, and copying them anywhere.
          </p>
        </div>
      </div>

      <div className="relative -mx-4 mb-4">
        <SymbolTicker />
      </div>

      <div className="space-y-16">
        <TranslatorSection />
        {/* Below-fold blocks are render-contained (.cv-section): their HTML is
            still fully server-rendered, but off-screen layout/paint is
            deferred until the user scrolls near them (mobile main-thread). */}
        <div className="cv-section">
          <FontCompare />
        </div>
        <div className="cv-section">
          <BatchConverter />
        </div>
        <div className="cv-section">
          <PracticeMode />
        </div>

        <section aria-label="What is a Wingdings translator" className="bento-card rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-sm backdrop-blur sm:p-8">
          <h2 className="font-display text-xl font-bold text-zinc-100">What is a Wingdings translator?</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            A Wingdings translator converts ordinary English text into Wingdings symbols — and helps you read symbol text back into English. Wingdings itself is not a language with grammar or vocabulary; it is a font in which every keyboard key draws a picture instead of a letter. A Wingdings translator applies that key-to-symbol mapping for you, character by character, so a word like &ldquo;Hello&rdquo; becomes ☟♏●●□ in Wingdings 1.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            People reach for a Wingdings translator to make puzzles and classroom worksheets, write game messages — W. D. Gaster speaks in Wingdings in Undertale — and send secret notes that only friends with the chart can read. This Wingdings translator covers all four Microsoft symbol fonts (Wingdings 1, 2, 3 and Webdings), runs entirely in your browser with nothing uploaded, and works alongside the alphabet chart when you need to decode a message symbol by symbol.
          </p>
        </section>

        <section aria-label="How to use the Wingdings translator" className="bento-card rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-sm backdrop-blur sm:p-8">
          <h2 className="font-display text-xl font-bold text-zinc-100">How to use the Wingdings translator</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Using the Wingdings translator takes seconds — there is nothing to install and no account to create:
          </p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-400">
            <li>Type or paste your text into the Wingdings translator&apos;s input box at the top of this page.</li>
            <li>Pick a font — the Wingdings translator converts into Wingdings 1, Wingdings 2, Wingdings 3 or Webdings.</li>
            <li>Watch the symbols appear live: the Wingdings translator converts every character as you type.</li>
            <li>Hit &ldquo;Copy result&rdquo; and paste your symbols anywhere — chats, bios, documents, posts.</li>
          </ol>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            That is all a Wingdings translator needs: text in, symbols out.
          </p>
        </section>

        <section aria-label="English to Wingdings and back" className="bento-card rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-sm backdrop-blur sm:p-8">
          <h2 className="font-display text-xl font-bold text-zinc-100">English to Wingdings — and back to English</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Most people arrive at a Wingdings translator to turn plain English into symbols. The Wingdings translator above does that letter by letter, matching every character to its symbol in the Wingdings font map — full sentences and whole paragraphs included, not just single words.
          </p>
          <img
            src="/images/wingdings-translator-example.svg"
            alt="Wingdings translator example: the English word Hello converted into Wingdings 1 symbols"
            width={1200}
            height={630}
            loading="lazy"
            className="mt-4 w-full rounded-2xl border border-zinc-800"
          />
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Reading is the other half of the job. When a friend sends you a row of symbols, this Wingdings translator&apos;s alphabet chart works as the decoder: find each symbol, read off the key that produced it, and the message spells itself out. Fans use exactly this Wingdings translator workflow to read W. D. Gaster&apos;s lines in Undertale. Encode with the Wingdings translator, decode with its chart — the pair covers both directions.
          </p>
        </section>

        <section aria-label="Wingdings to English decoder" className="bento-card rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-sm backdrop-blur sm:p-8">
          <h2 className="font-display text-xl font-bold text-zinc-100">Wingdings to English — decode any symbol message</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Got a message written in symbols and want to read it? This Wingdings translator works in reverse too. Press the Swap button above the tool, paste the Wingdings symbols in, and the English text appears as you type — the same letter-by-letter mapping, run backwards. It is the fastest way to read a secret note, a puzzle answer, or a line of W. D. Gaster dialogue from Undertale.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Two honest limits are worth knowing. First, a few symbols can come from more than one key, so the decoder flags ambiguous characters instead of guessing silently. Second, if your symbols are trapped in a screenshot or photo rather than selectable text, use the <Link href="/wingdings-image-translator/" className="font-semibold text-indigo-400 hover:underline">Wingdings image translator</Link> — it reads the picture and hands you editable English. For Gaster&apos;s lines specifically, the <Link href="/gaster-translator/" className="font-semibold text-indigo-400 hover:underline">Gaster translator</Link> is tuned for exactly that job.
          </p>
        </section>

        <section aria-label="Which Wingdings font to use" className="bento-card rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-sm backdrop-blur sm:p-8">
          <h2 className="font-display text-xl font-bold text-zinc-100">Which font should the Wingdings translator use?</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            The four fonts are separate alphabets, not versions of one another, and the Wingdings translator handles each one natively. Wingdings 1 is the classic 1990 set — hands, faces, zodiac and office icons — and the one most people picture when they search for a Wingdings translator. Wingdings 2 adds stationery and circled numbers, Wingdings 3 is almost all arrows and keyboard keys, and Webdings is the web-era pictogram font. Not sure which font produced a message you received? Compare mode runs the same text through all four in this Wingdings translator at once.
          </p>
        </section>

        <section aria-label="Wingdings 1 vs 2 vs 3" className="bento-card rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-sm backdrop-blur sm:p-8">
          <h2 className="font-display text-xl font-bold text-zinc-100">Wingdings 1 vs Wingdings 2 vs Wingdings 3 — what is the difference?</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Despite the numbering, the three Wingdings fonts are not upgrades of each other — each is a separate symbol set with its own key map, which is why this Wingdings translator treats them as four independent converters (Webdings included):
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-400">
            <li><strong className="text-zinc-200">Wingdings 1</strong> (1990) — the famous one: hands, faces, zodiac signs, office and religious symbols. If a message looks like classic Wingdings, it is almost certainly this set.</li>
            <li><strong className="text-zinc-200">Wingdings 2</strong> — stationery and ornaments: envelopes, pencils, circled numbers and ballot-box marks. Popular for checklists and documents.</li>
            <li><strong className="text-zinc-200">Wingdings 3</strong> — nearly all arrows, triangles and keyboard-key symbols, made for diagrams and directions.</li>
            <li><strong className="text-zinc-200">Webdings</strong> — a later Microsoft pictogram font (transport, buildings, media controls) often grouped with Wingdings but a different map entirely.</li>
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Because the maps differ, decoding with the wrong font produces nonsense. If a pasted message will not read cleanly, try the same symbols in each variant above — the right one reveals readable English immediately.
          </p>
        </section>

        <section aria-label="Wingdings vs emoji" className="bento-card rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-sm backdrop-blur sm:p-8">
          <h2 className="font-display text-xl font-bold text-zinc-100">Wingdings vs emoji — what is the difference?</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            They look like cousins, but they work very differently. Emoji are standardised Unicode characters: a 😀 is the same character on every phone and computer, usually shown in colour, and it survives copy-paste anywhere. Wingdings symbols are pictures drawn by a font — underneath, the character is still an ordinary letter key, so the symbol only appears where the Wingdings font (or a matching symbol set) is available. Paste Wingdings into an app without the font and your message can turn back into plain letters or empty boxes.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            That quirk is also the fun of it: Wingdings works like a code. Anyone can read an emoji, but a Wingdings message needs the chart — or this Wingdings translator — to decode. For decoration that must display everywhere, emoji win; for puzzles, secret notes and retro style, Wingdings still has no rival.
          </p>
        </section>

        <section aria-label="History of Wingdings" className="bento-card rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-sm backdrop-blur sm:p-8">
          <h2 className="font-display text-xl font-bold text-zinc-100">A short history of Wingdings</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Wingdings began life in 1990 as three typefaces drawn by type designers Charles Bigelow and Kris Holmes — <em>Lucida Icons</em>, <em>Lucida Arrows</em> and <em>Lucida Stars</em>. Microsoft licensed the designs and shipped the combined font as Wingdings with Windows 3.1 in 1992, so almost every Windows PC since has carried the symbols. Because each keyboard key maps to a picture, people started using it for puzzles, hidden messages and decoration — some even search for it as a &ldquo;wingding translator&rdquo; or &ldquo;wing ding translator&rdquo;, nicknames that stuck even though the font&rsquo;s official name ends with an S. A famous 1990s urban legend claimed certain letter combinations spelled hidden messages; it was a coincidence of the symbol set, but it made Wingdings notorious and kept it famous long after most fonts are forgotten. That everyday job — turning symbols back into readable text, and plain text into symbols — is exactly what a Wingdings translator is for.
          </p>
        </section>

        <section aria-label="About this tool" className="bento-card rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-sm backdrop-blur sm:p-8">
          <h2 className="font-display text-xl font-bold text-zinc-100">Why this Wingdings translator is different</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-400">
            <li><strong className="text-zinc-200">Four real converters, not one.</strong> Most Wingdings translator tools only do Wingdings 1 — this Wingdings translator gives Wingdings 1, 2, 3 and Webdings each a full converter with per-variant results.</li>
            <li><strong className="text-zinc-200">Click-to-copy symbol reference.</strong> Every symbol card copies on click — no static charts you have to retype from.</li>
            <li><strong className="text-zinc-200">Honest conversion.</strong> Unsupported characters are named, not silently swallowed.</li>
            <li><strong className="text-zinc-200">Doubles as a Wingdings decoder.</strong> Need to read symbols instead of writing them? The alphabet chart works as a decoder — look up any symbol to find its letter.</li>
            <li><strong className="text-zinc-200">Private by design.</strong> All conversion runs locally in your browser. Nothing is uploaded, stored or tracked.</li>
          </ul>
        </section>

        <div className="cv-section">
          <CompatibilityGuide />
        </div>
        <div className="cv-section">
          <Faq />
        </div>
        <div className="cv-section">
          <SymbolReference />
        </div>

        <nav aria-label="More translators" className="bento-card rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-sm backdrop-blur sm:p-8">
          <h2 className="font-display text-xl font-bold text-zinc-100">More Wingdings tools</h2>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            <li><Link href="/english-to-wingdings/" className="font-semibold text-indigo-400 hover:underline">English to Wingdings translator</Link><span className="text-zinc-400"> — convert text into symbols</span></li>
            <li><Link href="/wingdings-to-english/" className="font-semibold text-indigo-400 hover:underline">Wingdings to English translator</Link><span className="text-zinc-400"> — decode symbols back to text</span></li>
            <li><Link href="/tools/" className="font-semibold text-indigo-400 hover:underline">All Wingdings tools</Link><span className="text-zinc-400"> — every converter and chart in one place</span></li>
            <li><Link href="/blog/what-is-wingdings/" className="font-semibold text-indigo-400 hover:underline">What is Wingdings?</Link><span className="text-zinc-400"> — the symbol font explained</span></li>
            <li><Link href="/wingdings-image-translator/" className="font-semibold text-indigo-400 hover:underline">Wingdings image translator</Link><span className="text-zinc-400"> — decode symbols from a screenshot or photo</span></li>
            <li><Link href="/gaster-translator/" className="font-semibold text-indigo-400 hover:underline">Gaster translator</Link><span className="text-zinc-400"> — decode W. D. Gaster&apos;s Undertale messages</span></li>
            <li><Link href="/wingdings-alphabet-chart/" className="font-semibold text-indigo-400 hover:underline">Wingdings alphabet chart</Link><span className="text-zinc-400"> — searchable symbols, click to copy</span></li>
            <li><Link href="/wingdings-2-translator/" className="font-semibold text-indigo-400 hover:underline">Wingdings 2 translator</Link><span className="text-zinc-400"> — stationery &amp; ornament symbols</span></li>
            <li><Link href="/wingdings-3-translator/" className="font-semibold text-indigo-400 hover:underline">Wingdings 3 translator</Link><span className="text-zinc-400"> — arrows &amp; directional symbols</span></li>
            <li><Link href="/webdings-translator/" className="font-semibold text-indigo-400 hover:underline">Webdings translator</Link><span className="text-zinc-400"> — web-style icon font</span></li>
            <li><Link href="/how-to-write-in-wingdings/" className="font-semibold text-indigo-400 hover:underline">How to write in Wingdings</Link><span className="text-zinc-400"> — Word, Google Docs &amp; mobile guide</span></li>
            <li><Link href="/how-to-speak-wingdings/" className="font-semibold text-indigo-400 hover:underline">How to speak Wingdings</Link><span className="text-zinc-400"> — is it a language? Reading it aloud</span></li>
            <li><Link href="/webdings-vs-wingdings/" className="font-semibold text-indigo-400 hover:underline">Webdings vs Wingdings</Link><span className="text-zinc-400"> — the real difference, side by side</span></li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
