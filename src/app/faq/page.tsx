import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQ_ITEMS } from "@/lib/content";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Abhinav Kumar's cybersecurity, Linux/eBPF hardening, AI/ML, and full-stack portfolio.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <main className="py-28 md:py-36">
      <div className="section-container max-w-3xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ", href: "/faq" }]} />
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">FAQ</h1>
        <div className="mt-10 space-y-6">
          {FAQ_ITEMS.map((item) => (
            <article key={item.question} className="border border-[var(--border)] p-5">
              <h2 className="text-base font-semibold uppercase tracking-[0.12em]">
                {item.question}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{item.answer}</p>
            </article>
          ))}
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </div>
    </main>
  );
}
