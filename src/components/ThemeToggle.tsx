"use client";

import { cn } from "@/lib/utils";
import { useTheme } from "@/components/ThemeProvider";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolved, toggle } = useTheme();

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "flex h-10 items-center gap-2 border border-[var(--border)] px-3 text-[10px] uppercase tracking-[0.18em] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
        className,
      )}
      aria-label={`Switch to ${resolved === "dark" ? "light" : "dark"} mode`}
    >
      <span aria-hidden="true">{resolved === "dark" ? "☀" : "☾"}</span>
      <span className="hidden sm:inline">{resolved === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
}
