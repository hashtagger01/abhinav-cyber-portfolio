import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Abhinav Kumar's cybersecurity and software engineering portfolio.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="py-28 md:py-36">
      <div className="section-container max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Privacy Policy", href: "/privacy" },
          ]}
        />
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Privacy Policy</h1>
        <div className="prose prose-invert mt-8 space-y-4 text-sm leading-relaxed text-[var(--muted)]">
          <p>
            This portfolio website is operated by {SITE.name}. This page describes what data may
            be collected when you visit.
          </p>
          <h2 className="text-base font-semibold text-[var(--foreground)]">Data collected</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>Theme preference</strong> — stored locally in your browser via localStorage
              so your light/dark choice persists.
            </li>
            <li>
              <strong>Mobile CTA dismissal</strong> — stored in sessionStorage for the current
              browser session only.
            </li>
            {SITE.gaId ? (
              <li>
                <strong>Analytics</strong> — if enabled, Google Analytics may collect usage data
                such as pages visited and approximate location based on IP. See Google&apos;s
                privacy documentation for details.
              </li>
            ) : (
              <li>
                <strong>Analytics</strong> — not currently enabled on this site.
              </li>
            )}
          </ul>
          <h2 className="text-base font-semibold text-[var(--foreground)]">Contact links</h2>
          <p>
            Email and social links open external services (your email client, GitHub, LinkedIn,
            etc.). Those services have their own privacy policies.
          </p>
          <h2 className="text-base font-semibold text-[var(--foreground)]">Updates</h2>
          <p>This policy may be updated if site functionality changes.</p>
        </div>
      </div>
    </main>
  );
}
