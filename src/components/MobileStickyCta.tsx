"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/MagneticButton";

const DISMISS_KEY = "abhinav-mobile-cta-dismissed";

function getInitialDismissed() {
  if (typeof window === "undefined") return true;
  return sessionStorage.getItem(DISMISS_KEY) === "1";
}

function getInitialVisible() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 767px)").matches && !getInitialDismissed();
}

export function MobileStickyCta() {
  const [visible, setVisible] = useState(getInitialVisible);
  const [dismissed, setDismissed] = useState(getInitialDismissed);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setVisible(mq.matches && !dismissed);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [dismissed]);

  const dismiss = () => {
    sessionStorage.setItem(DISMISS_KEY, "1");
    setDismissed(true);
    setVisible(false);
  };

  if (!visible || dismissed) return null;

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--surface)]/95 p-3 backdrop-blur-md md:hidden",
        "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
      )}
      role="region"
      aria-label="Quick actions"
    >
      <div className="mx-auto flex max-w-lg items-center gap-3">
        <MagneticButton href="#contact" className="flex-1" variant="primary">
          Contact
        </MagneticButton>
        <MagneticButton href="#projects" className="flex-1" variant="secondary">
          Projects
        </MagneticButton>
        <button
          type="button"
          onClick={dismiss}
          className="min-h-11 min-w-11 border border-[var(--border)] px-2 text-xs uppercase tracking-widest text-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          aria-label="Dismiss quick actions"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
