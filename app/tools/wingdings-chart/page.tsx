import type { Metadata } from "next";
import Link from "next/link";
import AnimatedTitle from "@/components/AnimatedTitle";
import SymbolReference from "@/components/SymbolReference";
import PageFaq from "@/components/PageFaq";
import RelatedLinks from "@/components/RelatedLinks";
import { pageOpenGraph } from "@/lib/site";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import WebAppJsonLd from "@/components/WebAppJsonLd";

export const metadata: Metadata = {
  title: "Wingdings Chart — Every Symbol with Click-to-Copy",
  description:
    "The complete Wingdings chart: every symbol for A-Z, a-z, numbers and punctuation in Wingdings 1, 2, 3 and Webdings. Click any symbol to copy it.",
  alternates: { canonical: "/tools/wingdings-chart" },
  openGraph: pageOpenGraph("/tools/wingdings-chart"),
};

const FAQS = [
  {
    q: "How do I use this Wingdings chart?",
    a: "Find the symbol you need, check the key labelled with it, and click to copy the symbol itself. To decode a message by hand, look each symbol up in the chart and write down its key — uppercase and lowercase are different symbols, so match the exact picture.",
  },
  {
    q: "Which font does the chart show?",
    a: "The chart covers all four Microsoft symbol fonts — Wingdings 1, Wingdings 2, Wingdings 3 and Webdings. Use the filter to switch sets, because the same key means a different symbol in each font. Most messages you receive will be Wingdings 1.",
  },
  {
    q: "What is the difference between this chart and the alphabet chart?",
    a: "They use the same complete symbol table. The alphabet chart page adds a long guide to the font's history and letter groups; this page is the quick-reference version for looking symbols up fast. Both let you click any symbol to copy it.",
  },
  {
    q: "Can I copy symbols from the chart into chats and bios?",
    a: "Yes — the symbols are Unicode characters, so they paste into Discord, WhatsApp, Instagram bios and documents. Rendering varies a little by device; some symbols show as emoji on phones and plain dingbats on desktop.",
  },
];

const linkCls = "font-semibold text-indigo-400 hover:underline";

export default function WingdingsChartToolPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Home", path: "/" }, { name: "Tools", path: "/tools/" }, { name: "Wingdings Chart", path: "/tools/wingdings-chart/" }]} />
      <WebAppJsonLd name="Wingdings Chart" path="/tools/wingdings-chart/" description="Complete Wingdings chart with click-to-copy symbols for Wingdings 1, 2, 3 and Webdings." />
    <div className="mx-auto max-w-5xl px-4 pb-16">
      <nav aria-label="Breadcrumb" className="pt-6 text-sm text-zinc-400">
        <Link href="/" className="hover:text-indigo-400">Wingdings Translator</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/tools/" className="hover:text-indigo-400">Tools</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Wingdings Chart</span>
      </nav>

      <div className="py-8 text-center">
        <h1 className="font-title mx-auto max-w-3xl text-5xl font-extrabold tracking-tight sm:text-6xl" aria-label="Wingdings Chart">
          <AnimatedTitle text="Wingdings Chart" />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
          Every Wingdings symbol in one quick-reference chart — click any symbol to copy it,
          or use the chart to decode a message by hand.
        </p>
      </div>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-zinc-100">The quick-reference Wingdings chart</h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          This chart lists the full character table for Wingdings 1, Wingdings 2, Wingdings 3
          and Webdings: capital letters, lowercase letters, numbers and punctuation, each with
          the key that produces it. It is the fastest way to answer &quot;which symbol is this?&quot;
          or &quot;what does this hand mean?&quot; without converting a whole message. For
          whole sentences, the <Link href="/" className={linkCls}>Wingdings translator</Link>{" "}
          is quicker; for the story behind the symbols, the{" "}
          <Link href="/wingdings-alphabet-chart/" className={linkCls}>Wingdings alphabet chart</Link>{" "}
          guide goes letter group by letter group. Both pages draw on exactly the same table,
          so a symbol copied here decodes identically there.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Decoding by hand? Match the font first — a symbol that makes no sense in Wingdings 1
          may be a perfectly ordinary letter in Webdings. Then work symbol by symbol, watching
          case: the smiling face is capital J, and lowercase letters are an entirely different
          set of zodiac signs and shapes. Received the symbols as a picture instead of text?
          The <Link href="/wingdings-image-translator/" className={linkCls}>image translator</Link>{" "}
          reads them straight from a screenshot.
        </p>
      </section>

      <SymbolReference />

      <RelatedLinks
        links={[
          { href: "/wingdings-alphabet-chart/", label: "Wingdings Alphabet Chart", desc: "The full chart with history and letter-group guide." },
          { href: "/", label: "Wingdings Translator", desc: "Convert and decode whole messages instantly." },
          { href: "/tools/", label: "All Wingdings Tools", desc: "Every free tool on this site in one place." },
          { href: "/gaster-translator/", label: "Gaster Translator", desc: "Write and decode Gaster's Wingdings lines." },
        ]}
      />

      <div className="mt-14">
        <PageFaq items={FAQS} />
      </div>
    </div>
    </>
  );
}
