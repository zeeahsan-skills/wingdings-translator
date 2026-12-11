import type { Metadata } from "next";
import { CONTACT_EMAIL, pageOpenGraph, SITE_NAME } from "@/lib/site";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import AnimatedTitle from "@/components/AnimatedTitle";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Disclaimer for ${SITE_NAME}: an independent symbol-translator tool, not affiliated with Microsoft or Undertale, with honest accuracy limits.`,
  alternates: { canonical: "/disclaimer" },
  openGraph: pageOpenGraph("/disclaimer"),
};

export default function DisclaimerPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Home", path: "/" }, { name: "Disclaimer", path: "/disclaimer/" }]} />
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-title text-3xl font-extrabold tracking-tight" aria-label="Disclaimer"><AnimatedTitle text="Disclaimer" /></h1>
      <p className="mt-2 text-sm text-zinc-400">Last updated: December 2026</p>
      <div className="mt-6 space-y-4 text-zinc-400 leading-relaxed">
        <h2 className="text-xl font-bold text-zinc-100">Independent tool</h2>
        <p>
          {SITE_NAME} is an independent, fan-made utility. It is not affiliated with, sponsored
          by, or endorsed by Microsoft Corporation. Wingdings and Webdings are trademarks of
          Microsoft; the symbols displayed here are portable Unicode approximations of the
          original glyphs, and their appearance varies by device and app.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Undertale and Gaster</h2>
        <p>
          References to Undertale and W. D. Gaster are for identification and commentary only.
          Undertale is the work of Toby Fox; this site is not affiliated with or endorsed by
          its creator. The Gaster translator simply decodes Wingdings 1 symbols, which anyone
          may do with a character chart.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Accuracy of conversions</h2>
        <p>
          Text conversion follows documented character mappings and is exact for supported
          characters; unsupported characters are reported rather than silently changed. Image
          decoding is a best-effort visual match — blurry, small or decorated images can
          produce errors, which is why decoded text is editable and uncertain symbols are
          counted. Always proofread important messages.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">External links</h2>
        <p>
          Pages on this site may link to external websites for reference. We do not control
          those sites and are not responsible for their content or availability.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Contact</h2>
        <p>
          Questions about this disclaimer: <a className="text-indigo-400 underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </div>
    </div>
    </>
  );
}
