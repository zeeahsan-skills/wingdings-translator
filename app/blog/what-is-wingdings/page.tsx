import type { Metadata } from "next";
import Link from "next/link";
import AnimatedTitle from "@/components/AnimatedTitle";
import PageFaq from "@/components/PageFaq";
import RelatedLinks from "@/components/RelatedLinks";
import { pageOpenGraph } from "@/lib/site";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "What Is Wingdings? The Symbol Font Explained",
  description:
    "What is Wingdings? A symbol font created in 1990 where every keyboard key draws a picture instead of a letter. History, how it works, and Wingdings 1, 2, 3 and Webdings explained.",
  alternates: { canonical: "/blog/what-is-wingdings" },
  openGraph: pageOpenGraph("/blog/what-is-wingdings"),
};

const FAQS = [
  {
    q: "What is Wingdings in simple terms?",
    a: "Wingdings is a font where the keys on your keyboard draw pictures instead of letters. Press H and you get a pointing hand; press J and you get a smiling face. The text underneath is still ordinary English — only the appearance changes.",
  },
  {
    q: "Who created Wingdings and when?",
    a: "Wingdings was created in 1990 by type designers Charles Bigelow and Kris Holmes, based on their Lucida symbol designs, and Microsoft licensed it and shipped it with Windows 3.1 in 1992. That is how it ended up on millions of computers.",
  },
  {
    q: "What is the difference between Wingdings 1, 2, 3 and Webdings?",
    a: "They are four separate symbol fonts, each mapping the same keys to different pictures. Wingdings 1 is the classic set of hands, flags and faces. Wingdings 2 adds stationery and circled numbers, Wingdings 3 is mostly arrows and keyboard keys, and Webdings (1997) is a pictogram set of transport, buildings and media controls.",
  },
  {
    q: "Is Wingdings still used today?",
    a: "Yes. It still ships with Microsoft Office, most of its symbols now exist as Unicode characters that work anywhere, and it has a second life in games and memes — most famously as the font W.D. Gaster speaks in Undertale.",
  },
];

const linkCls = "font-semibold text-indigo-400 hover:underline";
const cardCls = "rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm";
const pCls = "mt-3 text-sm leading-relaxed text-zinc-400";

