import type { Metadata } from "next";
import Link from "next/link";
import AnimatedTitle from "@/components/AnimatedTitle";
import PageFaq from "@/components/PageFaq";
import RelatedLinks from "@/components/RelatedLinks";
import { pageOpenGraph } from "@/lib/site";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Webdings vs Wingdings — What Is the Difference?",
  description:
    "Webdings vs Wingdings explained: two different Microsoft symbol fonts, different key maps and symbol sets. Which one your message uses, and how to decode it.",
  alternates: { canonical: "/webdings-vs-wingdings" },
  openGraph: pageOpenGraph("/webdings-vs-wingdings"),
};

const FAQS = [
  {
    q: "Are Webdings and Wingdings the same font?",
    a: "No. They are two separate Microsoft symbol fonts with different symbol sets and different key mappings. The same letter key produces one picture in Wingdings and a completely different picture in Webdings.",
  },
  {
    q: "Which came first, Wingdings or Webdings?",
    a: "Wingdings came first, in 1990 (shipped with Windows 3.1 in 1992). Webdings arrived later, in 1997, designed as a set of web-friendly pictograms — transport, buildings, media controls and everyday objects.",
  },
  {
    q: "How can I tell whether a message is Wingdings or Webdings?",
    a: "Try decoding it both ways. Paste the symbols into the translator, switch between Wingdings 1 and Webdings, and see which one produces readable English. Classic hands, faces and zodiac signs point to Wingdings 1; clean pictograms of planes, buildings and controls point to Webdings.",
  },
  {
    q: "Can I convert Webdings to Wingdings directly?",
    a: "Yes, in two steps: decode the Webdings symbols to English with the Webdings translator\u2019s Swap mode, then encode that English into Wingdings on the homepage. The letters stay the same — only the pictures change.",
  },
  {
    q: "Which font should I use for a secret message?",
    a: "Wingdings 1. It is the set most people recognise, the one decoders default to, and the one Gaster\u2019s messages use — so your reader can actually solve it. Webdings is better when you want tidy icons for decoration.",
  },
];

export default function WebdingsVsWingdingsPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Home", path: "/" }, { name: "Webdings vs Wingdings", path: "/webdings-vs-wingdings/" }]} />
    <div className="mx-auto max-w-5xl px-4 pb-16">
      <nav aria-label="Breadcrumb" className="pt-6 text-sm text-zinc-400">
        <Link href="/" className="hover:text-indigo-400">Wingdings Translator</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Webdings vs Wingdings</span>
      </nav>

      <div className="py-8 text-center">
        <h1 className="font-title mx-auto max-w-3xl text-5xl font-extrabold tracking-tight sm:text-6xl" aria-label="Webdings vs Wingdings">
          <AnimatedTitle text="Webdings vs Wingdings" />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
          They sound like the same font with a typo. They are not — here is the real difference,
          and why it matters when you decode a message.
        </p>
      </div>

      <div className="space-y-10">
        <section aria-label="Two different fonts" className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Two different fonts, two different maps</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Wingdings and Webdings are both Microsoft symbol fonts — typefaces where each
            keyboard key draws a picture instead of a letter. But they were designed years
            apart, for different jobs, and crucially they map the same keys to{" "}
            <strong className="text-zinc-200">different symbols</strong>. A message encoded in
            one and decoded with the other turns into nonsense. That single fact causes most
            failed decodes, which is why this site keeps four separate converters:{" "}
            <Link href="/" className="font-semibold text-indigo-400 hover:underline">
              Wingdings 1
            </Link>
            ,{" "}
            <Link href="/wingdings-2-translator/" className="font-semibold text-indigo-400 hover:underline">
              Wingdings 2
            </Link>
            ,{" "}
            <Link href="/wingdings-3-translator/" className="font-semibold text-indigo-400 hover:underline">
              Wingdings 3
            </Link>{" "}
            and{" "}
            <Link href="/webdings-translator/" className="font-semibold text-indigo-400 hover:underline">
              Webdings
            </Link>
            .
          </p>
        </section>

        <section aria-label="Wingdings the original" className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Wingdings: the 1990 original</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Wingdings began in 1990 as designs by Charles Bigelow and Kris Holmes, and shipped
            with Windows 3.1 in 1992. Its set is the famous one: pointing hands, smiling and
            frowning faces, zodiac signs, office symbols, religious icons and ornaments. Two
            follow-up sets, Wingdings 2 (stationery, circled numbers) and Wingdings 3 (arrows
            and keyboard keys), extended the family without replacing the original map. When
            people say &ldquo;Wingdings&rdquo; — and when Gaster speaks — they almost always mean
            Wingdings 1.
          </p>
        </section>

        <section aria-label="Webdings the web pictograms" className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Webdings: pictograms for the web era</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Webdings arrived in 1997, built for a different purpose: a tidy library of icons
            for web pages and documents. Its symbols read like signage — aeroplanes, trains and
            cars, buildings, media-player controls, weather and everyday objects. Where
            Wingdings feels like a dingbat grab-bag, Webdings feels like an icon set. It was
            never as famous, which is exactly why messages written in it confuse people: the
            symbols look &ldquo;Wingdings-like&rdquo; but decode to gibberish in a Wingdings chart.
          </p>
        </section>

        <section aria-label="Side by side" className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Side by side</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-400">
            <li><strong className="text-zinc-200">Released:</strong> Wingdings 1990 (Windows 3.1, 1992) · Webdings 1997.</li>
            <li><strong className="text-zinc-200">Symbol style:</strong> Wingdings — hands, faces, zodiac, office and religious dingbats · Webdings — clean transport, building and media pictograms.</li>
            <li><strong className="text-zinc-200">Key map:</strong> completely different — the same key draws unrelated pictures in each font.</li>
            <li><strong className="text-zinc-200">Famous for:</strong> Wingdings — puzzles, secret messages, Gaster · Webdings — retro web icons and decoration.</li>
            <li><strong className="text-zinc-200">Family:</strong> Wingdings has Wingdings 2 and 3 siblings · Webdings stands alone.</li>
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Browse both sets on the{" "}
            <Link href="/wingdings-alphabet-chart/" className="font-semibold text-indigo-400 hover:underline">
              alphabet chart
            </Link>{" "}
            — switch the font filter and watch the same keys change pictures.
          </p>
        </section>

        <section aria-label="Which one is my message" className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Which one is my message written in?</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Do not guess — test. Paste the symbols into the{" "}
            <Link href="/" className="font-semibold text-indigo-400 hover:underline">
              translator
            </Link>
            , press Swap to decode, and switch between Wingdings 1 and Webdings. The correct
            font reveals readable English immediately; the wrong one stays gibberish. If the
            message is trapped in a screenshot, run it through the{" "}
            <Link href="/wingdings-image-translator/" className="font-semibold text-indigo-400 hover:underline">
              image translator
            </Link>{" "}
            once per font and compare. And if you are writing a message rather than reading
            one, the{" "}
            <Link href="/how-to-write-in-wingdings/" className="font-semibold text-indigo-400 hover:underline">
              how-to-write guide
            </Link>{" "}
            explains typing in both fonts.
          </p>
        </section>

        <section aria-label="History of both fonts" className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">A short history of both fonts</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Wingdings came from the print world: Charles Bigelow and Kris Holmes drew Lucida
            Icons, Arrows and Stars in 1990, Microsoft licensed the designs, and the combined
            font shipped with Windows 3.1 in 1992 — then with nearly every Windows since.
            Wingdings 2 and 3 followed as companion sets. Webdings was a web-era answer to a
            web-era problem: in 1997, pages needed small pictograms that loaded instantly, and
            a font full of icons was lighter than image files. Both fonts survived into the
            Unicode era as symbol approximations, which is why you can copy their glyphs into
            modern apps at all.
          </p>
        </section>

        <section aria-label="Converting between fonts" className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Converting a message from one font to the other</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            There is no direct symbol-to-symbol conversion, because the fonts do not share a
            map — but going through English takes seconds. Decode the message with the font it
            was written in, using Swap mode in the{" "}
            <Link href="/webdings-translator/" className="font-semibold text-indigo-400 hover:underline">
              Webdings translator
            </Link>{" "}
            or the{" "}
            <Link href="/" className="font-semibold text-indigo-400 hover:underline">
              main translator
            </Link>
            , then encode the same English in the other font. The words never change; only the
            costume does. This is also the reliable way to check a doubtful decode: re-encode
            your English and confirm the symbols match the original.
          </p>
        </section>

        <RelatedLinks
          links={[
            { href: "/gaster-translator/", label: "Gaster Translator", desc: "The Undertale fan favourite, decoded." },
            { href: "/how-to-speak-wingdings/", label: "How to Speak Wingdings", desc: "What each Wingdings symbol means." },
            { href: "/wingdings-alphabet-chart/", label: "Wingdings Alphabet Chart", desc: "The full A-Z symbol chart with copy buttons." },
            { href: "/", label: "Wingdings Translator", desc: "Convert and decode Wingdings 1 instantly." },
          ]}
        />
        <PageFaq items={FAQS} />
      </div>
    </div>
    </>
  );
}
