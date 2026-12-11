import type { Metadata } from "next";
import Link from "next/link";
import ImageTranslator from "@/components/ImageTranslator";
import AnimatedTitle from "@/components/AnimatedTitle";
import PageFaq from "@/components/PageFaq";
import { pageOpenGraph } from "@/lib/site";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import WebAppJsonLd from "@/components/WebAppJsonLd";

export const metadata: Metadata = {
  title: "Wingdings Image Translator",
  description:
    "Free Wingdings image translator: upload or paste a picture of Wingdings symbols and decode it back to English. Private — decoding happens in your browser.",
  alternates: { canonical: "/wingdings-image-translator" },
  openGraph: pageOpenGraph("/wingdings-image-translator"),
};

const FAQS = [
  {
    q: "Is my image uploaded to a server?",
    a: "No. The decoder runs entirely in your browser — the picture is read on your own device and is never sent to our servers or stored anywhere. You can even go offline after the page loads and it still works.",
  },
  {
    q: "Why can't a normal OCR app read a Wingdings picture?",
    a: "OCR software is trained on ordinary letters and numbers, and Wingdings glyphs are pictures, not letters. This tool works differently: it cuts the image into single symbols and matches each one visually against the Wingdings character chart, then reads off the key that produces it.",
  },
  {
    q: "How accurate is the decoding?",
    a: "Accuracy depends on the picture. Clean screenshots with dark symbols on a plain background decode best. Blurry photos, low contrast or mixed fonts can confuse a few symbols — that is why the decoded text is editable, and the tool tells you how many symbols it was unsure about.",
  },
  {
    q: "Which fonts can it read?",
    a: "Wingdings 1, Wingdings 2, Wingdings 3 and Webdings. Pick the font the picture was written in before uploading — the same picture decodes differently in each font, because every font maps keys to different symbols. Wingdings 1 is selected by default; it is also the font W. D. Gaster's messages use in Undertale.",
  },
  {
    q: "What kind of picture works best?",
    a: "A straight screenshot of symbol text on a plain background, cropped to just the text. Pictures saved with the PNG download button in the main translator, or copied from a document, work well. Avoid tilted photos, shadows and decorative backgrounds.",
  },
  {
    q: "How do I translate Wingdings from an image to text?",
    a: "Upload the image (or paste a screenshot), choose the font it was written in, and the decoder reads the symbols and shows the English text in an editable box. Copy it with one click, or open it in the main translator to keep working with it.",
  },
];

