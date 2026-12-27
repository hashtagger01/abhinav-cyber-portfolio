import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PAPERS } from "@/lib/papers";
import { getSiteUrl, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Research & Technical Preprints",
  description:
    "Open-access technical architecture reviews, systems security audits, and preprints authored by Abhinav Kumar covering ArxOS, Linux hardening, eBPF telemetry, and offline local AI.",
  alternates: { canonical: "/papers" },
  openGraph: {
    title: `Research & Preprints | ${SITE.name}`,
    description:
      "Open-access technical papers and source-level systems reviews by Abhinav Kumar.",
    url: `${getSiteUrl()}/papers`,
    type: "website",
  },
};

export default function PapersIndexPage() {
  const siteUrl = getSiteUrl();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Research & Papers", item: `${siteUrl}/papers` },
    ],
  };

  return (
    <main className="py-28 md:py-36">
      <div className="section-container max-w-4xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Research & Papers", href: "/papers" },
          ]}
        />
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent-green)]">
          Publications &amp; Technical Reviews
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
          Research &amp; Preprints
        </h1>
        <p className="mt-4 max-w-2xl text-[var(--muted)]">
          Long-form architectural specifications, threat-model reviews, and reproducible engineering notes published openly by {SITE.name}.
        </p>

        <div className="mt-10 space-y-6">
          {PAPERS.map((paper) => (
            <article
              key={paper.slug}
              className="border border-[var(--border)] bg-[rgba(255,255,255,0.02)] p-6 transition hover:border-[var(--accent)]/40 md:p-8"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                {paper.type} · {paper.publicationDate}
              </p>
              <h2 className="mt-3 text-xl font-semibold leading-snug tracking-tight md:text-2xl">
                <Link href={`/papers/${paper.slug}`} className="hover:text-[var(--accent)]">
                  {paper.title}
                </Link>
              </h2>
              <p className="mt-2 font-mono text-[11px] text-[var(--muted)]">
                {paper.authors.join(", ")} · {paper.version} · {paper.licensePaper}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">{paper.abstract}</p>
              <div className="mt-6 flex flex-wrap gap-4 border-t border-[var(--border)] pt-4">
                <Link
                  href={`/papers/${paper.slug}`}
                  className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] hover:underline"
                >
                  Open Paper Page →
                </Link>
                <a
                  href={paper.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-green)] hover:underline"
                >
                  Full-Text PDF ↗
                </a>
                <a
                  href={paper.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)] hover:text-[var(--foreground)]"
                >
                  Source Code →
                </a>
              </div>
            </article>
          ))}
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </div>
    </main>
  );
}
