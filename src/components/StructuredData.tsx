import { PROFILE_IMAGE, SOCIAL_LINKS } from "@/lib/content";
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
    </>
  );
}
