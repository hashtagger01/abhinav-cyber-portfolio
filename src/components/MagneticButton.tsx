"use client";

import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";
import { sanitizeHref } from "@/lib/security";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  external?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className,
  variant = "primary",
  href,
  onClick,
  disabled = false,
  external = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  useEffect(() => {
    if (reducedMotion) {
      x.set(0);
      y.set(0);
    }
  }, [reducedMotion, x, y]);

  const handleMouseMove = (e: MouseEvent) => {
    if (disabled || reducedMotion) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.18);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.18);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variants = {
    primary:
      "bg-[var(--accent)] text-[var(--background)] border border-[var(--accent)] hover:shadow-[0_0_32px_rgba(77,163,255,0.25)]",
    secondary:
      "bg-transparent text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
    ghost:
      "bg-transparent text-[var(--muted)] border border-transparent hover:text-[var(--foreground)] hover:border-[var(--border)]",
  };

  const baseClass = cn(
    "inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm font-medium text-xs uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:opacity-40 disabled:pointer-events-none",
    variants[variant],
    className,
  );

  const safeHref = href ? sanitizeHref(href) : "";

  const content = (
    <motion.span
      className="relative z-10 flex items-center gap-2"
      style={reducedMotion ? undefined : { x: springX, y: springY }}
      whileHover={disabled || reducedMotion ? undefined : { scale: 1.02 }}
      whileTap={disabled || reducedMotion ? undefined : { scale: 0.98 }}
    >
      {children}
    </motion.span>
  );

  if (safeHref && !disabled) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={safeHref}
        className={baseClass}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      className={baseClass}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
