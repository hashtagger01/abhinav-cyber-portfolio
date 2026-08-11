import Link from "next/link";
import { MagneticButton } from "@/components/MagneticButton";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">
        Error 404
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">System Not Found</h1>
      <p className="mt-4 max-w-md text-[var(--muted)]">
        The page you requested does not exist or may have been moved.
      </p>
      <div className="mt-10">
        <MagneticButton href="/" variant="primary">
          Go Home
        </MagneticButton>
      </div>
      <p className="mt-8 text-xs text-[var(--muted)]">
        Or jump to{" "}
        <Link href="/#projects" className="text-[var(--accent)] hover:underline">
          Projects
        </Link>{" "}
        /{" "}
        <Link href="/#contact" className="text-[var(--accent)] hover:underline">
          Contact
        </Link>
      </p>
    </main>
  );
}
