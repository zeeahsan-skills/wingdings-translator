import Link from "next/link";

export interface RelatedLink {
  href: string;
  label: string;
  desc: string;
}

/**
 * "Keep exploring" internal-link block. Every tool/guide page links to the
 * sibling pages a visitor is most likely to need next, with keyword-rich
 * anchor text, so link equity and readers both flow across the cluster.
 */
export default function RelatedLinks({
  title = "Keep exploring",
  links,
}: {
  title?: string;
  links: RelatedLink[];
}) {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="block h-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-indigo-400/50 hover:bg-white/[0.06]"
            >
              <span className="font-semibold text-indigo-300">{l.label}</span>
              <span className="mt-1 block text-sm leading-relaxed text-slate-400">
                {l.desc}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
