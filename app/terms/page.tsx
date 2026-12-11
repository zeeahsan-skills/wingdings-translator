import type { Metadata } from "next";
import { CONTACT_EMAIL, pageOpenGraph, SITE_NAME } from "@/lib/site";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import AnimatedTitle from "@/components/AnimatedTitle";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for ${SITE_NAME}: free use of the translator tools, acceptable use, and the limits of our responsibility.`,
  alternates: { canonical: "/terms" },
  openGraph: pageOpenGraph("/terms"),
};

export default function TermsPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Home", path: "/" }, { name: "Terms of Service", path: "/terms/" }]} />
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-title text-3xl font-extrabold tracking-tight" aria-label="Terms of Service"><AnimatedTitle text="Terms of Service" /></h1>
      <p className="mt-2 text-sm text-zinc-400">Last updated: December 2026</p>
      <div className="mt-6 space-y-4 text-zinc-400 leading-relaxed">
        <h2 className="text-xl font-bold text-zinc-100">The service</h2>
        <p>
          {SITE_NAME} provides free online tools that convert text to and from Wingdings,
          Wingdings 2, Wingdings 3 and Webdings symbols, decode symbols from images, and
          reference charts for those symbol sets. The tools run in your browser and are provided
          for personal, educational and commercial use at no charge.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Acceptable use</h2>
        <p>
          You may use the tools and copy the symbols they produce freely. You agree not to use
          the site to break the law, to attempt to disrupt or overload the service, or to
          misrepresent the site as your own. Automated access that degrades the service for
          other visitors may be blocked.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Accuracy</h2>
        <p>
          Symbol mappings are checked against documented character charts, and the image
          decoder reports symbols it is unsure about. Even so, conversions — especially image
          decoding — can contain errors. The tools are provided &ldquo;as is&rdquo;, without
          warranty of any kind, and you should verify important text yourself before relying
          on it.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Trademarks</h2>
        <p>
          Wingdings and Webdings are trademarks of Microsoft Corporation. This is an independent
          tool, not affiliated with or endorsed by Microsoft. Symbols shown on this site are
          portable Unicode approximations of the original font glyphs, not the Microsoft fonts
          themselves.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Limitation of liability</h2>
        <p>
          To the fullest extent permitted by law, {SITE_NAME} is not liable for any loss or
          damage arising from use of, or inability to use, the tools — including messages that
          render incorrectly on a recipient&apos;s device.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Changes</h2>
        <p>
          These terms may be updated as the site evolves. The current version always lives on
          this page, with the date above. Continued use of the site after a change means you
          accept the updated terms.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Your content</h2>
        <p>
          Text and images you process with the tools remain yours. Because conversion happens
          in your browser, we never receive, store, or claim any rights over what you type,
          paste, or upload. Symbols you copy may be used anywhere, including commercially —
          though the underlying font designs remain the property of their respective owners.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Availability</h2>
        <p>
          We aim to keep the tools online and working, but the service is free and provided
          without any guarantee of uptime. Features may be added, changed, or removed as the
          site evolves; the core translators and charts are the priority and are not removed
          lightly.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Governing principles</h2>
        <p>
          These terms are intended to be read plainly and fairly. If any part of them is found
          unenforceable, the rest continues to apply. Nothing here limits rights you have under
          consumer-protection law in your own country.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Feedback and suggestions</h2>
        <p>
          Suggestions sent through the contact page help improve the tools. By sending a
          suggestion you allow us to use the idea without obligation or payment — though
          mapping corrections that make the charts more accurate will always earn our thanks.
          Please do not send confidential information by email; the tools themselves never ask
          for any.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Severability and waiver</h2>
        <p>
          If a court finds any part of these terms invalid, the remaining parts stay in full
          effect. Our not enforcing a provision on one occasion does not waive the right to
          enforce it later. Headings are for convenience only and do not affect interpretation.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Contact</h2>
        <p>
          Questions about these terms: <a className="text-indigo-400 underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </div>
    </div>
    </>
  );
}
