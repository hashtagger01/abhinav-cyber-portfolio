"use client";

import Link from "next/link";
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
          text="LET'S BUILD SOMETHING SECURE."
          as="h2"
          className="max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl"
          id="contact-heading"
        />
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
          Interested in cybersecurity, AI, systems, or technical projects? Reach out via the
          links below. I typically respond as soon as possible.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <MagneticButton href={SOCIAL_LINKS.github} external variant="secondary">
            GitHub
          </MagneticButton>
          <MagneticButton href={SOCIAL_LINKS.linkedin} external variant="secondary">
            LinkedIn
          </MagneticButton>
          <MagneticButton href={SOCIAL_LINKS.instagram} external variant="secondary">
            Instagram
          </MagneticButton>
          <MagneticButton href={SOCIAL_LINKS.whatsapp} external variant="secondary">
            WhatsApp
          </MagneticButton>
          <MagneticButton onClick={handleEmail} variant="primary">
            Email Me
          </MagneticButton>
        </div>

        <p className="mt-6 text-xs text-[var(--muted)]">
          WhatsApp:{" "}
          <a
            href={SOCIAL_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] hover:underline"
          >
            +91 92898 48947
          </a>
          {" · "}
          <Link href="/thank-you" className="text-[var(--accent)] hover:underline">
            After contacting
          </Link>
        </p>
      </div>
    </section>
  );
}
