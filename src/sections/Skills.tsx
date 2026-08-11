"use client";

import { motion } from "motion/react";
import { BlurTextSection } from "@/components/BlurText";
import { SKILL_CATEGORIES } from "@/lib/content";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

export function Skills() {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section id="skills" ref={ref} className="border-b border-[var(--border)] py-24 md:py-32">
      <div className="section-container">
        <BlurTextSection
          text="SKILLS"
          as="h2"
          className="text-3xl font-semibold tracking-tight md:text-5xl"
          id="skills-heading"
        />
        <p className="mt-4 max-w-2xl text-[var(--muted)]">
          A growing toolkit across security, programming, AI/ML, and engineering tools.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.article
              key={category.title}
              className="group border border-[var(--border)] bg-[rgba(255,255,255,0.015)] p-6 transition duration-500 hover:-translate-y-1 hover:border-[var(--accent)]/40"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
                {category.title}
              </h3>
              <ul className="mt-6 space-y-3">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className={cn(
                      "border-l border-[var(--border)] pl-4 text-sm text-[var(--muted)] transition",
                      "group-hover:border-[var(--accent)]/50 group-hover:text-[var(--foreground)]",
                    )}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
