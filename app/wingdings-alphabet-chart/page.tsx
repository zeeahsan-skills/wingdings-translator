import type { Metadata } from "next";
import Link from "next/link";
import SymbolReference from "@/components/SymbolReference";
import AnimatedTitle from "@/components/AnimatedTitle";
import PageFaq from "@/components/PageFaq";
import RelatedLinks from "@/components/RelatedLinks";
import { pageOpenGraph } from "@/lib/site";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import WebAppJsonLd from "@/components/WebAppJsonLd";

export const metadata: Metadata = {
  title: "Wingdings Chart & Character Map: Alphabet Symbols",
  description:
    "Browse every Wingdings 1, 2, 3 and Webdings symbol in one searchable chart. Click any symbol to copy it, with its keyboard key and Unicode value.",
  alternates: { canonical: "/wingdings-alphabet-chart" },
  openGraph: pageOpenGraph("/wingdings-alphabet-chart"),
};

const FAQS = [
  {
    q: "How do I find a specific Wingdings symbol?",
    a: "Use the search box above the chart — try words like “arrow”, “heart”, “check” or “star”. You can also filter by font variant (Wingdings 1, 2, 3 or Webdings) to narrow the grid, then click any card to copy the symbol.",
  },
  {
    q: "What do the key and Unicode value mean?",
    a: "The “key” is the keyboard character that produces the symbol when the Wingdings font is applied (for example, J gives ☺ in Wingdings 1). The Unicode value (like U+263A) identifies the portable character this tool outputs, so you can look it up anywhere.",
  },
  {
    q: "Why do some symbols look like emoji on my phone?",
    a: "This chart shows portable Unicode characters, not the proprietary font. Some of them have emoji presentation, so phones render them as colorful emoji while desktops show plain dingbats. The characters — and what they decode to — are identical either way.",
  },
  {
    q: "Can I use these symbols in Word or Google Docs?",
    a: "Yes — copy any symbol and paste it into your document. In Word you can also type the key character and apply the Wingdings font for the exact original glyph. Google Docs does not ship Microsoft's Wingdings font, so the Unicode symbol is the safer choice there.",
  },
  {
    q: "What is a Wingding chart?",
    a: "A wingding chart (also written Wingdings chart) is the complete map of every Wingdings symbol to the keyboard key that produces it. The chart above is a full, searchable wingding chart covering Wingdings 1, 2 and 3 plus Webdings — click any card to copy its symbol.",
  },
  {
    q: "What is the Wingdings font?",
    a: "The Wingdings font is a Microsoft symbol font from 1990 in which every keyboard key produces a small picture — hands, flags, stars and zodiac signs — instead of a letter. This page is its complete character map: every glyph with the key that types it and a copyable Unicode version, across Wingdings 1, 2, 3 and Webdings.",
  },
  {
    q: "Do I need to download the Wingdings font?",
    a: "No. The symbols on this chart are Unicode characters, so you can click to copy and paste them anywhere without installing anything. The Wingdings generator also creates Wingdings text in your browser. You only need the actual font if you want to type with it inside Word or another desktop app.",
  },
];

