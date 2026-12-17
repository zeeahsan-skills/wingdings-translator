import type { Metadata } from "next";
import Link from "next/link";
import AnimatedTitle from "@/components/AnimatedTitle";
import RelatedLinks from "@/components/RelatedLinks";
import { pageOpenGraph } from "@/lib/site";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Wingdings Blog — Guides, History and Explainers",
  description:
    "Articles about Wingdings: what it is, where it came from, how to type it on a keyboard, and whether it counts as a real language.",
  alternates: { canonical: "/blog" },
  openGraph: pageOpenGraph("/blog"),
};

const POSTS = [
  {
    href: "/blog/what-is-wingdings/",
    label: "What Is Wingdings?",
    desc: "The symbol font explained: its 1990 origins, how the character mapping works, and why it still shows up everywhere from Word documents to Undertale.",
  },
  {
    href: "/blog/how-to-type-wingdings-on-keyboard/",
    label: "How to Type Wingdings on a Keyboard",
    desc: "Type Wingdings in Word, work around Google Docs, use the character map, and copy-paste symbols on your phone — step by step.",
  },
  {
    href: "/blog/is-wingdings-a-real-language/",
    label: "Is Wingdings a Real Language?",
    desc: "Short answer: no. Why people think it is one, what Gaster has to do with it, and the difference between an encoding and a language.",
  },
];

export default function BlogPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog/" }]} />
    <div className="mx-auto max-w-5xl px-4 pb-16">
      <nav aria-label="Breadcrumb" className="pt-6 text-sm text-zinc-400">
        <Link href="/" className="hover:text-indigo-400">Wingdings Translator</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Blog</span>
      </nav>

      <div className="py-8 text-center">
        <h1 className="font-title mx-auto max-w-3xl text-5xl font-extrabold tracking-tight sm:text-6xl" aria-label="Wingdings Blog">
          <AnimatedTitle text="Wingdings Blog" />
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
          Guides and explainers about the world&apos;s most famous symbol font — its history,
          how to type it, and the myths around it.
        </p>
      </div>

      <section aria-label="Articles" className="space-y-4">
        {POSTS.map((p) => (
          <article key={p.href} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm">
            <h2 className="text-xl font-bold text-zinc-100">
              <Link href={p.href} className="hover:text-indigo-400">{p.label}</Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.desc}</p>
            <Link href={p.href} className="mt-3 inline-block text-sm font-semibold text-indigo-400 hover:underline">
              Read the article →
            </Link>
          </article>
        ))}
      </section>

      <RelatedLinks
        links={[
          { href: "/", label: "Wingdings Translator", desc: "Convert English to Wingdings and decode symbols back." },
          { href: "/tools/", label: "All Wingdings Tools", desc: "Every free tool on this site in one place." },
          { href: "/wingdings-alphabet-chart/", label: "Wingdings Alphabet Chart", desc: "Every symbol A-Z with click-to-copy." },
          { href: "/gaster-translator/", label: "Gaster Translator", desc: "Write and decode Gaster's Wingdings lines." },
        ]}
      />
    </div>
    </>
  );
}
