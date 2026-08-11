"use client";

import { motion } from "motion/react";
import { BlurTextSection } from "@/components/BlurText";
import { BUILDING_ITEMS } from "@/lib/content";
import { useInView } from "@/hooks/useInView";

export function Building() {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section id="building" ref={ref} className="border-b border-[var(--border)] py-24 md:py-32">
      <div className="section-container">
        <BlurTextSection
          text="CURRENTLY BUILDING"
          as="h2"
          className="text-3xl font-semibold tracking-tight md:text-5xl"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {BUILDING_ITEMS.map((item, index) => (
            <motion.article
              key={item.id}
              className="relative overflow-hidden border border-[var(--border)] bg-[rgba(255,255,255,0.02)] p-6"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-60" />
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent)]">
                {item.id} — {item.label}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                {item.description}
              </p>
              <div className="mt-8 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-1 flex-1 bg-[var(--border)]"
                    style={{
                      opacity: i <= index + 1 ? 1 : 0.35,
                      background:
                        i <= index + 1 ? "var(--accent)" : "var(--border)",
                    }}
                  />
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
