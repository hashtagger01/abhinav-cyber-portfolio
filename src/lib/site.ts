/** Resolves the canonical site URL for metadata, sitemap, and structured data */
export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

/** Central site configuration */
export const SITE = {
  name: "Abhinav",
  title: "Abhinav | Cybersecurity Portfolio",
  description:
    "Portfolio of Abhinav, B.Tech Cybersecurity student at Quantum University. Projects in security, AI/ML, Linux, and systems programming.",
  get url() {
    return getSiteUrl();
  },
  locale: "en_US",
  author: "Abhinav",
  role: "B.Tech Cybersecurity Student",
  university: "Quantum University",
  ogImage: "/opengraph-image",
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
} as const;

export type ThemePreference = "dark" | "light" | "system";

export const THEME_STORAGE_KEY = "abhinav-theme";

export const DEFAULT_THEME: ThemePreference = "system";

/** Validates Google Analytics 4 measurement ID format */
export function isValidGaId(id: string): boolean {
  return /^G-[A-Z0-9]+$/.test(id);
}