export default function WhatIsWingdingsPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog/" }, { name: "What Is Wingdings?", path: "/blog/what-is-wingdings/" }]} />
    <div className="mx-auto max-w-5xl px-4 pb-16">
      <nav aria-label="Breadcrumb" className="pt-6 text-sm text-zinc-400">
        <Link href="/" className="hover:text-indigo-400">Wingdings Translator</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/blog/" className="hover:text-indigo-400">Blog</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">What Is Wingdings?</span>
      </nav>

      <div className="py-8 text-center">
        <h1 className="font-title mx-auto max-w-3xl text-5xl font-extrabold tracking-tight sm:text-6xl" aria-label="What Is Wingdings?">
          <AnimatedTitle text="What Is Wingdings?" />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
          A font where every key draws a picture instead of a letter — here is where it came
          from, how it works, and why people are still decoding it three decades later.
        </p>
      </div>

      <div className="space-y-10">
        <section aria-label="Wingdings in one sentence" className={cardCls}>
          <h2 className="text-xl font-bold text-zinc-100">Wingdings in one sentence</h2>
          <p className={pCls}>
            Wingdings is a <strong className="text-zinc-100">symbol font</strong>: instead of
            drawing letters, it draws small pictures — pointing hands, flags, stars, zodiac
            signs, smiling faces. Type the word HELLO in Wingdings and you see a row of hands
            and a flag, because H, E, L and O each map to their own symbol. The text underneath
            never changes; it is still the letters H-E-L-L-O. Only the costume the letters wear
            is different. That single fact explains almost everything confusing about Wingdings:
            why copying it can break, why it is not a language, and why a{" "}
            <Link href="/" className={linkCls}>Wingdings translator</Link> can convert it
            perfectly in both directions.
          </p>
        </section>

        <section aria-label="History of Wingdings" className={cardCls}>
          <h2 className="text-xl font-bold text-zinc-100">A short history: 1990 to Windows 3.1</h2>
          <p className={pCls}>
            Wingdings was created in <strong className="text-zinc-100">1990</strong> by type
            designers <strong className="text-zinc-100">Charles Bigelow and Kris Holmes</strong>,
            the duo behind the Lucida typeface family. They had drawn collections of icons,
            arrows and stars to sit alongside Lucida, and Microsoft licensed that artwork,
            combined it into one font, and shipped it with{" "}
            <strong className="text-zinc-100">Windows 3.1 in 1992</strong>. Overnight, a
            specialist symbol set sat on millions of office computers, disguised as an ordinary
            font in the menu next to Times New Roman. People discovered it by accident, typed
            their names in it, and a pastime was born. Microsoft later added Wingdings 2 and
            Wingdings 3 in the Office era, and Webdings arrived in 1997 with Internet Explorer 4.
          </p>
          <p className={pCls}>
            The name itself is a joke from the printing world: a &quot;dingbat&quot; is an old
            printer&apos;s term for a decorative symbol, and &quot;Wingdings&quot; is a playful
            twist on it. The font was meant for document decoration — a telephone icon here, an
            arrow there — never for writing whole sentences. That people immediately started
            writing secret messages in it says more about people than about the font.
          </p>
        </section>

        <section aria-label="How Wingdings works" className={cardCls}>
          <h2 className="text-xl font-bold text-zinc-100">How Wingdings actually works</h2>
          <p className={pCls}>
            In a normal font, each character code draws the letter it represents: code 72 draws
            H. In Wingdings, code 72 draws a pointing hand. The mapping is fixed and public —
            every key, upper and lower case, numbers and punctuation included, has exactly one
            symbol. Uppercase and lowercase are different symbols: capital J is the famous
            smiling face, while lowercase j is something else entirely. Because the mapping is
            one-to-one, Wingdings is an <em>encoding</em>, not a code you need a key for: anyone
            with the table can read any message, which is exactly what our{" "}
            <Link href="/wingdings-alphabet-chart/" className={linkCls}>Wingdings alphabet chart</Link>{" "}
            shows, symbol by symbol.
          </p>
          <p className={pCls}>
            The catch is portability. A document written in the Wingdings font only displays
            correctly on machines that have the font. Send it somewhere without Wingdings and
            your symbols may fall back to plain letters. That is why modern tools convert
            Wingdings into <strong className="text-zinc-100">Unicode symbols</strong> instead:
            over the years Unicode adopted nearly all of these pictures as real characters, so
            the symbols can be copied into chats, bios and web pages and still show up. The
            trade-off is that some symbols render as colour emoji on phones and plain dingbats
            on desktop — same character, different drawing.
          </p>
        </section>

        <section aria-label="The four symbol fonts" className={cardCls}>
          <h2 className="text-xl font-bold text-zinc-100">Wingdings 1, 2, 3 and Webdings</h2>
          <p className={pCls}>
            There is not one Wingdings but a family of four, and the same key means a different
            symbol in each. <strong className="text-zinc-100">Wingdings 1</strong> is the
            original: hands for the capital letters, zodiac signs and shapes for lowercase,
            office items for numbers. <strong className="text-zinc-100">Wingdings 2</strong>{" "}
            leans into stationery, circled numbers and geometric shapes.{" "}
            <strong className="text-zinc-100">Wingdings 3</strong> is mostly arrows in every
            direction plus keyboard keys. <strong className="text-zinc-100">Webdings</strong>,
            the 1997 sibling, is a pictogram set — planes, trains, buildings, weather and media
            controls. If a message refuses to decode, you are probably using the wrong
            family member; try the{" "}
            <Link href="/wingdings-2-translator/" className={linkCls}>Wingdings 2 translator</Link>,{" "}
            <Link href="/wingdings-3-translator/" className={linkCls}>Wingdings 3 translator</Link>{" "}
            or <Link href="/webdings-translator/" className={linkCls}>Webdings translator</Link>,
            or read the <Link href="/webdings-vs-wingdings/" className={linkCls}>Webdings vs Wingdings comparison</Link>.
          </p>
        </section>

        <section aria-label="Wingdings today" className={cardCls}>
          <h2 className="text-xl font-bold text-zinc-100">Wingdings today: Unicode, memes and Gaster</h2>
          <p className={pCls}>
            Wingdings never really went away. It still ships with Microsoft Office, its symbols
            live on as Unicode characters in every phone, and it picked up a famous second life
            in games: in <strong className="text-zinc-100">Undertale</strong>, the hidden
            scientist W.D. Gaster speaks in capital-letter Wingdings — the name itself is a pun
            on &quot;Wing Dings&quot;. Fans decode his lines with tools like our{" "}
            <Link href="/gaster-translator/" className={linkCls}>Gaster translator</Link>, and
            the same trick powers secret messages, puzzle hunts and decorative bios everywhere.
            Curious whether that makes Wingdings a language? We answered that in{" "}
            <Link href="/blog/is-wingdings-a-real-language/" className={linkCls}>Is Wingdings a real language?</Link>{" "}
            And if you want to write it yourself, start with{" "}
            <Link href="/blog/how-to-type-wingdings-on-keyboard/" className={linkCls}>how to type Wingdings on a keyboard</Link>.
          </p>
        </section>

        <RelatedLinks
          links={[
            { href: "/", label: "Wingdings Translator", desc: "Convert English to Wingdings and decode symbols back." },
            { href: "/blog/how-to-type-wingdings-on-keyboard/", label: "How to Type Wingdings on a Keyboard", desc: "Word, Google Docs, character map and phone methods." },
            { href: "/blog/is-wingdings-a-real-language/", label: "Is Wingdings a Real Language?", desc: "Encoding vs language, and the Gaster effect." },
            { href: "/tools/", label: "All Wingdings Tools", desc: "Every free tool on this site in one place." },
          ]}
        />
        <PageFaq items={FAQS} />
      </div>
    </div>
    </>
  );
}
