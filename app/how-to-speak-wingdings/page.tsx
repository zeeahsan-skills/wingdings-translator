import type { Metadata } from "next";
import Link from "next/link";
import AnimatedTitle from "@/components/AnimatedTitle";
import PageFaq from "@/components/PageFaq";
import RelatedLinks from "@/components/RelatedLinks";
import { pageOpenGraph } from "@/lib/site";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "How to Speak Wingdings — Is It a Language?",
  description:
    "Can you speak Wingdings? It is a symbol font, not a language — here is how people \u201cspeak\u201d it online, read it aloud, and decode Gaster\u2019s lines.",
  alternates: { canonical: "/how-to-speak-wingdings" },
  openGraph: pageOpenGraph("/how-to-speak-wingdings"),
};

const FAQS = [
  {
    q: "Is Wingdings a real language?",
    a: "No. Wingdings is a Microsoft symbol font from 1990 in which every keyboard key draws a picture instead of a letter. It has no grammar, vocabulary or pronunciation of its own — underneath the symbols, the text is still ordinary English (or whatever language was typed).",
  },
  {
    q: "How do you pronounce Wingdings symbols?",
    a: "There is no official pronunciation, because the symbols stand for letters, not sounds. To read a Wingdings message aloud, decode it to English first and read that. Fans sometimes name the pictures (\u201chand, star, flag\u201d) for fun, but that is describing the glyphs, not speaking a language.",
  },
  {
    q: "Why does W. D. Gaster speak in Wingdings?",
    a: "In Undertale, the hidden character W. D. Gaster\u2019s dialogue is written in Wingdings 1, which is why fans say he \u201cspeaks in Wingdings\u201d. The text is English encoded symbol by symbol — decode it with a Gaster translator or the alphabet chart and it reads as normal sentences.",
  },
  {
    q: "Can I learn to read Wingdings fluently?",
    a: "Yes, with practice. Frequent readers memorise the common symbols the way they would a simple substitution cipher. The practice mode on the homepage quizzes you on symbols, and the alphabet chart is the reference to learn from.",
  },
  {
    q: "How do I \u201cspeak\u201d Wingdings to my friends?",
    a: "Type your message into the Wingdings translator, copy the symbols, and send them. Your friends decode with the same translator\u2019s Swap mode or the chart. It works like a secret code — which is most of the fun.",
  },
];

