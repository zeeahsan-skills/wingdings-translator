import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, pageOpenGraph, SITE_NAME } from "@/lib/site";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import AnimatedTitle from "@/components/AnimatedTitle";
import PageFaq from "@/components/PageFaq";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE_NAME} — report a wrong symbol mapping, suggest a feature, or ask about Wingdings 1, 2, 3, Webdings and Gaster. We read every message.`,
  alternates: { canonical: "/contact" },
  openGraph: pageOpenGraph("/contact"),
};

const FAQ = [
  {
    q: "I found a symbol that looks wrong. How do I report it?",
    a: "Email us the font variant (Wingdings 1, 2, 3 or Webdings), the exact letter or symbol involved, and what you expected to see. A screenshot helps a lot. Mapping corrections are checked against documented character charts before anything changes, so the more precise the report, the faster it can be verified and fixed.",
  },
  {
    q: "Can I suggest a new feature or another font?",
    a: "Yes — feature ideas are welcome, especially ones that solve a real problem you hit while translating. Tell us what you were trying to do and what got in the way. We cannot build everything, but the most useful suggestions shape what gets added next.",
  },
  {
    q: "Is my text or image uploaded anywhere when I use the translator?",
    a: "No. The translator, the symbol chart and the image decoder all run entirely in your browser. The text you type and the images you open never leave your device, which is also why the tools keep working the moment the page has loaded.",
  },
  {
    q: "How long will it take to get a reply?",
    a: `${SITE_NAME} is a free tool maintained in spare time, so we cannot promise a reply timeline. Every message is read, and mapping corrections are looked at first because they affect everyone who uses the chart.`,
  },
];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact/" }]} />
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-title text-3xl font-extrabold tracking-tight" aria-label="Contact"><AnimatedTitle text="Contact" /></h1>
      <div className="mt-6 space-y-4 text-zinc-400 leading-relaxed">
        <p>
          Found a symbol mapping that looks wrong, hit a bug, or want to suggest a feature?
          We&apos;d like to hear about it — especially mapping corrections, which we verify against
          documented code charts before changing. Questions about Wingdings 1, 2 and 3, Webdings
          or the Gaster translator are welcome too.
        </p>
        <p>
          Email us at{" "}
          <a className="font-semibold text-indigo-400 underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
        <h2 className="pt-2 text-xl font-bold text-zinc-100">What to include</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>The font variant (Wingdings 1, 2, 3 or Webdings).</li>
          <li>The exact text or symbol involved.</li>
          <li>What you expected vs. what you got — screenshots help.</li>
          <li>For feature ideas: what you were trying to do when you needed it.</li>
        </ul>
        <p>
          Just looking for a symbol, or learning how the fonts work? The{" "}
          <Link className="font-semibold text-indigo-400 underline" href="/wingdings-alphabet-chart">
            Wingdings chart
          </Link>{" "}
          lists every character with its key, and the{" "}
          <Link className="font-semibold text-indigo-400 underline" href="/how-to-write-in-wingdings">
            how-to guide
          </Link>{" "}
          explains how to type in Wingdings yourself.
        </p>
        <p className="text-sm text-zinc-400">{SITE_NAME} is a free tool; we read every message but can&apos;t promise a reply timeline.</p>
      </div>
      <div className="mt-10">
        <PageFaq items={FAQ} heading="Before you write" />
      </div>
    </div>
    </>
  );
}
