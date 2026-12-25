"use client";

import { motion } from "motion/react";
import { BlurTextSection } from "@/components/BlurText";
import { ReactiveGrid } from "@/components/ReactiveGrid";
import { useInView } from "@/hooks/useInView";

export function About() {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden border-b border-[var(--border)] py-24 md:py-32"
    >
      <ReactiveGrid density={64} opacity={0.25} className="opacity-40" />

      <div className="section-container relative z-10">
        <BlurTextSection
          text="ABOUT ME"
          as="h2"
          className="text-3xl font-semibold tracking-tight md:text-5xl"
          id="about-heading"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_0.8fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="text-lg leading-relaxed text-[var(--muted)] md:text-xl">
              I&apos;m <span className="text-[var(--foreground)]">Abhinav Kumar</span>, a
              Cybersecurity &amp; Systems Developer completing B.Tech CSE (Cybersecurity) at
              Quantum University, Roorkee.
            </p>
            <p className="mt-6 text-base leading-relaxed text-[var(--muted)]">
              My engineering work spans Linux hardening (AppArmor, KSPP kernel configs, eBPF
              syscall telemetry), ML phishing classification, and full-stack Next.js/FastAPI
              applications built with strict AppSec defenses. Previously a Cyber Security Analyst
              intern at Softpool Technologies, I also serve as a part-time AI &amp; Python
              Instructor at SCEF.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Linux Hardening",
                "eBPF & AppArmor",
                "Application Security",
                "SOC & Recon",
                "Python & C/C++",
                "Network Security",
                "Applied AI / ML",
                "Technical Instruction",
              ].map((item) => (
                <li
                  key={item}
                  className="border border-[var(--border)] px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.aside
            className="border border-[var(--border)] bg-[rgba(255,255,255,0.02)] p-6 font-mono text-sm"
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            aria-label="Technical profile"
          >
            <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">
              Profile
            </p>
            <div className="my-4 h-px bg-[var(--border)]" />
            <dl className="space-y-4 text-xs uppercase tracking-[0.16em]">
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">Focus</dt>
                <dd>Cybersecurity</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">Interest</dt>
                <dd>AI / ML</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">Systems</dt>
                <dd>Linux</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">Stack</dt>
                <dd className="text-right">Python / C++ / JS</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">Status</dt>
                <dd className="text-[var(--accent-green)]">Building</dd>
              </div>
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
