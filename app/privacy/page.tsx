import type { Metadata } from "next";
import { CONTACT_EMAIL, pageOpenGraph, SITE_NAME } from "@/lib/site";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import AnimatedTitle from "@/components/AnimatedTitle";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE_NAME}: conversion runs in your browser, your text and images are never uploaded, and no tracking cookies are set.`,
  alternates: { canonical: "/privacy" },
  openGraph: pageOpenGraph("/privacy"),
};

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy/" }]} />
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-title text-3xl font-extrabold tracking-tight" aria-label="Privacy Policy"><AnimatedTitle text="Privacy Policy" /></h1>
      <p className="mt-2 text-sm text-zinc-400">Last updated: December 2026</p>
      <div className="mt-6 space-y-4 text-zinc-400 leading-relaxed">
        <h2 className="text-xl font-bold text-zinc-100">The short version</h2>
        <p>
          {SITE_NAME} does not collect, store, or transmit the text you convert. All translation
          happens locally in your browser via JavaScript — your input never leaves your device to
          reach our servers, because there is nothing to send it to.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">What we don&apos;t collect</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>No accounts, so no names, emails, or passwords.</li>
          <li>No text you type into the translator, batch converter, or inspector.</li>
          <li>No analytics or tracking scripts are currently installed on this site.</li>
        </ul>
        <h2 className="text-xl font-bold text-zinc-100">Technical logs</h2>
        <p>
          Like any website, our hosting provider may keep standard server logs (such as IP address,
          browser type, and pages requested) for security and reliability. We do not combine these
          logs with any content you convert.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Cookies and local storage</h2>
        <p>
          This site does not set advertising or tracking cookies. Two preferences — your theme
          choice and whether interface sounds are on — are remembered in your browser&apos;s local
          storage so the site opens the way you left it. They never leave your device, contain
          no personal information, and you can clear them at any time in your browser settings.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Images you decode</h2>
        <p>
          Pictures you open in the image translator are processed entirely on your device. They
          are not uploaded, stored, or shared — closing the tab discards them completely.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Children</h2>
        <p>
          The tools are general-audience utilities with no accounts, chat, or user-generated
          content. Because we collect no personal information, there is nothing for a parent or
          guardian to request or delete.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Changes to this policy</h2>
        <p>
          If the site ever adds analytics, advertising, or accounts, this page will be updated
          first and the date above will change. Until then, the short version at the top remains
          the whole story.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Third-party services</h2>
        <p>
          The site is hosted on a cloud platform that serves the pages and may keep the
          standard technical logs described above. Fonts are loaded as part of the page itself.
          We do not embed social-media widgets, advertising networks, or analytics beacons, so
          no third party receives a record of your visit from us beyond the hosting
          provider&apos;s ordinary server logs. If that ever changes — for example, if
          advertising is added to keep the tools free — this policy will name the provider and
          explain any cookies it sets before they are used.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Your rights</h2>
        <p>
          Because we hold no accounts and collect no personal information, there is no profile
          to access, correct, export, or delete. Anything stored on your device — the theme and
          sound preferences in local storage — is under your control in your browser settings.
          If you email us, we keep that correspondence only as long as needed to answer you.
        </p>
        <h2 className="text-xl font-bold text-zinc-100">Contact</h2>
        <p>
          Questions about this policy: <a className="text-indigo-400 underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </div>
    </div>
    </>
  );
}
