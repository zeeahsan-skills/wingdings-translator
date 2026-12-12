import type { Metadata } from "next";
import Link from "next/link";
import VariantTool from "@/components/VariantTool";
import AnimatedTitle from "@/components/AnimatedTitle";
import SymbolReference from "@/components/SymbolReference";
import PageFaq from "@/components/PageFaq";
import RelatedLinks from "@/components/RelatedLinks";
import { pageOpenGraph } from "@/lib/site";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import WebAppJsonLd from "@/components/WebAppJsonLd";

export const metadata: Metadata = {
  title: "Wingdings Generator — Create Wingdings Text Free",
  description:
    "Free Wingdings generator: type any text and instantly generate Wingdings symbols to copy and paste. Wingdings 1, 2, 3 and Webdings, no sign-up, works in your browser.",
  alternates: { canonical: "/wingdings-generator" },
  openGraph: pageOpenGraph("/wingdings-generator"),
};

const FAQS = [
  {
    q: "What is a Wingdings generator?",
    a: "A Wingdings generator turns normal typed text into Wingdings symbols. You type a word or sentence, the generator swaps every letter for its matching Wingdings glyph — hands, flags, stars, zodiac signs and more — and you copy the result to paste into chats, bios, documents or puzzles. This generator works live as you type and covers Wingdings 1, Wingdings 2, Wingdings 3 and Webdings.",
  },
  {
    q: "How do I generate Wingdings text?",
    a: "Type or paste your text into the box above and the Wingdings version appears instantly. Pick the font you want (Wingdings 1 is the classic set), then press the copy button and paste the symbols wherever you need them. Nothing is uploaded — generation happens entirely in your browser.",
  },
  {
    q: "Can I copy and paste the generated Wingdings?",
    a: "Yes. The generated symbols are Unicode characters, so they paste into Discord, WhatsApp, Instagram bios, Word documents and most other apps. How they render depends on the fonts on the receiving device; on systems without a matching symbol set a few glyphs may show as boxes. If you need the symbols to look identical everywhere, generate them and download a PNG image of the result instead.",
  },
  {
    q: "What is the difference between a Wingdings generator and a Wingdings translator?",
    a: "They are two sides of the same tool. A generator creates Wingdings from English; a translator also decodes Wingdings back into English. The tool on this page does both — use the direction toggle to switch between generating symbols and decoding them.",
  },
  {
    q: "Which Wingdings font should I generate with?",
    a: "Wingdings 1 is the original and most recognised set — the one with the pointing hands and flags, and the font behind Gaster's lines in Undertale. Wingdings 2 adds stationery and circled numbers, Wingdings 3 is mostly arrows and keyboard keys, and Webdings is the pictogram set of transport, buildings and media controls. If you are writing a secret message for someone to decode, tell them which font you used, because the same key means a different symbol in each font.",
  },
  {
    q: "Is this Wingdings generator free?",
    a: "Yes — completely free, with no sign-up and no limits. Generate as much Wingdings text as you like; everything runs locally in your browser, so your text is never sent anywhere.",
  },
];

