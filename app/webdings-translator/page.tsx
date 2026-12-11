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
  title: "Webdings Translator — Free & Instant",
  description:
    "Free Webdings translator: convert English to Webdings icons and decode Webdings symbols back to English. Live conversion, click-to-copy chart, no sign-up.",
  alternates: { canonical: "/webdings-translator" },
  openGraph: pageOpenGraph("/webdings-translator"),
};

const FAQS = [
  {
    q: "What is Webdings?",
    a: "Webdings is Microsoft's web-themed dingbat font (1997): early web icons, buildings, transport, media controls, faces and nature symbols. Like Wingdings, each keyboard key maps to a picture — but with its own unique mapping.",
  },
  {
    q: "What is the difference between Wingdings and Webdings?",
    a: "They are different typefaces with different mappings. A key that produces one icon in Wingdings produces another in Webdings, so the font name is part of the encoding — always decode with the same font the text was written in.",
  },
  {
    q: "Can I decode Webdings symbols to English?",
    a: "Yes. Look each symbol up on the Webdings alphabet chart — every symbol is listed with the key that produces it, so you can read the letters off one by one.",
  },
  {
    q: "Does Webdings work on phones and in chat apps?",
    a: "The symbols copied from this page are Unicode characters, so they paste into most chat apps and documents. Display depends on the receiving device’s fonts — a few pictograms may show as boxes on systems without a matching set. The PNG download in the main translator avoids the problem entirely.",
  },
  {
    q: "Is this Webdings translator free?",
    a: "Yes — completely free, with no sign-up and no limits. Conversion runs in your browser, so your text is never uploaded anywhere.",
  },
];

export default function WebdingsPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Home", path: "/" }, { name: "Webdings Translator", path: "/webdings-translator/" }]} />
      <WebAppJsonLd name="Webdings Translator" path="/webdings-translator/" description="Free Webdings translator and generator: turn English into Webdings web-style icons with live conversion and copy button." />
    <div className="mx-auto max-w-5xl px-4 pb-16">
      <nav aria-label="Breadcrumb" className="pt-6 text-sm text-zinc-400">
        <Link href="/" className="hover:text-indigo-400">Wingdings Translator</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Webdings Translator</span>
      </nav>

      <div className="py-8 text-center">
        <h1 className="font-title mx-auto max-w-3xl text-5xl font-extrabold tracking-tight sm:text-6xl" aria-label="Webdings Translator">
          <AnimatedTitle text="Webdings Translator" />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
          Convert English to Webdings icons with this free online translator — live as you type.
          Free, no sign-up, runs entirely in your browser.
        </p>
      </div>

      <VariantTool defaultVariant="webdings" />

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">About Webdings</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Webdings took the dingbat idea to the early web: spiders, buildings, vehicles, media
          controls and interface glyphs. It shares the one-key-one-picture concept with Wingdings
          but none of the mappings, so treat it as its own code. Also see the{" "}
          <Link href="/wingdings-2-translator/" className="font-semibold text-indigo-400 hover:underline">
            Wingdings 2 translator
          </Link>
          , the{" "}
          <Link href="/wingdings-3-translator/" className="font-semibold text-indigo-400 hover:underline">
            Wingdings 3 translator
          </Link>
          , or the{" "}
          <Link href="/" className="font-semibold text-indigo-400 hover:underline">
            main translator
          </Link>{" "}
          covering all four fonts.
        </p>
      </section>

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">English to Webdings — convert text to symbols</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Type or paste your English into the Webdings translator above and the symbols appear
          live, letter by letter — no button to press and nothing to install. Whole sentences
          and paragraphs convert at once, and the copy button puts the finished symbols on
          your clipboard ready for chats, bios, documents and posts. Webdings is especially
          handy for retro web design, icon-style decoration, and messages that need a little picture instead of a word.
        </p>
      </section>

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">Webdings to English — decode Webdings symbols</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Reading a Webdings message works in reverse: press the Swap button above the tool,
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
        <h2 className="text-xl font-bold text-zinc-100">What symbols does Webdings include?</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          The Webdings set is built around transport and travel icons, buildings, media controls, weather and everyday objects drawn as clean pictograms. Every symbol is listed in the chart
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
        <SymbolReference defaultFilter="webdings" />
      </div>


    </div>
    </>
  );
}
