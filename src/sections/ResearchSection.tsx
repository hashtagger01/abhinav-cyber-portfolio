"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { BlurTextSection } from "@/components/BlurText";
import { useInView } from "@/hooks/useInView";
import { PAPERS } from "@/lib/papers";

export function ResearchSection() {
  const { ref, inView } = useInView<HTMLElement>();
  const paper = PAPERS[0];

  return (
    <section
      id="research"
      ref={ref}
      className="border-b border-[var(--border)] py-24 md:py-32"
    >
      <div className="section-container">
        <BlurTextSection
          text="RESEARCH &amp; PREPRINT"
          as="h2"
          className="text-3xl font-semibold tracking-tight md:text-5xl"
          id="research-heading"
        />
        <p className="mt-4 max-w-3xl text-[var(--muted)]">
          Source-level architecture documentation, threat modeling, and candid self-review published openly for peer scrutiny and citation.
        </p>

        <motion.article
          className="mt-10 border border-[var(--border)] bg-[rgba(255,255,255,0.02)] p-6 transition hover:border-[var(--accent)]/40 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-green)]">
              {paper.type} · {paper.version}
            </p>
            <span className="border border-[var(--accent)]/40 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--accent)]">
              {paper.licensePaper} · Open Access
            </span>
          </div>

          <h3 className="mt-4 max-w-4xl text-xl font-semibold leading-snug tracking-tight md:text-2xl">
            <Link
              href={`/papers/${paper.slug}`}
              className="transition hover:text-[var(--accent)]"
            >
              {paper.title}
            </Link>
          </h3>

          <p className="mt-2 font-mono text-[11px] text-[var(--muted)]">
            {paper.authors.join(", ")} · Quantum University, Roorkee · {paper.publicationDate}
          </p>

          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[var(--muted)]">
            {paper.abstract}
          </p>

          <ul className="mt-5 grid gap-2 text-xs text-[var(--muted)] sm:grid-cols-2">
            {paper.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 border border-[var(--border)] bg-[var(--surface)]/50 p-3"
              >
                <span className="mt-0.5 text-[var(--accent-green)]" aria-hidden="true">
                  ■
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-5">
            <Link
              href={`/papers/${paper.slug}`}
              className="inline-flex min-h-[40px] items-center justify-center border border-[var(--accent)] bg-[var(--accent)]/10 px-5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] transition hover:bg-[var(--accent)]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              Read Paper &amp; Cite
            </Link>
            <a
              href={paper.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center justify-center border border-[var(--border)] px-5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground)] transition hover:border-[var(--accent-green)] hover:text-[var(--accent-green)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              Download PDF ↗
            </a>
            <a
              href={paper.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)] transition hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              ArxOS Source (GPLv3) →
            </a>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