export default function WingdingsGeneratorPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Home", path: "/" }, { name: "Wingdings Generator", path: "/wingdings-generator/" }]} />
      <WebAppJsonLd name="Wingdings Generator" path="/wingdings-generator/" description="Free Wingdings generator: type text and instantly generate Wingdings symbols to copy and paste, in Wingdings 1, 2, 3 and Webdings." />
    <div className="mx-auto max-w-5xl px-4 pb-16">
      <nav aria-label="Breadcrumb" className="pt-6 text-sm text-zinc-400">
        <Link href="/" className="hover:text-indigo-400">Wingdings Translator</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Wingdings Generator</span>
      </nav>

      <div className="py-8 text-center">
        <h1 className="font-title mx-auto max-w-3xl text-5xl font-extrabold tracking-tight sm:text-6xl" aria-label="Wingdings Generator">
          <AnimatedTitle text="Wingdings Generator" />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
          Type any text and generate Wingdings symbols instantly — copy and paste them into
          chats, bios and secret messages. Free, no sign-up, runs entirely in your browser.
        </p>
      </div>

      <VariantTool defaultVariant="wingdings1" />

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">Generate Wingdings text online</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          This free Wingdings generator converts English text into Wingdings symbols as you type.
          Every letter, number and punctuation mark is swapped for its glyph in the font you pick —
          the classic Wingdings 1 set of pointing hands, flags, stars and zodiac signs, or the
          Wingdings 2, Wingdings 3 and Webdings sets. When the symbols look right, copy them with
          one click and paste them anywhere Unicode text is accepted: Discord and WhatsApp
          messages, Instagram and TikTok bios, usernames, documents, worksheets and puzzle hunts.
          There is nothing to install and no account to create, and because generation happens in
          your browser, the text you type never leaves your device.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          People use a Wingdings generator for secret messages friends have to decode, for
          Undertale-style Gaster text, for coded classroom puzzles, and for decorative symbol
          strings in profiles and posts. If someone sends you Wingdings back, switch the tool above
          to decode mode, or use the{" "}
          <Link href="/" className="font-semibold text-indigo-400 hover:underline">
            Wingdings translator
          </Link>{" "}
          to turn symbols back into English. Received a screenshot instead of text? The{" "}
          <Link href="/wingdings-image-translator/" className="font-semibold text-indigo-400 hover:underline">
            Wingdings image translator
          </Link>{" "}
          decodes symbols straight from a picture.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">How to use the Wingdings generator</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-6 text-sm leading-relaxed text-zinc-400">
          <li>Type or paste your text into the generator box — symbols appear live as you type.</li>
          <li>Choose a font: Wingdings 1 for the classic symbols, or Wingdings 2, Wingdings 3 and Webdings for their extra sets.</li>
          <li>Check each symbol in the inspector if you want to see exactly which glyph every character became.</li>
          <li>Press copy and paste the generated Wingdings wherever you need them — or download a PNG so the symbols look the same on every device.</li>
        </ol>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400">
          Generating a long message? The batch converter on the{" "}
          <Link href="/" className="font-semibold text-indigo-400 hover:underline">
            homepage translator
          </Link>{" "}
          handles whole paragraphs line by line. And if you want to write Wingdings by hand or in
          Word, the{" "}
          <Link href="/how-to-write-in-wingdings/" className="font-semibold text-indigo-400 hover:underline">
            how to write in Wingdings guide
          </Link>{" "}
          walks through the fonts step by step.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">Wingdings generator vs translator — which do you need?</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          A generator and a translator do opposite jobs. Generate when you are creating Wingdings:
          writing a coded note, a Gaster-style message, a puzzle clue or a decorative bio. Translate
          (decode) when Wingdings arrives and you need the English back. The tool on this page does
          both, with the same exact character tables, so text you generate here decodes cleanly here
          too. For the full alphabet in one place, the{" "}
          <Link href="/wingdings-alphabet-chart/" className="font-semibold text-indigo-400 hover:underline">
            Wingdings alphabet chart
          </Link>{" "}
          lists every symbol with click-to-copy, and the{" "}
          <Link href="/how-to-speak-wingdings/" className="font-semibold text-indigo-400 hover:underline">
            how to speak Wingdings guide
          </Link>{" "}
          explains what the hands, flags and faces actually mean.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">Generate in Wingdings 2, 3 and Webdings too</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Most generators only cover the original font. This one generates all four Microsoft
          symbol fonts from the same box:{" "}
          <Link href="/wingdings-2-translator/" className="font-semibold text-indigo-400 hover:underline">
            Wingdings 2
          </Link>{" "}
          for stationery icons and circled numbers,{" "}
          <Link href="/wingdings-3-translator/" className="font-semibold text-indigo-400 hover:underline">
            Wingdings 3
          </Link>{" "}
          for arrows and keyboard keys, and{" "}
          <Link href="/webdings-translator/" className="font-semibold text-indigo-400 hover:underline">
            Webdings
          </Link>{" "}
          for planes, trains, buildings and media controls. Not sure which set a symbol belongs to?
          The{" "}
          <Link href="/webdings-vs-wingdings/" className="font-semibold text-indigo-400 hover:underline">
            Webdings vs Wingdings guide
          </Link>{" "}
          compares the families side by side, and the{" "}
          <Link href="/gaster-translator/" className="font-semibold text-indigo-400 hover:underline">
            Gaster translator
          </Link>{" "}
          is tuned for Undertale fans writing in Gaster&apos;s font.
        </p>
      </section>

      <SymbolReference defaultFilter="wingdings1" />

      <RelatedLinks
        links={[
          { href: "/", label: "Wingdings Translator", desc: "Convert and decode Wingdings 1 instantly." },
          { href: "/gaster-translator/", label: "Gaster Translator", desc: "Write and decode Gaster's Wingdings lines." },
          { href: "/wingdings-alphabet-chart/", label: "Wingdings Alphabet Chart", desc: "Every symbol A-Z with click-to-copy." },
          { href: "/wingdings-image-translator/", label: "Wingdings Image Translator", desc: "Decode Wingdings from a screenshot or photo." },
        ]}
      />

      <div className="mt-14">
        <PageFaq items={FAQS} />
      </div>
    </div>
    </>
  );
}