export default function HowToSpeakPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Home", path: "/" }, { name: "How to Speak Wingdings", path: "/how-to-speak-wingdings/" }]} />
    <div className="mx-auto max-w-5xl px-4 pb-16">
      <nav aria-label="Breadcrumb" className="pt-6 text-sm text-zinc-400">
        <Link href="/" className="hover:text-indigo-400">Wingdings Translator</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">How to Speak Wingdings</span>
      </nav>

      <div className="py-8 text-center">
        <h1 className="font-title mx-auto max-w-3xl text-5xl font-extrabold tracking-tight sm:text-6xl" aria-label="How to Speak Wingdings">
          <AnimatedTitle text="How to Speak Wingdings" />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
          Short answer: you don&apos;t — Wingdings is a font, not a language. Here is what people
          actually mean by &ldquo;speaking Wingdings&rdquo;, and how to join in.
        </p>
      </div>

      <div className="space-y-10">
        <section aria-label="Wingdings is a font not a language" className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Wingdings is a font, not a language</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Languages have words, grammar and sounds. Wingdings has none of those — it is a
            typeface Microsoft shipped in the early 1990s in which each keyboard key draws a
            picture instead of a letter. When someone &ldquo;writes in Wingdings&rdquo;, they typed
            ordinary text and the font dressed every letter up as a symbol. The message
            underneath is still English, which is why a{" "}
            <Link href="/" className="font-semibold text-indigo-400 hover:underline">
              Wingdings translator
            </Link>{" "}
            can convert it back letter by letter with no guesswork.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            That also means there is nothing to pronounce. A row of symbols has no sound until
            you decode it — then you simply read the English. Anyone claiming to &ldquo;speak
            fluent Wingdings&rdquo; is really saying they can read the symbols quickly, the way
            you might read a substitution cipher at a glance.
          </p>
        </section>

        <section aria-label="How people speak Wingdings online" className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">How people &ldquo;speak&rdquo; Wingdings online</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            In practice, speaking Wingdings means exchanging symbol messages: one person encodes
            a sentence, the other decodes it. It shows up in puzzles, classroom worksheets,
            secret notes between friends, social media bios, and game communities. The ritual
            is always the same — encode with a translator, send the symbols, and let the reader
            work it out with the{" "}
            <Link href="/wingdings-alphabet-chart/" className="font-semibold text-indigo-400 hover:underline">
              alphabet chart
            </Link>{" "}
            or the decoder.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            To start a conversation yourself, type your message into the translator on the
            homepage, copy the symbols, and paste them wherever you chat. Send your friend the
            chart link too — or don&apos;t, if making them hunt for a decoder is part of the joke.
          </p>
        </section>

        <section aria-label="Gaster speaks in Wingdings" className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Why everyone says Gaster speaks in Wingdings</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            The phrase took off because of Undertale. The hidden character W. D. Gaster never
            appears on screen properly; his famous Entry Number Seventeen and other scattered
            lines are written entirely in Wingdings 1. Fans describe that as Gaster
            &ldquo;speaking in Wingdings&rdquo;, and decoding those lines became a community
            ritual. If that is what brought you here, the{" "}
            <Link href="/gaster-translator/" className="font-semibold text-indigo-400 hover:underline">
              Gaster translator
            </Link>{" "}
            reads his messages directly — and if your copy is a screenshot, the{" "}
            <Link href="/wingdings-image-translator/" className="font-semibold text-indigo-400 hover:underline">
              image translator
            </Link>{" "}
            decodes the picture.
          </p>
        </section>

        <section aria-label="Learn to read Wingdings" className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Learn to read Wingdings like a language</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            You cannot speak Wingdings, but you can absolutely learn to read it. Start with the
            vowels and the most common letters on the chart, then use the practice mode on the
            homepage to quiz yourself until the frequent symbols are automatic. Most people
            find lowercase messages readable within a few sessions — uppercase has more
            look-alike glyphs and takes longer.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            One warning before you memorise anything: Wingdings 1, 2, 3 and Webdings are four
            different symbol sets. Learn Wingdings 1 first — it is the classic set, the one
            Gaster uses, and the one almost every message you meet will be written in. The{" "}
            <Link href="/how-to-write-in-wingdings/" className="font-semibold text-indigo-400 hover:underline">
              how-to-write guide
            </Link>{" "}
            covers typing the symbols in Word, Google Docs and on your phone.
          </p>
        </section>

        <section aria-label="Reading Wingdings aloud" className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Reading Wingdings aloud, symbol by symbol</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            There is one sense in which people really do vocalise Wingdings: naming the
            pictures. Reading a message as &ldquo;hand, star, flag, droplet&rdquo; is how fans
            describe Gaster lines to each other, how teachers dictate symbol worksheets, and
            how puzzle hunts pass messages over voice chat. It is slow, but it is unambiguous —
            every glyph has a recognisable picture, and the{" "}
            <Link href="/wingdings-alphabet-chart/" className="font-semibold text-indigo-400 hover:underline">
              alphabet chart
            </Link>{" "}
            lists each symbol beside its key so a listener can write the letters down.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            If you try it, agree on names first. Is that a &ldquo;peace hand&rdquo; or a
            &ldquo;victory hand&rdquo;? Ambiguity is the enemy, which is why serious symbol
            readers skip the pictures entirely and decode to letters. The pictures are the
            costume; the letters are the message.
          </p>
        </section>

        <section aria-label="Secret code conversations" className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Holding a whole conversation in Wingdings</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Friend groups and fan communities sometimes run entire chats in Wingdings — every
            message encoded, every reply decoded by hand or with the translator&apos;s Swap mode.
            It works because the code is a simple substitution: no keys to exchange, no grammar
            to learn, just a chart both sides share. Keep messages short, stick to Wingdings 1,
            and expect lowercase to flow faster than uppercase, whose glyphs look more alike.
            It is not encryption and protects nothing — anyone with a chart can read it — but
            as a shared in-joke, few codes are as charming.
          </p>
        </section>

        <RelatedLinks
          links={[
            { href: "/webdings-vs-wingdings/", label: "Webdings vs Wingdings", desc: "How the symbol fonts differ and which one you are looking at." },
            { href: "/wingdings-2-translator/", label: "Wingdings 2 Translator", desc: "Decode the second font's symbols." },
            { href: "/wingdings-3-translator/", label: "Wingdings 3 Translator", desc: "Decode arrows and keyboard-key symbols." },
            { href: "/webdings-translator/", label: "Webdings Translator", desc: "Decode pictograms like planes, trains and clocks." },
          ]}
        />
        <PageFaq items={FAQS} />
      </div>
    </div>
    </>
  );
}
