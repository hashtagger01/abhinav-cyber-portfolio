"use client";

import { useEffect } from "react";
import { MagneticButton } from "@/components/MagneticButton";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error");
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">
        Runtime Error
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-md text-[var(--muted)]">
        An unexpected error occurred. You can try again or return home.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <MagneticButton onClick={reset} variant="primary">
          Try Again
        </MagneticButton>
        <MagneticButton href="/" variant="secondary">
          Go Home
        </MagneticButton>
      </div>
    </main>
  );
}
