"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { MagneticButton } from "@/components/MagneticButton";
import { type ResumeTrack } from "@/lib/content";
import { downloadFile } from "@/lib/utils";

interface ResumeModalProps {
  open: boolean;
  resume: ResumeTrack;
  onClose: () => void;
}

export function ResumeModal({ open, resume, onClose }: ResumeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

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

  const handleDownload = () => {
    downloadFile(resume.pdfPath, resume.downloadName);
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="resume-modal-title"
      data-no-click-effect
      className="m-auto w-[min(calc(100%-2rem),56rem)] border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--foreground)] md:p-8"
    >
      {open && (
        <div>
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent)]">
                {resume.label} Resume Preview
              </p>
              <h2 id="resume-modal-title" className="mt-2 text-xl font-semibold md:text-2xl">
                Abhinav Kumar — {resume.roleTitle}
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

          <div className="mx-auto aspect-[1120/1584] h-[64vh] max-h-[680px] max-w-full overflow-hidden border border-[var(--border)] bg-white p-2">
            <div className="relative h-full w-full">
              <Image
                src={resume.previewImage}
                alt={`Preview of Abhinav Kumar's ${resume.label} resume document`}
                fill
                className="object-contain object-top"
                sizes="(max-width: 768px) 90vw, 520px"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            <MagneticButton onClick={handleDownload} variant="primary">
              Download {resume.label} PDF
            </MagneticButton>
            <MagneticButton onClick={onClose} variant="secondary">
              Close Preview
            </MagneticButton>
          </div>
        </div>
      )}
    </dialog>
  );
}
