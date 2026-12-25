"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { BlurTextSection } from "@/components/BlurText";
import {
  CERTIFICATES,
  type CertificateCategory,
} from "@/lib/content";
import { useInView } from "@/hooks/useInView";
import { sanitizeHref } from "@/lib/security";
import { cn } from "@/lib/utils";

type FilterOption = "All" | CertificateCategory;

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Cybersecurity",
  "Containers & DevOps",
  "Software Dev",
  "AI & Tooling",
];

export function Certifications() {
  const { ref, inView } = useInView<HTMLElement>();
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filtered =
    activeFilter === "All"
      ? CERTIFICATES
      : CERTIFICATES.filter((cert) => cert.category === activeFilter);

  const countFor = (option: FilterOption) =>
    option === "All"
      ? CERTIFICATES.length
      : CERTIFICATES.filter((cert) => cert.category === option).length;

  return (
    <section
      id="certifications"
      ref={ref}
      className="border-b border-[var(--border)] py-24 md:py-32"
    >
      <div className="section-container">
        <BlurTextSection
          text="CERTIFICATIONS"
          as="h2"
          className="text-3xl font-semibold tracking-tight md:text-5xl"
          id="certifications-heading"
        />
        <p className="mt-4 max-w-2xl text-[var(--muted)]">
          Verified {CERTIFICATES.length} industry licenses and certifications across cybersecurity,
          containers, software engineering, and developer tooling.
        </p>

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter certifications by track"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(option)}
                className={cn(
                  "min-h-[36px] border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                  active
                    ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--foreground)]"
                    : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)]/50 hover:text-[var(--foreground)]",
                )}
              >
                {option} ({countFor(option)})
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert, index) => {
            const safeUrl = sanitizeHref(cert.verifyUrl);
            const isSecurity = cert.category === "Cybersecurity";

            return (
              <motion.article
                key={cert.id}
                className="flex flex-col justify-between border border-[var(--border)] bg-[rgba(255,255,255,0.02)] p-5 transition duration-300 hover:border-[var(--accent)]/40"
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.3) }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "font-mono text-[10px] uppercase tracking-[0.16em]",
                        isSecurity ? "text-[var(--accent-green)]" : "text-[var(--accent)]",
                      )}
                    >
                      {cert.category}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                      {cert.issued}
                    </span>
                  </div>

                  <h3 className="mt-3 text-sm font-semibold leading-snug text-[var(--foreground)]">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[var(--muted)]">{cert.issuer}</p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
                  <span
                    className="truncate font-mono text-[10px] text-[var(--muted)]"
                    title={cert.credentialId}
                  >
                    ID: {cert.credentialId.slice(0, 12)}…
                  </span>
                  {safeUrl && (
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify credential for ${cert.title}`}
                      className="inline-flex min-h-[32px] shrink-0 items-center font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      Verify →
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
