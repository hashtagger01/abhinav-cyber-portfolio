/** Resolves the canonical site URL for metadata, sitemap, and structured data */
export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "https://abhinav-cyber-portfolio.vercel.app";
}

/** Central site configuration */
export const SITE = {
  name: "Abhinav Kumar",
  title: "Abhinav Kumar | Cybersecurity, Systems & Full-Stack Portfolio",
  description:
    "Portfolio of Abhinav Kumar, Cybersecurity & Systems Engineer and B.Tech CSE (Cybersecurity) candidate at Quantum University. Work across Linux hardening, eBPF telemetry, ML phishing detection, and full-stack AppSec.",
  get url() {
    return getSiteUrl();
  },
  locale: "en_US",
  author: "Abhinav Kumar",
  role: "Cybersecurity & Systems Engineer | B.Tech CSE (Cybersecurity)",
  university: "Quantum University, Roorkee",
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
