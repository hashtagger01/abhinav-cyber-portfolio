"use client";

import type { MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROFILE_IMAGE, SOCIAL_LINKS } from "@/lib/content";

export function Footer() {
  const handleEmail = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const confirmed = window.confirm(
      `Open your email client to contact ${SOCIAL_LINKS.email}?`,
    );
    if (confirmed) {
      window.location.href = `mailto:${SOCIAL_LINKS.email}`;
    }
  };

  return (
    <footer className="py-16 md:py-20">
      <div className="section-container">
        <div className="grid gap-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-16">
          <div className="relative mx-auto h-36 w-36 overflow-hidden rounded-full border border-[var(--border)] p-1 lg:mx-0">
            <div className="relative h-full w-full overflow-hidden rounded-full">
              <Image
                src={PROFILE_IMAGE}
                alt="Portrait of Abhinav, cybersecurity student"
                fill
                className="object-cover object-top"
                sizes="144px"
              />
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em]">
              Abhinav // Cybersecurity
            </p>
            <p className="mt-3 text-sm text-[var(--muted)]">
              Building • Learning • Securing
            </p>

            <div className="mt-6 flex flex-wrap gap-5 text-xs uppercase tracking-[0.16em]">
              <Link href="/#about" className="text-[var(--muted)] transition hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">About</Link>
              <Link href="/#projects" className="text-[var(--muted)] transition hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">Projects</Link>
              <a href="/faq" className="text-[var(--muted)] transition hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">FAQ</a>
              <a href="/privacy" className="text-[var(--muted)] transition hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">Privacy</a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--muted)] transition hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                GitHub
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--muted)] transition hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                LinkedIn
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--muted)] transition hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Instagram
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--muted)] transition hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                onClick={handleEmail}
                className="text-[var(--muted)] transition hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Email
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[var(--border)] pt-8 text-xs text-[var(--muted)] md:flex-row md:items-center md:justify-between">
          <p>© 2026 Abhinav. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.14em]">
            Created by abhinav with love
          </p>
        </div>
      </div>
    </footer>
  );
}
