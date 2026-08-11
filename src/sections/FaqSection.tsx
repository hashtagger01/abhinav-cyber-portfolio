"use client";

import { useState } from "react";
import { BlurTextSection } from "@/components/BlurText";
import { FAQ_ITEMS } from "@/lib/content";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function FaqSection() {
  const { ref, inView } = useInView<HTMLElement>();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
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
          text="FAQ"
          as="h2"
          className="text-3xl font-semibold tracking-tight md:text-5xl"
          id="faq-heading"
        />
        <p className="mt-4 max-w-2xl text-[var(--muted)]">
          Common questions about my background and work.{" "}
          <Link href="/faq" className="text-[var(--accent)] underline-offset-4 hover:underline">
            View full FAQ page
          </Link>
        </p>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const open = openIndex === index;
            return (
              <article key={item.question} className="border border-[var(--border)]">
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium uppercase tracking-[0.12em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    aria-expanded={open}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-button-${index}`}
                    onClick={() => setOpenIndex(open ? null : index)}
                  >
                    {item.question}
                    <span aria-hidden="true" className="text-[var(--muted)]">
                      {open ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  className={cn(
                    "overflow-hidden px-5 text-sm leading-relaxed text-[var(--muted)] transition-all",
                    open ? "max-h-48 pb-5" : "max-h-0",
                  )}
                >
                  {item.answer}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
