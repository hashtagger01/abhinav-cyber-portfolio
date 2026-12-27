"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { InteractiveScene3D } from "@/components/InteractiveScene3D";
import { MagneticButton } from "@/components/MagneticButton";
import { CASE_STUDIES, type ProjectSlot } from "@/lib/content";
import { getScene3DConfig } from "@/lib/models3d";
import { cn } from "@/lib/utils";
import { sanitizeHref } from "@/lib/security";

interface ProjectModalProps {
  project: ProjectSlot | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const safeLink = project?.link ? sanitizeHref(project.link) : "";
  const safeLiveUrl = project?.liveUrl ? sanitizeHref(project.liveUrl) : "";
  const caseStudy = project ? CASE_STUDIES[project.id] : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Fallback light-dismiss where <dialog closedby="any"> is unsupported
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    const onCloseEvent = () => onClose();

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    dialog.addEventListener("close", onCloseEvent);

    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
      dialog.removeEventListener("close", onCloseEvent);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="project-modal-title"
      data-no-click-effect
      className="m-auto w-[min(calc(100%-2rem),42rem)] border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--foreground)] md:p-10"
    >
      {project && (
        <div>
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent-green)]">
                Project {project.id}
              </p>
              <h2
                id="project-modal-title"
                className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl"
              >
                {project.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[36px] border border-[var(--border)] px-3 py-1.5 text-xs uppercase tracking-widest text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              Close
            </button>
          </div>

          {project.category && (
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              {project.category}
            </p>
          )}

          <p className="text-base leading-relaxed text-[var(--muted)]">{project.description}</p>

          {(() => {
            const sceneCfg = getScene3DConfig(project.id);
            if (sceneCfg) {
              return (
                <div className="mt-5">
                  <InteractiveScene3D
                    config={sceneCfg}
                    eager
                    heightClass="aspect-[16/10]"
                    showInspector
                    allowExpand={false}
                    compact
                  />
                </div>
              );
            }
            if (project.visualImage) {
              return (
                <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden border border-[var(--border)] bg-[#050505]">
                  <Image
                    src={project.visualImage}
                    alt={project.visualAlt ?? project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 620px"
                  />
                </div>
              );
            }
            return null;
          })()}

          {caseStudy && (
            <div className="mt-6 space-y-4 border-t border-[var(--border)] pt-5 text-sm">
              <p className="leading-relaxed text-[var(--muted)]">
                <strong className="text-[var(--foreground)]">Security &amp; Architecture: </strong>
                {caseStudy.securityNotes}
              </p>
              <div className="flex flex-wrap gap-2">
                {caseStudy.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[var(--border)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-5 flex items-center gap-3">
            <span
              className={cn(
                "inline-flex border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em]",
                "border-[var(--accent-green)]/40 text-[var(--accent-green)]",
              )}
            >
              {project.status}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border)] pt-6">
            {safeLink && (
              <MagneticButton href={safeLink} external variant="primary">
                {project.linkLabel}
              </MagneticButton>
            )}
            {safeLiveUrl && (
              <MagneticButton href={safeLiveUrl} external variant="secondary">
                Live Site
              </MagneticButton>
            )}
            <Link
              href={`/projects/${project.slug}`}
              onClick={onClose}
              className="inline-flex min-h-[42px] items-center justify-center border border-[var(--border)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              Full Case Study
            </Link>
          </div>
        </div>
      )}
    </dialog>
  );
}
