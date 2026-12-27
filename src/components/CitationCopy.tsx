"use client";

import { useState } from "react";

type CitationCopyProps = {
  bibtex: string;
  apa: string;
};

export function CitationCopy({ bibtex, apa }: CitationCopyProps) {
  const [copied, setCopied] = useState<"bibtex" | "apa" | null>(null);

  const handleCopy = async (kind: "bibtex" | "apa", text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
            APA Citation
          </span>
          <button
            type="button"
            onClick={() => handleCopy("apa", apa)}
            className="border border-[var(--border)] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {copied === "apa" ? "Copied ✓" : "Copy APA"}
          </button>
        </div>
        <p className="border border-[var(--border)] bg-[var(--surface)] p-4 text-xs leading-relaxed text-[var(--muted)]">
          {apa}
        </p>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
            BibTeX
          </span>
          <button
            type="button"
            onClick={() => handleCopy("bibtex", bibtex)}
            className="border border-[var(--border)] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {copied === "bibtex" ? "Copied ✓" : "Copy BibTeX"}
          </button>
        </div>
        <pre className="whitespace-pre-wrap break-words border border-[var(--border)] bg-[#05070a] p-4 font-mono text-[11px] leading-relaxed text-[#e2e8f0]">
          <code>{bibtex}</code>
        </pre>
      </div>
    </div>
  );
}
