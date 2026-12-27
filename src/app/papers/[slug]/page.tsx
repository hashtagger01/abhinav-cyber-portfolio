import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CitationCopy } from "@/components/CitationCopy";
import { InteractiveScene3D } from "@/components/InteractiveScene3D";
import { MagneticButton } from "@/components/MagneticButton";
import { SCENE_3D_CONFIGS } from "@/lib/models3d";
import { getPaperBySlug, PAPERS } from "@/lib/papers";
import { getSiteUrl, SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return PAPERS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const paper = getPaperBySlug(slug);
  if (!paper) return { title: "Paper Not Found" };

  const siteUrl = getSiteUrl();
  const canonicalPath = `/papers/${paper.slug}`;
  const pageUrl = `${siteUrl}${canonicalPath}`;
  const pdfUrl = `${siteUrl}${paper.pdfPath}`;

  return {
    title: paper.shortTitle,
    description: paper.abstract.slice(0, 260),
    keywords: [...paper.keywords, SITE.name],
    authors: paper.authors.map((name) => ({ name, url: siteUrl })),
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: paper.title,
      description: paper.abstract.slice(0, 260),
      url: pageUrl,
      type: "article",
      publishedTime: paper.publicationDate,
      authors: paper.authors,
    },
    // Highwire Press meta tags for Google Scholar & academic crawler indexing
    other: {
      citation_title: paper.title,
      citation_author: paper.authorsCitationFormat,
      citation_publication_date: paper.publicationDateSlash,
      citation_online_date: paper.publicationDateSlash,
      citation_pdf_url: pdfUrl,
      citation_abstract_html_url: pageUrl,
      citation_technical_report_institution: "Quantum University, Roorkee",
      citation_keywords: paper.keywords.join("; "),
      citation_language: "en",
      ...(paper.doi ? { citation_doi: paper.doi } : {}),
    },
  };
}

export default async function PaperDetailPage({ params }: Props) {
  const { slug } = await params;
  const paper = getPaperBySlug(slug);
  if (!paper) notFound();

  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/papers/${paper.slug}`;
  const pdfUrl = `${siteUrl}${paper.pdfPath}`;

  const scholarlySchema = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    "@id": `${pageUrl}#article`,
    headline: paper.title,
    name: paper.title,
    description: paper.abstract,
    abstract: paper.abstract,
    author: {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: SITE.name,
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: SITE.university,
      },
      url: siteUrl,
    },
    publisher: {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: SITE.name,
      url: siteUrl,
    },
    datePublished: paper.publicationDate,
    dateModified: paper.publicationDate,
    inLanguage: "en",
    keywords: paper.keywords.join(", "),
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    license: "https://creativecommons.org/licenses/by/4.0/",
    encoding: {
      "@type": "MediaObject",
      contentUrl: pdfUrl,
      encodingFormat: "application/pdf",
    },
    about: {
      "@type": "SoftwareSourceCode",
      name: "ArxOS: Hardened Alpine Linux",
      codeRepository: paper.repoUrl,
      url: `${siteUrl}/projects/arxos-hardened-linux`,
    },
    ...(paper.doi ? { identifier: `https://doi.org/${paper.doi}` } : {}),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Research", item: `${siteUrl}/papers` },
      { "@type": "ListItem", position: 3, name: paper.shortTitle, item: pageUrl },
    ],
  };

  return (
    <main className="py-28 md:py-36">
      <div className="section-container max-w-4xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Research & Papers", href: "/papers" },
            { label: paper.shortTitle, href: `/papers/${paper.slug}` },
          ]}
        />

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-green)]">
            {paper.type} · {paper.version}
          </span>
          <span className="border border-[var(--accent)]/40 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--accent)]">
            Paper: {paper.licensePaper}
          </span>
          <span className="border border-[var(--border)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
            Code: {paper.licenseCode}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-semibold leading-tight tracking-tight md:text-4xl">
          {paper.title}
        </h1>
        <p className="mt-3 text-sm text-[var(--muted)]">
          <strong className="text-[var(--foreground)]">{paper.authors.join(", ")}</strong> —{" "}
          {paper.affiliation}
        </p>
        <p className="mt-1 font-mono text-[11px] text-[var(--muted)]">
          Published: {paper.publicationDate}
          {paper.doi ? ` · DOI: ${paper.doi}` : ""}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <MagneticButton href={paper.pdfPath} external variant="primary">
            Read / Download PDF
          </MagneticButton>
          <MagneticButton href={paper.repoUrl} external variant="secondary">
            GitHub Repository
          </MagneticButton>
          <Link
            href="/projects/arxos-hardened-linux"
            className="inline-flex min-h-[42px] items-center justify-center border border-[var(--border)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            ArxOS Case Study
          </Link>
        </div>

        <section className="mt-10 border border-[var(--border)] bg-[var(--surface)]/70 p-6">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">
            Abstract
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{paper.abstract}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {paper.keywords.map((kw) => (
              <span
                key={kw}
                className="border border-[var(--border)] px-2.5 py-1 font-mono text-[10px] text-[var(--muted)]"
              >
                {kw}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-green)]">
            Interactive 3D System Architecture (Companion Figure)
          </h2>
          <p className="mt-2 text-xs text-[var(--muted)]">
            Drag to rotate, scroll to zoom, toggle Explode to separate kernel/MAC/AI layers, or click subsystem tags to inspect.
          </p>
          <div className="mt-4">
            <InteractiveScene3D
              config={SCENE_3D_CONFIGS["01"]}
              eager
              heightClass="h-[340px] sm:h-[400px]"
              showInspector
              allowExpand
            />
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">
            Key Technical Findings &amp; Self-Audit
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {paper.keyFindings.map((item) => (
              <div
                key={item.heading}
                className="border border-[var(--border)] bg-[rgba(255,255,255,0.02)] p-5"
              >
                <h3 className="text-sm font-semibold">{item.heading}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">
              Inline Full-Text PDF Preview
            </h2>
            <a
              href={paper.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-green)] hover:underline"
            >
              Open Full PDF ↗
            </a>
          </div>
          <div className="overflow-hidden border border-[var(--border)] bg-[#111]">
            <iframe
              src={paper.pdfPath}
              title={paper.title}
              className="h-[680px] w-full border-0 bg-white"
            />
          </div>
        </section>

        <section className="mt-12 border-t border-[var(--border)] pt-10">
          <h2 className="mb-5 text-lg font-semibold tracking-tight">Cite This Preprint</h2>
          <CitationCopy bibtex={paper.bibtex} apa={paper.apa} />
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(scholarlySchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </div>
    </main>
  );
}
