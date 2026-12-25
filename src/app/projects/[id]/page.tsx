import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MagneticButton } from "@/components/MagneticButton";
import { CASE_STUDIES, PROJECT_SLOTS } from "@/lib/content";
import { getSiteUrl, SITE } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return PROJECT_SLOTS.filter((p) => p.enabled).map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECT_SLOTS.find((p) => p.id === id);
  if (!project?.enabled) return { title: "Project Not Found" };

  const url = `${getSiteUrl()}/projects/${project.id}`;

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title: `${project.title} | ${SITE.name}`,
      description: project.description,
      url,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { id } = await params;
  const project = PROJECT_SLOTS.find((p) => p.id === id);
  const caseStudy = CASE_STUDIES[id];
  const siteUrl = getSiteUrl();

  if (!project?.enabled || !caseStudy) notFound();

  const pageUrl = `${siteUrl}/projects/${project.id}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${siteUrl}/#projects` },
      { "@type": "ListItem", position: 3, name: project.title, item: pageUrl },
    ],
  };

  const creativeWorkSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: pageUrl,
    author: { "@type": "Person", name: SITE.name },
    keywords: caseStudy.technologies.join(", "),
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
            { label: project.title, href: `/projects/${project.id}` },
          ]}
        />
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent)]">
          Case Study — Project {project.id}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">{project.title}</h1>
        <p className="mt-4 text-[var(--muted)]">{project.description}</p>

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
        </div>

        <p className="mt-8 text-xs text-[var(--muted)]">
          Return to{" "}
          <Link href="/#contact" className="text-[var(--accent)] hover:underline">
            contact
          </Link>
          .
        </p>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkSchema) }}
        />
      </div>
    </main>
  );
}
