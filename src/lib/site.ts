/** Resolves the canonical site URL for metadata, sitemap, and structured data */
export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "https://abhinav-cyber-portfolio.vercel.app";
}

/** Central site configuration */
export const SITE = {
  name: "Abhinav Kumar",
  alternateName: "hashtagger01",
  title: "Abhinav Kumar | Cybersecurity & Systems Engineer Portfolio",
  description:
    "Portfolio of Abhinav Kumar, Cybersecurity & Systems Engineer and B.Tech CSE (Cybersecurity) candidate at Quantum University, Roorkee. Building Linux/eBPF hardening, AppSec defenses, ML threat detection, and full-stack Next.js/FastAPI systems.",
  keywords: [
    "Abhinav Kumar",
    "Cybersecurity Engineer",
    "Cybersecurity Portfolio",
    "Application Security",
    "AppSec",
    "SOC Analyst",
    "Linux Hardening",
    "eBPF",
    "AppArmor",
    "ArxOS",
    "ArxOS Linux",
    "ArxOS Alpine Linux",
    "ArxOS technical paper",
    "PhishLens",
    "SOC Log Analyzer",
    "soc-log-analyzer",
    "TriageBoard",
    "Next.js",
    "FastAPI",
    "Quantum University",
    "SCEF",
  ],
  knowsAbout: [
    "Cybersecurity",
    "Linux Kernel Hardening",
    "eBPF Syscall Telemetry",
    "AppArmor Mandatory Access Control",
    "Application Security (AppSec)",
    "SOC Log Analysis & MITRE ATT&CK",
    "Wireshark & Splunk",
    "Python, C, C++ & Bash",
    "Next.js, React & TypeScript",
    "FastAPI & Machine Learning",
  ],
  get url() {
    return getSiteUrl();
  },
  locale: "en_US",
  author: "Abhinav Kumar",
  role: "Cybersecurity & Systems Engineer | AppSec, Linux/eBPF & Full-Stack",
  university: "Quantum University, Roorkee",
  employer: "SCEF Education & Solutions",
  location: "Roorkee, Uttarakhand, India",
  ogImage: "/opengraph-image",
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  googleVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ??
    "Xynx__d8UQ5Ray7yR0YzPaWYFkxE_Uk6tyOzwJSoOFo",
} as const;

export type ThemePreference = "dark" | "light" | "system";

export const THEME_STORAGE_KEY = "abhinav-theme";

export const DEFAULT_THEME: ThemePreference = "system";

/** Validates Google Analytics 4 measurement ID format */
export function isValidGaId(id: string): boolean {
  return /^G-[A-Z0-9]+$/.test(id);
}
