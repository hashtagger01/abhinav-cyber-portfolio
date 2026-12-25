"use client";

import { useState } from "react";
import { BlurTextSection } from "@/components/BlurText";
import { MagneticButton } from "@/components/MagneticButton";
import { ResumeModal } from "@/components/ResumeModal";
import { RESUME_TRACKS, type ResumeTrack } from "@/lib/content";
import { downloadFile, cn } from "@/lib/utils";
import { useInView } from "@/hooks/useInView";

export function ResumeSection() {
  const { ref, inView } = useInView<HTMLElement>();
  const [selected, setSelected] = useState<ResumeTrack>(RESUME_TRACKS[0]);
  const [open, setOpen] = useState(false);

  return (
    <>
      <section
        id="resume"
        ref={ref}
        className="border-b border-[var(--border)] py-24 md:py-32"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.7s ease",
        }}
      >
        <div className="section-container">
          <BlurTextSection
            text="RESUMES"
            as="h2"
            className="text-3xl font-semibold tracking-tight md:text-5xl"
          />
          <p className="mt-4 max-w-2xl text-[var(--muted)]">
            Role-specific single-page resumes tailored for Cybersecurity, AI/ML &amp; Technical
            Instruction, and Full-Stack Web Development.
          </p>

          <div
            className="mt-8 flex flex-wrap gap-2"
            role="group"
            aria-label="Select resume track"
          >
            {RESUME_TRACKS.map((track) => {
              const active = selected.id === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(track)}
                  className={cn(
                    "min-h-[38px] border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                    active
                      ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--foreground)]"
                      : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)]/50 hover:text-[var(--foreground)]",
                  )}
                >
                  {track.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 border border-[var(--border)] bg-[rgba(255,255,255,0.02)] p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-green)]">
              {selected.label} Track
            </p>
            <h3 className="mt-2 text-lg font-semibold text-[var(--foreground)]">
              {selected.roleTitle}
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)]">{selected.summary}</p>

            <div className="mt-6 flex flex-wrap gap-4">
              <MagneticButton onClick={() => setOpen(true)} variant="primary">
                Preview {selected.label} Resume
              </MagneticButton>
              <MagneticButton
                onClick={() => downloadFile(selected.pdfPath, selected.downloadName)}
                variant="secondary"
              >
                Download PDF
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      <ResumeModal open={open} resume={selected} onClose={() => setOpen(false)} />
    </>
  );
}
