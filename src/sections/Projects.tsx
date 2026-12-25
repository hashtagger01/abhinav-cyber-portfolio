"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { BlurTextSection } from "@/components/BlurText";
import { ProjectModal } from "@/components/ProjectModal";
import { PROJECT_SLOTS, type ProjectSlot } from "@/lib/content";
import { useInView } from "@/hooks/useInView";
import { sanitizeHref } from "@/lib/security";

export function Projects() {
  const { ref, inView } = useInView<HTMLElement>();
  const [active, setActive] = useState<ProjectSlot | null>(null);

  return (
    <>
      <section id="projects" ref={ref} className="border-b border-[var(--border)] py-24 md:py-32">
        <div className="section-container">
          <BlurTextSection
            text="ALL PROJECTS"
            as="h2"
            className="text-3xl font-semibold tracking-tight md:text-5xl"
            id="projects-heading"
          />
          <p className="mt-4 max-w-3xl text-[var(--muted)]">
            Public repositories spanning Linux hardening, web security, Python tooling, and ML pipelines.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PROJECT_SLOTS.filter((p) => p.enabled).map((project, index) => {
              const safeRepo = sanitizeHref(project.link);
              const safeLive = project.liveUrl ? sanitizeHref(project.liveUrl) : "";
              return (
                <motion.article
                  key={project.id}
                  className="group flex flex-col justify-between border border-[var(--border)] bg-[rgba(255,255,255,0.02)] p-6 transition duration-500 hover:-translate-y-1 hover:border-[var(--accent)]/40"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent)]">
                        {project.id}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
                        {project.category}
                      </p>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold leading-snug">{project.title}</h3>
                    <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-4">
                    <button
                      type="button"
                      onClick={() => setActive(project)}
                      className="min-h-[32px] font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      Details
                    </button>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex min-h-[32px] items-center font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      Case Study
                    </Link>
                    {safeRepo && (
                      <a
                        href={safeRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[32px] items-center font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)] hover:text-[var(--accent-green)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      >
                        GitHub →
                      </a>
                    )}
                    {safeLive && (
                      <a
                        href={safeLive}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[32px] items-center font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-green)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      >
                        Live →
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </>
  );
}
