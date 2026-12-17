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
  title: "English to Wingdings Translator — Convert Text Free",
  description:
    "Convert English to Wingdings free: type any text and get Wingdings symbols instantly to copy and paste. Wingdings 1, 2, 3 and Webdings, no sign-up.",
  alternates: { canonical: "/english-to-wingdings" },
  openGraph: pageOpenGraph("/english-to-wingdings"),
};

const FAQS = [
  {
    q: "How do I convert English to Wingdings?",
    a: "Type or paste your English text into the box above and the Wingdings symbols appear instantly, letter by letter. Choose the font you want — Wingdings 1 is the classic set — then copy the result and paste it into a chat, bio, document or puzzle. Conversion happens in your browser; nothing is uploaded.",
  },
  {
    q: "What does HELLO look like in Wingdings?",
    a: "In Wingdings 1 capitals, H is a pointing hand, E is another hand, L is a flag and O is a flag too — so HELLO becomes a row of hands and flags. Try it in the converter above, and check the alphabet chart to see what every letter becomes.",
  },
  {
    q: "Does capitalisation matter when converting to Wingdings?",
    a: "Yes. Uppercase and lowercase letters map to completely different symbols: capital J is the smiling face, lowercase j is a different glyph, and the lowercase set is mostly zodiac signs and shapes while capitals are hands and flags. If you want the classic look — including Gaster-style text — type in capitals.",
  },
  {
    q: "Can I convert English to Wingdings 2, 3 or Webdings?",
    a: "Yes. Switch the font in the tool above to convert into Wingdings 2 (stationery and circled numbers), Wingdings 3 (arrows and keyboard keys) or Webdings (pictograms). Tell whoever receives your message which font you used, because the same key means a different symbol in each set.",
  },
  {
    q: "Is this English to Wingdings converter free?",
    a: "Yes — completely free, no sign-up and no limits. Convert as much text as you like; everything runs locally in your browser, so your text is never sent anywhere.",
  },
];

const linkCls = "font-semibold text-indigo-400 hover:underline";

export default function EnglishToWingdingsPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Home", path: "/" }, { name: "English to Wingdings", path: "/english-to-wingdings/" }]} />
      <WebAppJsonLd name="English to Wingdings Translator" path="/english-to-wingdings/" description="Convert English text to Wingdings symbols free, in Wingdings 1, 2, 3 and Webdings." />
    <div className="mx-auto max-w-5xl px-4 pb-16">
      <nav aria-label="Breadcrumb" className="pt-6 text-sm text-zinc-400">
        <Link href="/" className="hover:text-indigo-400">Wingdings Translator</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">English to Wingdings</span>
      </nav>

      <div className="py-8 text-center">
        <h1 className="font-title mx-auto max-w-3xl text-5xl font-extrabold tracking-tight sm:text-6xl" aria-label="English to Wingdings">
          <AnimatedTitle text="English to Wingdings" />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
          Type English, get Wingdings symbols instantly — copy and paste them into secret
          messages, bios and puzzles. Free, no sign-up, runs in your browser.
        </p>
      </div>

      <VariantTool defaultVariant="wingdings1" defaultDirection="encode" />

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">Convert English text to Wingdings symbols</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          This converter turns ordinary English into Wingdings as you type. Every letter,
          number and punctuation mark is swapped for its symbol in the font you pick — the
          classic Wingdings 1 hands, flags and faces, or the Wingdings 2, Wingdings 3 and
          Webdings sets. The result is portable Unicode text, so it pastes into Discord,
          WhatsApp, Instagram and TikTok bios, usernames, Word documents and worksheets without
          anyone needing the Wingdings font installed. People convert English to Wingdings for
          secret notes friends have to decode, coded classroom puzzles, decorative profile
          text, and Undertale-style Gaster messages — for that last one, the{" "}
          <Link href="/gaster-translator/" className={linkCls}>Gaster translator</Link> is
          tuned to his capital-letter style.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Two things to know before you share. First, case matters: capitals and lowercase are
          different symbol sets, so HELLO and hello convert to entirely different rows of
          pictures. Second, rendering varies by device — some symbols appear as colour emoji on
          phones and plain dingbats on desktop. If the exact look matters, download a PNG of
          your converted text instead of pasting the symbols. And when someone sends Wingdings
          back, the <Link href="/wingdings-to-english/" className={linkCls}>Wingdings to English decoder</Link>{" "}
          turns it back into readable text.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">How to convert English to Wingdings</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-6 text-sm leading-relaxed text-zinc-400">
          <li>Type or paste your English text into the converter — symbols appear live.</li>
          <li>Pick a font: Wingdings 1 for the classic symbols, or Wingdings 2, 3 and Webdings for their extra sets.</li>
          <li>Use the inspector to check what each character became, if you want to verify a symbol.</li>
          <li>Copy the Wingdings and paste it anywhere — or download a PNG so it looks identical on every device.</li>
        </ol>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400">
          Converting a long passage? The batch converter on the{" "}
          <Link href="/" className={linkCls}>homepage translator</Link> handles whole
          paragraphs line by line, and the{" "}
          <Link href="/wingdings-generator/" className={linkCls}>Wingdings generator</Link>{" "}
          covers the same ground with a creation-first layout. Prefer to write Wingdings in
          Word by hand? See <Link href="/blog/how-to-type-wingdings-on-keyboard/" className={linkCls}>how to type Wingdings on a keyboard</Link>.
        </p>
      </section>

      <SymbolReference defaultFilter="wingdings1" />

      <RelatedLinks
        links={[
          { href: "/wingdings-to-english/", label: "Wingdings to English", desc: "Decode Wingdings symbols back into English." },
          { href: "/", label: "Wingdings Translator", desc: "Convert and decode Wingdings 1 instantly." },
          { href: "/wingdings-alphabet-chart/", label: "Wingdings Alphabet Chart", desc: "Every symbol A-Z with click-to-copy." },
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
