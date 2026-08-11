"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BlurTextSection } from "@/components/BlurText";
import { JOURNEY_ITEMS } from "@/lib/content";
import { sanitizeHref } from "@/lib/security";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Journey() {
  const { ref, inView } = useInView<HTMLElement>();
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !lineRef.current || !ref.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 70%",
            end: "bottom 40%",
            scrub: true,
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, [ref, reducedMotion]);

  return (
    <section id="experience" ref={ref} className="border-b border-[var(--border)] py-24 md:py-32">
      <div className="section-container">
        <BlurTextSection
          text="MY JOURNEY"
          as="h2"
          className="text-3xl font-semibold tracking-tight md:text-5xl"
          id="experience-heading"
        />

        <div className="relative mt-14 max-w-3xl">
          <div className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-[var(--border)] md:left-[9px]" />
          <div
            ref={lineRef}
            className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-[var(--accent)] md:left-[9px]"
            style={{ transform: inView ? undefined : "scaleY(0)" }}
          />

          <ol className="space-y-12">
            {JOURNEY_ITEMS.map((item, index) => {
              const institutionHref = item.institutionUrl
                ? sanitizeHref(item.institutionUrl)
                : "";

              return (
              <li
                key={`${item.period}-${item.title}`}
                className="relative pl-10 md:pl-12"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(16px)",
                  transition: `all 0.6s ease ${index * 0.12}s`,
                }}
              >
                <span className="absolute left-0 top-1.5 h-4 w-4 border border-[var(--accent)] bg-[var(--background)]" />
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-green)]">
                  {item.period}
                </p>
                <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                  {institutionHref ? (
                    <a
                      href={institutionHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      {item.institution}
                    </a>
                  ) : (
                    item.institution
                  )}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>
              </li>
            );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
