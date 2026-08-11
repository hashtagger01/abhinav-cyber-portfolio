"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MagneticButton } from "@/components/MagneticButton";
import type { ProjectSlot } from "@/lib/content";
import { cn } from "@/lib/utils";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { sanitizeHref } from "@/lib/security";

interface ProjectModalProps {
  project: ProjectSlot | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const containerRef = useFocusTrap(Boolean(project));
  const safeLink = project?.link ? sanitizeHref(project.link) : "";

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          data-no-click-effect
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
            aria-label="Close project details"
            tabIndex={-1}
          />
          <motion.div
            ref={containerRef}
            className="relative z-10 w-full max-w-2xl border border-[var(--border)] bg-[var(--surface)] p-8 md:p-10"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent-green)]">
                  Project {project.id}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="border border-[var(--border)] px-3 py-1.5 text-xs uppercase tracking-widest text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                aria-label="Close"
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

            <div className="mt-6 flex items-center gap-3">
              <span
                className={cn(
                  "inline-flex border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em]",
                  project.status === "COMPLETED"
                    ? "border-[var(--accent-green)]/40 text-[var(--accent-green)]"
                    : "border-[var(--border)] text-[var(--muted)]",
                )}
              >
                {project.status.replace("_", " ")}
              </span>
            </div>

            <div className="mt-10 flex flex-wrap gap-4 border-t border-[var(--border)] pt-8">
              {safeLink ? (
                <MagneticButton href={safeLink} external variant="primary">
                  {project.linkLabel}
                </MagneticButton>
              ) : (
                <MagneticButton variant="secondary" disabled>
                  Link not available yet
                </MagneticButton>
              )}
              <MagneticButton variant="ghost" onClick={onClose}>
                Dismiss
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
