import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { InteractiveScene3D } from "@/components/InteractiveScene3D";
import { MagneticButton } from "@/components/MagneticButton";
import { CASE_STUDIES, PROJECT_SLOTS } from "@/lib/content";
import { getScene3DConfig } from "@/lib/models3d";
import { getSiteUrl, SITE } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };

function findProject(param: string) {
  return PROJECT_SLOTS.find((p) => p.enabled && (p.slug === param || p.id === param));
}

export async function generateStaticParams() {
  return PROJECT_SLOTS.filter((p) => p.enabled).map((p) => ({ id: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = findProject(id);
  const caseStudy = project ? CASE_STUDIES[project.id] : undefined;
  if (!project || !caseStudy) return { title: "Project Not Found" };

  const canonicalPath = `/projects/${project.slug}`;
  const url = `${getSiteUrl()}${canonicalPath}`;

  return {
    title: `${project.title} Case Study`,
    description: project.description,
    keywords: [project.title, project.category, ...caseStudy.technologies, SITE.name],
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: `${project.title} | ${SITE.name}`,
      description: project.description,
      url,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { id } = await params;
  const project = findProject(id);
  const caseStudy = project ? CASE_STUDIES[project.id] : undefined;
  const siteUrl = getSiteUrl();

  if (!project || !caseStudy) notFound();

  const enabledProjects = PROJECT_SLOTS.filter((p) => p.enabled);
  const currentIdx = enabledProjects.findIndex((p) => p.id === project.id);
  const prevProject = currentIdx > 0 ? enabledProjects[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < enabledProjects.length - 1
      ? enabledProjects[currentIdx + 1]
      : null;

  const pageUrl = `${siteUrl}/projects/${project.slug}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${siteUrl}/#projects` },
      { "@type": "ListItem", position: 3, name: project.title, item: pageUrl },
    ],
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    alternateName: project.id === "01" ? ["ArxOS", "ArxOS Linux", "ArxOS v0.1.0"] : undefined,
    description: project.description,
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    codeRepository: project.link,
    programmingLanguage: caseStudy.technologies,
    author: { "@id": `${siteUrl}/#person`, "@type": "Person", name: SITE.name },
    creator: { "@id": `${siteUrl}/#person`, "@type": "Person", name: SITE.name },
    publisher: { "@id": `${siteUrl}/#person`, "@type": "Person", name: SITE.name },
    copyrightHolder: { "@id": `${siteUrl}/#person`, "@type": "Person", name: SITE.name },
    ...(project.id === "01"
      ? {
          license: "https://www.gnu.org/licenses/gpl-3.0.html",
          citation: `${siteUrl}/papers/arxos-architecture-review`,
        }
      : {}),
    keywords: [project.category, ...caseStudy.technologies, SITE.name].join(", "),
  };

  const sections = [
    ["Problem", caseStudy.problem],
    ["Goal", caseStudy.goal],
    ["Approach", caseStudy.approach],
    ["Technologies", caseStudy.technologies.join(", ")],
    ["Security Design", caseStudy.securityNotes],
    ["Implementation", caseStudy.implementation],
    ["Challenges", caseStudy.challenges],
    ["Status / Result", caseStudy.results],
    ["Next Steps", caseStudy.future],
  ] as const;

  return (
    <main className="py-28 md:py-36">
      <div className="section-container max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Projects", href: "/#projects" },
            { label: project.title, href: `/projects/${project.slug}` },
          ]}
        />
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent)]">
          Case Study — Project {project.id} · {project.category}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">{project.title}</h1>
        <p className="mt-4 text-[var(--muted)]">{project.description}</p>

        {(() => {
          const sceneCfg = getScene3DConfig(project.id);
          if (sceneCfg) {
            return (
              <div className="mt-8">
                <InteractiveScene3D
                  config={sceneCfg}
                  eager
                  heightClass="h-[320px] sm:h-[380px]"
                  showInspector
                  allowExpand
                />
              </div>
            );
          }
          if (project.visualImage) {
            return (
              <figure className="mt-8 overflow-hidden border border-[var(--border)] bg-[#050505]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={project.visualImage}
                    alt={project.visualAlt ?? project.title}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 768px"
                  />
                </div>
              </figure>
            );
          }
          return null;
        })()}

        {project.id === "01" && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-[var(--accent-green)]/35 bg-[var(--accent-green)]/5 px-4 py-3">
            <p className="text-xs text-[var(--muted)]">
              <strong className="text-[var(--accent-green)]">Technical Review Preprint:</strong>{" "}
              Read the full architecture &amp; security audit paper (PDF + BibTeX).
            </p>
            <Link
              href="/papers/arxos-architecture-review"
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-green)] hover:underline"
            >
              Read Preprint →
            </Link>
          </div>
        )}

        <dl className="mt-10 space-y-6">
          {sections.map(([label, value]) => (
            <div key={label} className="border-t border-[var(--border)] pt-6">
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                {label}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 flex flex-wrap gap-4">
          <MagneticButton href="/#projects" variant="secondary">
            All Projects
          </MagneticButton>
          {project.link ? (
            <MagneticButton href={project.link} external variant="primary">
              {project.linkLabel}
            </MagneticButton>
          ) : null}
          {project.liveUrl ? (
            <MagneticButton href={project.liveUrl} external variant="secondary">
              Live Demo
            </MagneticButton>
          ) : null}
        </div>

        {(prevProject || nextProject) && (
          <nav
            aria-label="Case study pagination"
            className="mt-12 grid gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
          >
            <div>
              {prevProject && (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="block border border-[var(--border)] p-4 transition hover:border-[var(--accent)]"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                    ← Previous
                  </span>
                  <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
                    {prevProject.title}
                  </p>
                </Link>
              )}
            </div>
            <div className="sm:text-right">
              {nextProject && (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="block border border-[var(--border)] p-4 transition hover:border-[var(--accent)]"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                    Next →
                  </span>
                  <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
                    {nextProject.title}
                  </p>
                </Link>
              )}
            </div>
          </nav>
        )}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
      </div>
    </main>
  );
}
