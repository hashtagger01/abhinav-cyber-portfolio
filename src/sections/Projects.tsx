"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { BlurTextSection } from "@/components/BlurText";
import { ProjectModal } from "@/components/ProjectModal";
import { PROJECT_SLOTS, type ProjectSlot } from "@/lib/content";
import { useInView } from "@/hooks/useInView";
import { downloadFile, cn } from "@/lib/utils";

export function Projects() {
  const { ref, inView } = useInView<HTMLElement>();
  const [active, setActive] = useState<ProjectSlot | null>(null);

  const openProject = (project: ProjectSlot) => {
    if (!project.enabled) return;
    downloadFile(project.pdfPath, `${project.title.replace(/\s+/g, "-")}.pdf`);
    setActive(project);
  };

  return (
    <>
      <section id="projects" ref={ref} className="border-b border-[var(--border)] py-24 md:py-32">
        <div className="section-container">
          <BlurTextSection
            text="MY PROJECTS"
            as="h2"
            className="text-3xl font-semibold tracking-tight md:text-5xl"
            id="projects-heading"
          />
          <p className="mt-4 max-w-3xl text-[var(--muted)]">
            Cybersecurity, AI/ML, hardware, and systems work across security, AI, and Linux.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {PROJECT_SLOTS.map((project, index) => (
              <motion.div
                key={project.id}
                className={cn(
                  "group relative min-h-[180px] border p-5 transition duration-500",
                  project.enabled
                    ? "border-[var(--border)] bg-[rgba(255,255,255,0.02)] hover:-translate-y-1 hover:border-[var(--accent)]/40"
                    : "border-dashed border-[var(--border)] bg-transparent opacity-40",
                )}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.04 }}
              >
                {project.enabled ? (
                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    className="h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    aria-label={`Open project ${project.title}`}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent)]">
                      {project.id}
                    </p>
                    <h3 className="mt-3 text-base font-semibold leading-snug">{project.title}</h3>
                    {project.category && (
                      <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
                        {project.category}
                      </p>
                    )}
                    <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[var(--muted)]">
                      {project.description}
                    </p>
                    <Link
                      href={`/projects/${project.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="mt-4 inline-block text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] hover:underline"
                    >
                      Case study
                    </Link>
                  </button>
                ) : (
                  <div aria-hidden="true">
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--muted)]">
                      {project.id}
                    </p>
                    <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--muted)]">
                      Coming soon
                    </p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </>
  );
}
