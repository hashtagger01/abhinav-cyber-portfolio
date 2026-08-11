"use client";

import { useState } from "react";
import { BlurTextSection } from "@/components/BlurText";
import { MagneticButton } from "@/components/MagneticButton";
import { ResumeModal } from "@/components/ResumeModal";
import { RESUME_CONFIG } from "@/lib/content";
import { downloadFile } from "@/lib/utils";
import { useInView } from "@/hooks/useInView";

export function ResumeSection() {
  const { ref, inView } = useInView<HTMLElement>();
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    downloadFile(RESUME_CONFIG.pdfPath, RESUME_CONFIG.downloadName);
    setOpen(true);
  };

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
            text="RESUME"
            as="h2"
            className="text-3xl font-semibold tracking-tight md:text-5xl"
          />

          <div className="mt-10 flex flex-wrap gap-4">
            <MagneticButton onClick={handleOpen} variant="primary">
              View Resume
            </MagneticButton>
            <MagneticButton
              onClick={() =>
                downloadFile(RESUME_CONFIG.pdfPath, RESUME_CONFIG.downloadName)
              }
              variant="secondary"
            >
              Download Only
            </MagneticButton>
          </div>
        </div>
      </section>

      <ResumeModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
