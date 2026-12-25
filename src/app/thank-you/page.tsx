import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MagneticButton } from "@/components/MagneticButton";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thanks for reaching out to Abhinav Kumar.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-28 text-center">
      <div className="section-container max-w-xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Thank You", href: "/thank-you" },
          ]}
        />
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--accent-green)]">
          Message received
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">Thank you</h1>
        <p className="mt-4 text-[var(--muted)]">
          If you opened email or WhatsApp, your message should be on its way. I&apos;ll get back
          to you as soon as I can.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <MagneticButton href="/" variant="primary">
            Go Home
          </MagneticButton>
          <MagneticButton href="/#projects" variant="secondary">
            View Projects
          </MagneticButton>
        </div>
        <p className="mt-8 text-xs text-[var(--muted)]">
          <Link href="/#contact" className="text-[var(--accent)] hover:underline">
            Contact again
          </Link>
        </p>
      </div>
    </main>
  );
}
