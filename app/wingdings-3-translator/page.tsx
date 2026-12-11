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
  title: "Wingdings 3 Translator — Arrows",
  description:
    "Free Wingdings 3 translator: convert English to Wingdings 3 arrow symbols and decode them back to English. Live conversion, click-to-copy chart, no sign-up.",
  alternates: { canonical: "/wingdings-3-translator" },
  openGraph: pageOpenGraph("/wingdings-3-translator"),
};

const FAQS = [
  {
    q: "What is Wingdings 3 used for?",
    a: "Wingdings 3 is the arrow-and-shapes member of the family: triangles, circles, squares and directional arrows pointing every way, plus keyboard-key symbols. Designers use it for diagrams, navigation icons and decorative bullets.",
  },
  {
    q: "Is Wingdings 3 the same as Wingdings 1?",
    a: "No. Wingdings 3 is a separate font with its own mapping — the same key produces a different symbol than in Wingdings 1 or 2. Decoding requires the Wingdings 3 table, which is what this page uses.",
  },
  {
    q: "Can I copy Wingdings 3 arrows into my document?",
    a: "Yes — type or paste your text, then hit “Copy result” and paste the symbols anywhere. They are portable Unicode characters, so they work in chats, docs and design tools without the original font installed.",
  },
  {
    q: "Does Wingdings 3 work on phones and in chat apps?",
    a: "Copied Wingdings 3 symbols are Unicode characters and paste into most apps, but arrow glyphs are exactly the ones that can render differently — or as boxes — on devices without a matching font. If the arrow must look right everywhere, download your result as a PNG from the main translator.",
  },
  {
    q: "Is this Wingdings 3 translator free?",
    a: "Yes — completely free, with no sign-up and no limits. Conversion runs in your browser, so your text is never uploaded anywhere.",
  },
];

export default function Wingdings3Page() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Home", path: "/" }, { name: "Wingdings 3 Translator", path: "/wingdings-3-translator/" }]} />
      <WebAppJsonLd name="Wingdings 3 Translator" path="/wingdings-3-translator/" description="Free Wingdings 3 translator: convert English to Wingdings 3 arrow and shape symbols with live conversion and copy button." />
    <div className="mx-auto max-w-5xl px-4 pb-16">
      <nav aria-label="Breadcrumb" className="pt-6 text-sm text-zinc-400">
        <Link href="/" className="hover:text-indigo-400">Wingdings Translator</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Wingdings 3 Translator</span>
      </nav>

      <div className="py-8 text-center">
        <h1 className="font-title mx-auto max-w-3xl text-5xl font-extrabold tracking-tight sm:text-6xl" aria-label="Wingdings 3 Translator">
          <AnimatedTitle text="Wingdings 3 Translator" />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
          Convert English to Wingdings 3 arrows and geometric symbols with this Wingdings 3
          character map and translator. Live conversion, free, no sign-up.
        </p>
      </div>

      <VariantTool defaultVariant="wingdings3" />

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">About Wingdings 3</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Where Wingdings 1 is pictograms and Wingdings 2 is stationery and ornaments, Wingdings 3
          is almost entirely directional: arrows in every direction, triangles, circles, squares and
          key-cap style symbols. It is the go-to font in the family for diagrams and navigation
          cues. For the other symbol sets, try the{" "}
          <Link href="/wingdings-2-translator/" className="font-semibold text-indigo-400 hover:underline">
            Wingdings 2 translator
          </Link>
          , the{" "}
          <Link href="/webdings-translator/" className="font-semibold text-indigo-400 hover:underline">
            Webdings translator
          </Link>
          , or the{" "}
          <Link href="/" className="font-semibold text-indigo-400 hover:underline">
            main translator
          </Link>{" "}
          with all four fonts.
        </p>
      </section>

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">English to Wingdings 3 — convert text to symbols</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Type or paste your English into the Wingdings 3 translator above and the symbols appear
          live, letter by letter — no button to press and nothing to install. Whole sentences
          and paragraphs convert at once, and the copy button puts the finished symbols on
          your clipboard ready for chats, bios, documents and posts. Wingdings 3 is especially
          handy for diagrams, directions, instructions and interface mockups — anywhere a precise arrow beats a word like “that way”.
        </p>
      </section>

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">Wingdings 3 to English — decode Wingdings 3 symbols</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Reading a Wingdings 3 message works in reverse: press the Swap button above the tool,
          paste the symbols in, and the English text appears as you type. Because every font
          in the family maps keys differently, decoding with the wrong font produces
          nonsense — if a message will not read cleanly here, try it in the 
          <Link href="/" className="font-semibold text-indigo-400 hover:underline">
            main translator
          </Link> 
          and switch fonts until readable English appears. For symbols trapped in a
          screenshot, the 
          <Link href="/wingdings-image-translator/" className="font-semibold text-indigo-400 hover:underline">
            image translator
          </Link> 
          reads the picture for you.
        </p>
      </section>

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">What symbols does Wingdings 3 include?</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          The Wingdings 3 set is built around arrows in every direction and style, triangles, and keyboard-key symbols such as return and shift marks. Every symbol is listed in the chart
          below with the keyboard key that produces it — click any card to copy that single
          symbol, or use the search box to find one by name. The full family chart, covering
          all four fonts side by side, lives on the 
          <Link href="/wingdings-alphabet-chart/" className="font-semibold text-indigo-400 hover:underline">
            Wingdings alphabet chart
          </Link> 
          page.
        </p>
      </section>

      <div className="mt-14">
        <RelatedLinks
          links={[
            { href: "/gaster-translator/", label: "Gaster Translator", desc: "Decode Gaster's Wingdings lines." },
            { href: "/how-to-write-in-wingdings/", label: "How to Write in Wingdings", desc: "Write in any symbol font, step by step." },
            { href: "/how-to-speak-wingdings/", label: "How to Speak Wingdings", desc: "Read symbols like a native." },
            { href: "/webdings-vs-wingdings/", label: "Webdings vs Wingdings", desc: "Which font is which, explained." },
          ]}
        />
        <PageFaq items={FAQS} />
      </div>

      <div className="cv-section mt-14">
        <SymbolReference defaultFilter="wingdings3" />
      </div>


    </div>
    </>
  );
}
