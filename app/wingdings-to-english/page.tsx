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
  title: "Wingdings to English Translator — Decode Symbols Free",
  description:
    "Translate Wingdings to English free: paste Wingdings symbols and decode them back into readable English instantly. Wingdings 1, 2, 3 and Webdings, no sign-up.",
  alternates: { canonical: "/wingdings-to-english" },
  openGraph: pageOpenGraph("/wingdings-to-english"),
};

const FAQS = [
  {
    q: "How do I translate Wingdings to English?",
    a: "Paste the Wingdings symbols into the box above — the tool is already set to decode — and the English appears instantly, symbol by symbol. If the result looks like nonsense, switch the font: the message may be Wingdings 2, Wingdings 3 or Webdings rather than the classic Wingdings 1.",
  },
  {
    q: "Why does my decoded Wingdings text look wrong?",
    a: "Almost always the wrong font table. The same symbol means different letters in Wingdings 1, 2, 3 and Webdings, and uppercase and lowercase are different symbols too. Try each font in the tool until the English reads sensibly — real messages announce themselves immediately.",
  },
  {
    q: "Can I decode Wingdings from a screenshot or photo?",
    a: "Yes, but not by pasting — pictures need the image decoder. The Wingdings image translator on this site reads symbols straight from a screenshot or photo in your browser and returns the English, which is the way to handle game screenshots and photos of printed Wingdings.",
  },
  {
    q: "Can Google Translate convert Wingdings to English?",
    a: "No. Wingdings is not a language, so translation engines do not list it — it is English with symbols substituted one-for-one. A dedicated decoder like this one, using the exact character tables, is the right tool.",
  },
  {
    q: "Is this Wingdings to English decoder free?",
    a: "Yes — completely free, no sign-up and no limits. Decoding happens locally in your browser, so the symbols you paste are never sent anywhere.",
  },
];

const linkCls = "font-semibold text-indigo-400 hover:underline";

export default function WingdingsToEnglishPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Home", path: "/" }, { name: "Wingdings to English", path: "/wingdings-to-english/" }]} />
      <WebAppJsonLd name="Wingdings to English Translator" path="/wingdings-to-english/" description="Decode Wingdings symbols back into English free, in Wingdings 1, 2, 3 and Webdings." />
    <div className="mx-auto max-w-5xl px-4 pb-16">
      <nav aria-label="Breadcrumb" className="pt-6 text-sm text-zinc-400">
        <Link href="/" className="hover:text-indigo-400">Wingdings Translator</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Wingdings to English</span>
      </nav>

      <div className="py-8 text-center">
        <h1 className="font-title mx-auto max-w-3xl text-5xl font-extrabold tracking-tight sm:text-6xl" aria-label="Wingdings to English">
          <AnimatedTitle text="Wingdings to English" />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
          Paste Wingdings symbols and read them in plain English — the decoder is already set
          to the right direction. Free, no sign-up, runs in your browser.
        </p>
      </div>

      <VariantTool defaultVariant="wingdings1" defaultDirection="decode" />

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">Decode Wingdings symbols back into English</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Someone sent you a row of hands, flags and smiling faces, and you want the English
          back. That is exactly what this page does: paste the symbols and each one is swapped
          for the keyboard key that produces it, using the exact character tables for Wingdings
          1, Wingdings 2, Wingdings 3 and Webdings. Because Wingdings is an encoding rather
          than a language — every symbol stands for exactly one character — decoding is exact,
          not a guess. The classic case is Undertale: W.D. Gaster&apos;s hidden lines are
          capital-letter Wingdings, and the{" "}
          <Link href="/gaster-translator/" className={linkCls}>Gaster translator</Link> decodes
          them in his style. Secret notes, puzzle clues and decorative bios decode the same way.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          If the English comes out as nonsense, do not panic — you are almost certainly using
          the wrong font table. The same picture means different letters in each of the four
          symbol fonts, and uppercase and lowercase are separate symbol sets. Switch the font
          in the tool and try again; a correctly decoded message reads as obvious English
          immediately. Still stuck? Check individual symbols against the{" "}
          <Link href="/wingdings-alphabet-chart/" className={linkCls}>Wingdings alphabet chart</Link>,
          or read <Link href="/how-to-speak-wingdings/" className={linkCls}>how to speak Wingdings</Link>{" "}
          for what the hands, flags and faces mean.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">How to translate Wingdings to English</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-6 text-sm leading-relaxed text-zinc-400">
          <li>Copy the Wingdings symbols from wherever you received them.</li>
          <li>Paste them into the decoder above — it starts in decode mode, Wingdings 1 selected.</li>
          <li>Read the English. If it is nonsense, switch fonts (Wingdings 2, 3, Webdings) and check again.</li>
          <li>Symbols arrived as a picture instead? Use the image translator to decode from a screenshot.</li>
        </ol>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400">
          The <Link href="/wingdings-image-translator/" className={linkCls}>Wingdings image translator</Link>{" "}
          handles screenshots and photos entirely in your browser. And to reply in kind, the{" "}
          <Link href="/english-to-wingdings/" className={linkCls}>English to Wingdings converter</Link>{" "}
          turns your answer back into symbols, while the{" "}
          <Link href="/" className={linkCls}>homepage translator</Link> does both directions
          with a batch mode for long messages.
        </p>
      </section>

      <SymbolReference defaultFilter="wingdings1" />

      <RelatedLinks
        links={[
          { href: "/english-to-wingdings/", label: "English to Wingdings", desc: "Convert English text into Wingdings symbols." },
          { href: "/wingdings-image-translator/", label: "Wingdings Image Translator", desc: "Decode Wingdings from a screenshot or photo." },
          { href: "/gaster-translator/", label: "Gaster Translator", desc: "Decode Gaster's Wingdings lines into English." },
          { href: "/tools/", label: "All Wingdings Tools", desc: "Every free tool on this site in one place." },
        ]}
      />

      <div className="mt-14">
        <PageFaq items={FAQS} />
      </div>
    </div>
    </>
  );
}
