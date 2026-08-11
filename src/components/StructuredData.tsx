import { SOCIAL_LINKS } from "@/lib/content";
import { getSiteUrl, SITE } from "@/lib/site";

export function StructuredData() {
  const siteUrl = getSiteUrl();

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    url: siteUrl,
    jobTitle: SITE.role,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: SITE.university,
    },
    sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin, SOCIAL_LINKS.instagram],
    email: SOCIAL_LINKS.email,
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${SITE.name} Portfolio`,
    url: siteUrl,
    description: SITE.description,
    author: { "@type": "Person", name: SITE.name },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
