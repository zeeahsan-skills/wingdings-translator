import type { Metadata } from "next";
import Link from "next/link";
import AnimatedTitle from "@/components/AnimatedTitle";
import RelatedLinks from "@/components/RelatedLinks";
import { pageOpenGraph } from "@/lib/site";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import PageFaq from "@/components/PageFaq";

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

      <section aria-label="How to use these tools" className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-100">How to use these Wingdings tools</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { step: "1. Pick a tool", text: "Choose the translator, generator, chart or image decoder that matches what you want to do." },
            { step: "2. Type or paste", text: "Enter English text to turn it into symbols, or paste Wingdings symbols to read them back. Conversion happens live as you type." },
            { step: "3. Copy and paste", text: "Copy the result with one click and paste it anywhere — messages, documents, usernames or social posts." },
          ].map((s) => (
            <li key={s.step} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
              <h3 className="font-bold text-zinc-100">{s.step}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-12">
        <PageFaq items={[
          { q: "Are all of these Wingdings tools free?", a: "Yes. Every tool on this page is free, with no sign-up and no limits. They all run in your browser, so your text and images are never uploaded to a server." },
          { q: "Which tool should I use to decode a Wingdings message?", a: "If you can copy the symbols as text, paste them into the Wingdings to English translator. If the symbols are inside a screenshot or photo, use the Wingdings Image Translator instead." },
          { q: "What is the difference between Wingdings, Wingdings 2, Wingdings 3 and Webdings?", a: "They are four different Microsoft symbol fonts. Wingdings 1 has hands, stars and office symbols; Wingdings 2 adds stationery and circled numbers; Wingdings 3 is mostly arrows and keyboard keys; Webdings has transport, buildings and media pictograms. Each has its own translator above." },
          { q: "Can I copy a single symbol instead of converting text?", a: "Yes. Open the Wingdings Alphabet Chart or the Wingdings Chart, search by name (for example \u201carrow\u201d or \u201ccheck\u201d), and click any symbol card to copy it. You can also save favorites with the star button." },
          { q: "Will the symbols show correctly on phones and social media?", a: "The tools output standard Unicode symbols, which most modern phones and platforms display. A few symbols may render as emoji on some devices; if exact appearance matters, download the result as a PNG image from the translator." },
        ]} />
      </div>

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