export default function WingdingsImageTranslatorPage() {
  return (
    <>
      <BreadcrumbJsonLd
        trail={[
          { name: "Home", path: "/" },
          { name: "Wingdings Image Translator", path: "/wingdings-image-translator/" },
        ]}
      />
      <WebAppJsonLd
        name="Wingdings Image Translator"
        path="/wingdings-image-translator/"
        description="Free Wingdings image translator: upload a screenshot or photo of Wingdings symbols and decode it back to English, entirely in your browser."
      />
      <div className="mx-auto max-w-5xl px-4 pb-16">
        <nav aria-label="Breadcrumb" className="pt-6 text-sm text-zinc-400">
          <Link href="/" className="hover:text-indigo-400">
            Wingdings Translator
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">Image Translator</span>
        </nav>

        <div className="py-8 text-center">
          <h1
            className="font-title mx-auto max-w-3xl text-5xl font-extrabold tracking-tight sm:text-6xl"
            aria-label="Wingdings Image Translator"
          >
            <AnimatedTitle text="Wingdings Image Translator" />
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
            Got a screenshot or photo full of Wingdings symbols? Upload it here and read the
            hidden English — free, no sign-up, and completely private: the picture never leaves
            your browser.
          </p>
        </div>

        <ImageTranslator />

        <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">What is a Wingdings translator from image?</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            A Wingdings translator from image — also called a Wingdings image decoder — reads the
            symbols inside a picture and turns them back into readable English. People use it to
            decode Wingdings from a screenshot of a game, a meme, a social media post or an old
            document, without looking up every symbol by hand on a chart.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            It works the opposite way to the{" "}
            <Link href="/" className="font-semibold text-indigo-400 hover:underline">
              main translator
            </Link>
            : instead of turning typed text into symbols, it takes a finished picture as input
            and gives you the text back. If you can copy the symbols as text instead of a
            picture, paste them into the main translator — that is always 100% exact.
          </p>
        </section>

        <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">How it works</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-400">
            <li>
              <strong className="text-zinc-200">Pick the font</strong> the picture was written
              in — Wingdings 1 by default, or Wingdings 2, Wingdings 3 and Webdings.
            </li>
            <li>
              <strong className="text-zinc-200">Add the picture</strong> — drag and drop it,
              click to browse, or paste it straight from your clipboard.
            </li>
            <li>
              <strong className="text-zinc-200">Read the message.</strong> The tool splits the
              picture into single symbols and matches each one against the{" "}
              <Link href="/wingdings-alphabet-chart/" className="font-semibold text-indigo-400 hover:underline">
                Wingdings alphabet chart
              </Link>
              , because ordinary OCR is not trained on symbol fonts. The decoded English appears
              in an editable box, with a note about any symbols it was unsure of.
            </li>
          </ol>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            Working the other way? Type text and turn it into symbols with the{" "}
            <Link href="/" className="font-semibold text-indigo-400 hover:underline">
              main translator
            </Link>
            , decode a single mystery symbol in the{" "}
            <Link href="/#symbols" className="font-semibold text-indigo-400 hover:underline">
              symbol reference
            </Link>
            , or read Gaster's Entry 17 on the{" "}
            <Link href="/gaster-translator/" className="font-semibold text-indigo-400 hover:underline">
              Gaster translator
            </Link>{" "}
            page.
          </p>
        </section>

        <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Tips for an accurate decode</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-400">
            <li>Crop the picture to just the symbol text — extra decoration adds noise.</li>
            <li>Dark symbols on a plain, light background read best; very small text may blur.</li>
            <li>One font per picture: if a message mixes fonts, decode it in parts.</li>
            <li>Always glance over the result — a couple of similar-looking symbols can swap.</li>
          </ul>
        </section>

        <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Decode Wingdings from a screenshot</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Most symbol messages people need to read arrive as screenshots — a chat bubble, a
            game dialogue box, a meme, or a photo of a worksheet. That is exactly what this
            Wingdings screenshot translator is built for. Take or save the screenshot, crop it
            to the symbol text, and drop it into the tool above. On a computer you can also
            copy the image and paste it straight in with Ctrl+V; on a phone, use the upload
            button and pick it from your gallery.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Screenshots decode better than photographs because the symbols keep their sharp
            edges and even spacing. If your only copy is a photo of a screen or a printed page,
            shoot it straight-on in good light, fill the frame with the text, and avoid glare —
            the decoder can handle some unevenness, but a clean image always reads more
            accurately than a clever one.
          </p>
        </section>

        <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Reading Gaster messages and game screenshots</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            The most famous Wingdings messages in gaming belong to W. D. Gaster in Undertale,
            whose Entry Number Seventeen and scattered lines are written entirely in Wingdings 1.
            Fans screenshot those moments and decode them to piece together the lore. This tool
            reads those screenshots directly: leave the font on Wingdings 1, upload the capture,
            and the English appears in the result box.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            If you already have the symbols as text — copied from a wiki or a forum post — the{" "}
            <Link href="/gaster-translator/" className="font-semibold text-indigo-400 hover:underline">
              Gaster translator
            </Link>{" "}
            decodes them exactly, with no image step at all. The image decoder is for the
            moments when all you have is the picture: a stream screenshot, a photo of a TV, or
            a message a friend sent as an image so it could not be copied.
          </p>
        </section>

        <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Why normal OCR cannot read Wingdings</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Ordinary OCR (optical character recognition) apps are trained on letters and
            numbers, so a row of Wingdings hands, stars and zodiac signs looks like random
            doodles to them — they return gibberish or nothing at all. Wingdings is not a
            language with its own alphabet shapes; it is a font where each keyboard key draws
            a picture. Reading it back means recognising each picture and knowing which key
            produced it.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            This decoder does that job directly. It separates the picture into individual
            symbols, compares each symbol&apos;s shape against the known glyphs of the font you
            selected, and reads off the matching key. No language model guesses at words — the
            result is a symbol-by-symbol reading, which is why the decoded text stays editable
            and why the tool reports how many symbols it was unsure about instead of hiding
            its uncertainty.
          </p>
        </section>

        <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">What the image decoder can and cannot do</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Honest expectations make for a better decode. Clean, straight screenshots of dark
            symbols on a plain background read well. Lowercase symbol text tends to decode
            especially cleanly. The hard cases are tiny or blurry text, decorative backgrounds,
            tilted photos, and a handful of uppercase symbols whose shapes look similar at
            small sizes — those can occasionally swap for a neighbour.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            That is why the result is never locked: the English lands in an editable box, the
            tool counts the symbols it flagged as uncertain, and one click opens the text in
            the main translator where you can fix a letter and re-encode it to compare. Treat
            the decode as a fast first reading, then glance over it the way you would proofread
            a photocopy. When the exact wording matters and you can get the symbols as text,
            pasting them into the main translator&apos;s decode mode is always exact.
          </p>
        </section>

        <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Private by design — your picture never leaves your device</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Many online image tools upload your picture to a server to process it. This one
            does not. The decoding runs entirely in your browser, on your own device: the image
            is never uploaded, stored, or seen by anyone else. That matters when the screenshot
            contains a private conversation, a username, or anything else you would rather not
            hand to a stranger&apos;s server.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            It also means the tool is fast and free to use as often as you like — no account,
            no watermark, no daily limit. Once the page has loaded, it even keeps working if
            your connection drops.
          </p>
        </section>

        <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-100">Image decode or type it out — which is better?</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            If the symbols are selectable text, typing or pasting them into the{" "}
            <Link href="/" className="font-semibold text-indigo-400 hover:underline">
              main Wingdings translator
            </Link>{" "}
            and pressing Swap is the exact route — every character is known, so nothing can be
            misread. The image decoder earns its place when the text is trapped in a picture:
            screenshots, memes, game captures, scanned worksheets, or photos of a screen.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            For a single mystery symbol, the{" "}
            <Link href="/wingdings-alphabet-chart/" className="font-semibold text-indigo-400 hover:underline">
              Wingdings alphabet chart
            </Link>{" "}
            is faster than any upload — search or scroll to the symbol and read its key. And if
            you want to write your own symbol message to send back, the{" "}
            <Link href="/how-to-write-in-wingdings/" className="font-semibold text-indigo-400 hover:underline">
              how-to guide
            </Link>{" "}
            explains how to type in Wingdings in Word, Google Docs and on your phone.
          </p>
        </section>

        <div className="mt-14">
          <PageFaq items={FAQS} />
        </div>
      </div>
    </>
  );
}
