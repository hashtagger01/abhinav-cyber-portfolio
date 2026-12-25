"use client";

import { BlurTextSection } from "@/components/BlurText";
import { MagneticButton } from "@/components/MagneticButton";
import { SOCIAL_LINKS } from "@/lib/content";
import { useInView } from "@/hooks/useInView";

export function Contact() {
  const { ref, inView } = useInView<HTMLElement>();

  const handleEmail = () => {
    const confirmed = window.confirm(
      `Open your email client to contact ${SOCIAL_LINKS.email}?`,
    );
    if (confirmed) {
      window.location.href = `mailto:${SOCIAL_LINKS.email}?subject=Portfolio%20inquiry`;
    }
  };

  return (
    <section
      id="contact"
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
          text="GET IN TOUCH."
          as="h2"
          className="max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl"
          id="contact-heading"
        />
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
          Open to Cybersecurity, SOC, and Security Engineering internships. Reach out directly via
          email, LinkedIn, or GitHub.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MagneticButton href={SOCIAL_LINKS.github} external variant="secondary">
            GitHub
          </MagneticButton>
          <MagneticButton href={SOCIAL_LINKS.linkedin} external variant="secondary">
            LinkedIn
          </MagneticButton>
          <MagneticButton href={SOCIAL_LINKS.whatsapp} external variant="secondary">
            WhatsApp
          </MagneticButton>
          <MagneticButton onClick={handleEmail} variant="primary">
            Email Me
          </MagneticButton>
        </div>

        <p className="mt-6 text-xs text-[var(--muted)]">
          Direct:{" "}
          <a
            href={SOCIAL_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] hover:underline"
          >
            +91 92898 48947
          </a>
          {" · "}
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="text-[var(--accent)] hover:underline"
          >
            {SOCIAL_LINKS.email}
          </a>
        </p>
      </div>
    </section>
  );
}
