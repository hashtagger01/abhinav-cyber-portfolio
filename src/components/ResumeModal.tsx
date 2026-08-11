"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { MagneticButton } from "@/components/MagneticButton";
import { RESUME_CONFIG } from "@/lib/content";
import { downloadFile } from "@/lib/utils";
import { useFocusTrap } from "@/hooks/useFocusTrap";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const containerRef = useFocusTrap(open);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  const handleDownload = () => {
    downloadFile(RESUME_CONFIG.pdfPath, RESUME_CONFIG.downloadName);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          data-no-click-effect
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            onClick={onClose}
            aria-label="Close resume preview"
            tabIndex={-1}
          />
          <motion.div
            ref={containerRef}
            className="relative z-10 w-full max-w-4xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent)]">
                  Resume Preview
                </p>
                <h3 id="resume-modal-title" className="mt-2 text-xl font-semibold md:text-2xl">
                  Abhinav — Resume
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="border border-[var(--border)] px-3 py-1.5 text-xs uppercase tracking-widest text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Close
              </button>
            </div>

            <div className="relative aspect-[3/4] w-full overflow-hidden border border-[var(--border)] bg-black/40 md:aspect-[4/5]">
              <Image
                src={RESUME_CONFIG.previewImage}
                alt="Preview of Abhinav's resume document"
                fill
                className="object-contain object-top"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <MagneticButton onClick={handleDownload} variant="primary">
                Download PDF
              </MagneticButton>
              <MagneticButton onClick={onClose} variant="secondary">
                Close Preview
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
