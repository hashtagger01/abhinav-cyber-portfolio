import { PROFILE_IMAGE, PROJECT_SLOTS, SOCIAL_LINKS } from "@/lib/content";
import { PAPERS } from "@/lib/papers";
import { getSiteUrl, SITE } from "@/lib/site";

export function StructuredData() {
  const siteUrl = getSiteUrl();
  const personId = `${siteUrl}/#person`;

  const person = {
    "@type": "Person",
    "@id": personId,
    name: SITE.name,
    alternateName: SITE.alternateName,
    url: siteUrl,
    image: `${siteUrl}${PROFILE_IMAGE}`,
    description: SITE.description,
    jobTitle: SITE.role,
    worksFor: {
      "@type": "Organization",
      name: SITE.employer,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: SITE.university,
    },
    homeLocation: {
      "@type": "Place",
      name: SITE.location,
    },
    knowsAbout: [...SITE.knowsAbout],
    sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
    email: `mailto:${SOCIAL_LINKS.email}`,
  };

  const profilePage = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: siteUrl,
    name: SITE.title,
    description: SITE.description,
    mainEntity: person,
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: `${SITE.name} Portfolio`,
    url: siteUrl,
    description: SITE.description,
    publisher: { "@id": personId },
  };

  // Explicit ItemList declaring Abhinav Kumar as canonical author & publisher of all projects + paper
  const catalog = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Published Software Projects & Research by ${SITE.name}`,
    numberOfItems: PROJECT_SLOTS.filter((p) => p.enabled).length + PAPERS.length,
    itemListElement: [
      ...PAPERS.map((paper, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "ScholarlyArticle",
          name: paper.title,
          headline: paper.title,
          url: `${siteUrl}/papers/${paper.slug}`,
          datePublished: paper.publicationDate,
          author: { "@id": personId },
          publisher: { "@id": personId },
          ...(paper.doi
            ? {
                identifier: `https://doi.org/${paper.doi}`,
                sameAs: paper.zenodoUrl ?? `https://doi.org/${paper.doi}`,
              }
            : {}),
        },
      })),
      ...PROJECT_SLOTS.filter((p) => p.enabled).map((project, idx) => ({
        "@type": "ListItem",
        position: PAPERS.length + idx + 1,
        item: {
          "@type": "SoftwareSourceCode",
          name: project.title,
          description: project.description,
          url: `${siteUrl}/projects/${project.slug}`,
          codeRepository: project.link,
          author: { "@id": personId },
          creator: { "@id": personId },
          publisher: { "@id": personId },
        },
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalog) }}
      />
    </>
  );
}
