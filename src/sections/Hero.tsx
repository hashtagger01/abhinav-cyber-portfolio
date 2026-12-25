"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { BlurText } from "@/components/BlurText";
import { MagneticButton } from "@/components/MagneticButton";
import { ReactiveGrid } from "@/components/ReactiveGrid";
import { WaveArcs } from "@/components/WaveArcs";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [loaded, setLoaded] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setTimeout(() => setLoaded(true), 120);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-[var(--border)]"
    >
      <div className="absolute inset-0 bg-[var(--background)]" />
      <WaveArcs intensity={0.9} />
      <ReactiveGrid density={56} opacity={0.5} className="opacity-60 md:opacity-80" />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[var(--hero-gradient)] to-[var(--background)]" />

      <div className="section-container relative z-10 py-28 md:py-36">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <motion.p
              className="label-text mb-6 text-[var(--accent-green)]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 12 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Cybersecurity &amp; Systems // Python · C · Linux
            </motion.p>

            <BlurText
              as="h1"
              text="HARDENED SYSTEMS. PRACTICAL SECURITY."
              inView={loaded}
              className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl"
            />

            <motion.p
              className="mt-8 max-w-2xl text-base leading-relaxed text-[var(--muted)] md:text-lg"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 16 }}
              transition={{ duration: 0.7, delay: 0.45 }}
            >
              I build hardened Linux tooling, application security defenses, ML threat detectors,
              and full-stack web systems, and teach Python and AI fundamentals part-time at SCEF.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 16 }}
              transition={{ duration: 0.7, delay: 0.65 }}
            >
              <MagneticButton href="#projects" variant="primary">
                View My Work
              </MagneticButton>
              <MagneticButton href="#contact" variant="secondary">
                Contact Me
              </MagneticButton>
            </motion.div>

            <motion.p
              className="mt-14 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: loaded ? 1 : 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              Open to Cybersecurity, SOC, and Security Engineering internships
            </motion.p>
          </div>

          <motion.figure
            className="relative overflow-hidden border border-[var(--border)] bg-[#050505]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 20 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/visuals/arxos-kernel-stack.webp"
                alt="3D architectural model of ArxOS layered KSPP kernel, AppArmor rings, and eBPF syscall telemetry core"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />
            </div>
            <figcaption className="flex items-center justify-between border-t border-white/10 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9ca3af]">
              <span>ArxOS // Kernel &amp; eBPF</span>
              <span className="text-[var(--accent-green)]">Blender Cycles</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
