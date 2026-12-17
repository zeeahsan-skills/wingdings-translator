import type { Metadata } from "next";
import Link from "next/link";
import AnimatedTitle from "@/components/AnimatedTitle";
import RelatedLinks from "@/components/RelatedLinks";
import { pageOpenGraph } from "@/lib/site";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Wingdings Tools — All Free Translators and Charts",
  description:
    "All free Wingdings tools in one place: translator, generator, Gaster translator, alphabet chart, image decoder, and Wingdings 2, 3 and Webdings converters.",
  alternates: { canonical: "/tools" },
  openGraph: pageOpenGraph("/tools"),
};

const TOOLS = [
  { href: "/", label: "Wingdings Translator", desc: "The main tool: convert English to Wingdings and decode symbols back to English, live as you type." },
  { href: "/english-to-wingdings/", label: "English to Wingdings", desc: "Type English and get Wingdings symbols to copy and paste anywhere." },
  { href: "/wingdings-to-english/", label: "Wingdings to English", desc: "Paste Wingdings symbols and read them back in plain English." },
  { href: "/wingdings-generator/", label: "Wingdings Generator", desc: "Generate Wingdings text in all four symbol fonts, with copy and PNG download." },
  { href: "/gaster-translator/", label: "Gaster Translator", desc: "Write and decode W.D. Gaster's capital-letter Wingdings from Undertale." },
  { href: "/wingdings-alphabet-chart/", label: "Wingdings Alphabet Chart", desc: "Every symbol A-Z, a-z, numbers and punctuation, with click-to-copy." },
  { href: "/tools/wingdings-chart/", label: "Wingdings Chart", desc: "The quick-reference symbol chart for decoding messages by hand." },
  { href: "/wingdings-image-translator/", label: "Wingdings Image Translator", desc: "Decode Wingdings from a screenshot or photo, right in your browser." },
  { href: "/wingdings-2-translator/", label: "Wingdings 2 Translator", desc: "Convert and decode the Wingdings 2 set: stationery and circled numbers." },
  { href: "/wingdings-3-translator/", label: "Wingdings 3 Translator", desc: "Convert and decode Wingdings 3: arrows and keyboard keys." },
  { href: "/webdings-translator/", label: "Webdings Translator", desc: "Convert and decode Webdings pictograms: transport, buildings and media controls." },
];

export default function ToolsPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Home", path: "/" }, { name: "Tools", path: "/tools/" }]} />
    <div className="mx-auto max-w-5xl px-4 pb-16">
      <nav aria-label="Breadcrumb" className="pt-6 text-sm text-zinc-400">
        <Link href="/" className="hover:text-indigo-400">Wingdings Translator</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Tools</span>
      </nav>

      <div className="py-8 text-center">
        <h1 className="font-title mx-auto max-w-3xl text-5xl font-extrabold tracking-tight sm:text-6xl" aria-label="Wingdings Tools">
          <AnimatedTitle text="Wingdings Tools" />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
          Every free tool on this site in one place — translators, generator, chart and image
          decoder. No sign-up, everything runs in your browser.
        </p>
      </div>

      <section aria-label="All tools" className="grid gap-4 sm:grid-cols-2">
        {TOOLS.map((t) => (
          <article key={t.href} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-zinc-100">
              <Link href={t.href} className="hover:text-indigo-400">{t.label}</Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{t.desc}</p>
            <Link href={t.href} className="mt-3 inline-block text-sm font-semibold text-indigo-400 hover:underline">
              Open tool →
            </Link>
          </article>
        ))}
      </section>

      <RelatedLinks
        links={[
          { href: "/blog/", label: "Wingdings Blog", desc: "History, typing guides and explainers." },
          { href: "/how-to-write-in-wingdings/", label: "How to Write in Wingdings", desc: "Word, Google Docs and phone methods." },
          { href: "/how-to-speak-wingdings/", label: "How to Speak Wingdings", desc: "Read the symbols other people send you." },
          { href: "/webdings-vs-wingdings/", label: "Webdings vs Wingdings", desc: "Pick the right symbol font before you write." },
        ]}
      />
    </div>
    </>
  );
}