export default function AlphabetChartPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Home", path: "/" }, { name: "Wingdings Chart", path: "/wingdings-alphabet-chart/" }]} />
      <WebAppJsonLd name="Wingdings Chart" path="/wingdings-alphabet-chart/" description="Searchable Wingdings alphabet chart: every Wingdings 1, 2, 3 and Webdings symbol with keyboard key and Unicode value. Click to copy." />
    <div className="mx-auto max-w-5xl px-4 pb-16">
      <nav aria-label="Breadcrumb" className="pt-6 text-sm text-zinc-400">
        <Link href="/" className="hover:text-indigo-400">Wingdings Translator</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Wingdings Chart</span>
      </nav>

      <div className="py-8 text-center">
        <h1 className="font-title mx-auto max-w-3xl text-5xl font-extrabold tracking-tight sm:text-6xl" aria-label="Wingdings Chart">
          {/* stackWordsBelow: measured font-swap wrap — at ≤420px the title
              fits one line in the fallback font but wraps to two lines in
              Fraunces (48px → 96px), shifting the whole page by 48px
              (Lighthouse CLS ~0.098). Forcing "Chart" onto its own line
              makes both font states two lines, so the swap moves nothing.
              NOTE the 421 value, not 420: Tailwind v4 compiles max-[Npx]
              to "@media not all and (min-width:Npx)", i.e. the rule applies
              only BELOW N — so N must be one above the last disagreeing
              width (420 measured, 422 already agrees). Same pattern as the
              header brand fix. */}
          <AnimatedTitle text="Wingdings Chart" stackWordsBelow="max-[421px]:block" />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
          Every Wingdings 1, Wingdings 2, Wingdings 3 and Webdings symbol in one searchable
          Wingdings chart — the complete list of Wingdings symbols with the original font mapping,
          including hard-to-find checkbox &#9744; &#9745; glyphs. <strong>Click any symbol to copy
          it</strong> — no retyping from a static image.
        </p>
      </div>

      <div className="cv-section">
        <SymbolReference />
      </div>

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">How to use this chart</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Each card shows the symbol, the keyboard key that produces it in the original font, and
          its Unicode code point. Click a card to copy the symbol, then paste it into a chat, bio,
          document or design file. To convert whole sentences instead of single symbols, use the{" "}
          <Link href="/" className="font-semibold text-indigo-400 hover:underline">
            Wingdings translator
          </Link>
          . Fans decoding Undertale&apos;s hidden character may prefer the{" "}
          <Link href="/gaster-translator/" className="font-semibold text-indigo-400 hover:underline">
            Gaster translator
          </Link>
          .
        </p>
      </section>

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">What is a Wingdings character map?</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          A character map is the master list of a font: every symbol it contains, paired with
          the keyboard key that produces it. For Wingdings that list is the whole secret —
          because each key draws a picture instead of a letter, the map is both the encoder
          and the decoder. This page is that map for all four fonts in the family: Wingdings 1,
          Wingdings 2, Wingdings 3 and Webdings, searchable and click-to-copy, instead of a
          static image you have to squint at.
        </p>
      </section>

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">Decode a message with the chart</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          To read a symbol message by hand, find each symbol in the chart and note the key
          shown on its card — the letters spell the message in order. Work with the font the
          message was written in; the filter above switches the whole chart between Wingdings
          1, 2, 3 and Webdings. For long messages the{" "}
          <Link href="/" className="font-semibold text-indigo-400 hover:underline">
            translator&apos;s decode mode
          </Link>{" "}
          is faster, and for screenshots the{" "}
          <Link href="/wingdings-image-translator/" className="font-semibold text-indigo-400 hover:underline">
            image translator
          </Link>{" "}
          reads the picture directly. The chart shines for single mystery symbols and for
          learning the set.
        </p>
      </section>

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">The Wingdings alphabet, A to Z</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          The letters are the heart of every Wingdings message. In Wingdings 1, capitals and
          lowercase map to different symbol sets — hands and office icons up top, a mix of
          signs and shapes below — which is why case matters when you encode. Numbers and
          punctuation have their own glyphs too, including the famous checkbox marks. Filter
          the chart by font and scan the letter rows to see the full alphabet at a glance, or
          search a symbol by name when you know what you are looking for.
        </p>
      </section>

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">Copy any symbol with one click</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Every card on this chart copies its symbol when clicked — no selecting, no
          right-click menus, no retyping from a picture of a chart. The copied character is a
          portable Unicode symbol, so it pastes into chats, bios, documents and design tools
          without needing the Wingdings font installed. Appearance varies a little by device,
          and a few symbols render as colour emoji on phones; for pixel-exact results, the
          translator&apos;s PNG download turns your text into an image instead.
        </p>
      </section>

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">Which font&apos;s chart do you need?</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Wingdings 1 is the classic set and the default for a reason: most messages, and all
          of Gaster&apos;s lines, use it. Wingdings 2 adds stationery and circled numbers,
          Wingdings 3 is arrows and keyboard keys, and Webdings is the pictogram set of
          transport, buildings and media controls. If a symbol will not decode sensibly in one
          chart, switch the filter — the same picture means different letters in different
          fonts. The{" "}
          <Link href="/webdings-vs-wingdings/" className="font-semibold text-indigo-400 hover:underline">
            Webdings vs Wingdings guide
          </Link>{" "}
          explains the family in full.
        </p>
      </section>

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">The Wingdings font</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Wingdings is a symbol font Microsoft shipped with Windows in 1990, built from the
          Lucida Icons, Arrows and Stars sets. Instead of letters, every key on the keyboard
          produces a small picture: pointing hands, flags, stars, zodiac signs, office objects
          and decorative marks. There is no alphabet in the usual sense — the Wingdings font
          maps each character code to a glyph, so typing the letter A in Wingdings shows a
          folder icon, B shows a document, and so on through the whole keyboard. This chart is
          the complete Wingdings font character map: every glyph in the font, listed with the
          key that produces it and the Unicode symbol you can copy.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          The Wingdings font family grew over the years. The original Wingdings (sometimes
          called Wingdings 1) is the classic set on this page.{" "}
          <Link href="/wingdings-2-translator/" className="font-semibold text-indigo-400 hover:underline">
            Wingdings 2
          </Link>{" "}
          added hand gestures, stationery icons and circled numbers;{" "}
          <Link href="/wingdings-3-translator/" className="font-semibold text-indigo-400 hover:underline">
            Wingdings 3
          </Link>{" "}
          is mostly arrows and keyboard keys; and{" "}
          <Link href="/webdings-translator/" className="font-semibold text-indigo-400 hover:underline">
            Webdings
          </Link>{" "}
          is the related pictogram font of transport, buildings and media controls. Each font
          has its own mapping, so a message written in one must be read with the same font —
          the filter above switches this chart between all four.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          You do not need the Wingdings font installed to use these symbols. Every glyph on
          this chart is also a Unicode character, so clicking a symbol copies a version that
          pastes into chats, bios and documents on any device. If you want to type in the
          Wingdings font yourself — in Word, Google Docs or a chat app — the{" "}
          <Link href="/how-to-write-in-wingdings/" className="font-semibold text-indigo-400 hover:underline">
            how to write in Wingdings guide
          </Link>{" "}
          covers each app step by step, and the{" "}
          <Link href="/wingdings-generator/" className="font-semibold text-indigo-400 hover:underline">
            Wingdings generator
          </Link>{" "}
          turns typed text into Wingdings symbols instantly, no font required. For what the
          hands, flags and faces mean, see{" "}
          <Link href="/how-to-speak-wingdings/" className="font-semibold text-indigo-400 hover:underline">
            how to speak Wingdings
          </Link>
          .
        </p>
      </section>

      <div className="mt-14">
        <RelatedLinks
          links={[
            { href: "/", label: "Wingdings Translator", desc: "Convert English to Wingdings and decode symbols back to English." },
            { href: "/wingdings-2-translator/", label: "Wingdings 2 Translator", desc: "Stationery, circled numbers and the second symbol font." },
            { href: "/wingdings-3-translator/", label: "Wingdings 3 Translator", desc: "Arrows, keyboard keys and the third symbol font." },
            { href: "/webdings-translator/", label: "Webdings Translator", desc: "Transport, buildings and media-control pictograms." },
            { href: "/wingdings-image-translator/", label: "Wingdings Image Translator", desc: "Decode Wingdings from a screenshot or photo." },
            { href: "/how-to-write-in-wingdings/", label: "How to Write in Wingdings", desc: "Step-by-step guide for Word, docs and chats." },
          ]}
        />
        <PageFaq items={FAQS} />
      </div>
    </div>
    </>
  );
}
