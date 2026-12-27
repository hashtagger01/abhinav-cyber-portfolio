"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { BlurTextSection } from "@/components/BlurText";
import { InteractiveScene3D } from "@/components/InteractiveScene3D";
import { ReactiveGrid } from "@/components/ReactiveGrid";
import { ProjectModal } from "@/components/ProjectModal";
import { SELECTED_PROJECTS, type ProjectSlot } from "@/lib/content";
import { getScene3DConfig } from "@/lib/models3d";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";
import { sanitizeHref } from "@/lib/security";

export function SelectedProjects() {
  const { ref, inView } = useInView<HTMLElement>();
  const [active, setActive] = useState<ProjectSlot | null>(null);

  return (
    <>
      <section
        id="selected-projects"
        ref={ref}
        className="relative overflow-hidden border-b border-[var(--border)] py-24 md:py-32"
      >
        <ReactiveGrid density={72} opacity={0.2} className="opacity-30" />

        <div className="section-container relative z-10">
          <BlurTextSection
            text="SELECTED PROJECTS"
            as="h2"
            className="text-3xl font-semibold tracking-tight md:text-5xl"
          />
          <p className="mt-4 max-w-2xl text-[var(--muted)]">
            Shipped work across Linux hardening, application security, SOC telemetry, and ML systems.{" "}
            <Link href="/#projects" className="text-[var(--accent)] hover:underline">
              View all projects
            </Link>
            .
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {SELECTED_PROJECTS.map((project, index) => {
              const safeRepo = sanitizeHref(project.link);
              const safeLive = project.liveUrl ? sanitizeHref(project.liveUrl) : "";
              return (
                <motion.article
                  key={project.id}
                  className={cn(
                    "group flex flex-col justify-between border border-[var(--border)] bg-[rgba(255,255,255,0.02)] p-6 transition duration-500",
                    "hover:-translate-y-1 hover:border-[var(--accent)]/40",
                  )}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                >
                  <div>
                    {(() => {
                      const sceneCfg = getScene3DConfig(project.id);
                      if (!sceneCfg) return null;
                      return (
                        <div className="mb-5">
                          <InteractiveScene3D
                            config={sceneCfg}
                            heightClass="aspect-[16/10]"
                            showInspector
                            allowExpand
                            compact
                          />
                        </div>
                      );
                    })()}
                    <div className="flex items-start justify-between gap-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent)]">
                        Project {project.id} · {project.category}
                      </p>
                      <span className="border border-[var(--accent-green)]/30 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--accent-green)]">
                        {project.status}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold tracking-tight">{project.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-4">
                    <button
                      type="button"
                      onClick={() => setActive(project)}
                      className="min-h-[32px] font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      Quick View
                    </button>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex min-h-[32px] items-center font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)] transition hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      Case Study
                    </Link>
                    {safeRepo && (
                      <a
                        href={safeRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[32px] items-center font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)] transition hover:text-[var(--accent-green)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      >
                        GitHub →
                      </a>
                    )}
                    {safeLive && (
                      <a
                        href={safeLive}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[32px] items-center font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-green)] transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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
