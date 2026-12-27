export type PaperItem = {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  authors: string[];
  /** Highwire Press Last, First format for Google Scholar */
  authorsCitationFormat: string[];
  affiliation: string;
  publicationDate: string; // YYYY-MM-DD
  publicationDateSlash: string; // YYYY/MM/DD for Highwire citation_publication_date
  version: string;
  type: "Technical Preprint & Architecture Review";
  pdfPath: string;
  repoUrl: string;
  /** Populate once minted on OSF Preprints / Zenodo */
  doi?: string;
  osfUrl?: string;
  zenodoUrl?: string;
  licenseCode: string;
  licensePaper: string;
  keywords: string[];
  abstract: string;
  highlights: string[];
  keyFindings: Array<{ heading: string; detail: string }>;
  bibtex: string;
  apa: string;
};

export const PAPERS: PaperItem[] = [
  {
    slug: "arxos-architecture-review",
    title:
      "ArxOS: Architecture, Security Hardening Review, and Offline AI Subsystem Design of a Minimal Alpine-Based Linux Distribution",
    shortTitle: "ArxOS Architecture & Security Review",
    subtitle: "Technical Preprint & Source-Level Systems Audit (v0.1.0 \"Genesis\")",
    authors: ["Abhinav Kumar"],
    authorsCitationFormat: ["Kumar, Abhinav"],
    affiliation:
      "Department of Computer Science & Engineering (Cybersecurity), Quantum University, Roorkee, Uttarakhand, India",
    publicationDate: "2026-12-27",
    publicationDateSlash: "2026/12/27",
    version: "v0.1.0 Preprint",
    type: "Technical Preprint & Architecture Review",
    pdfPath: "/papers/arxos-technical-review-paper.pdf",
    repoUrl: "https://github.com/hashtagger01/arxos",
    licenseCode: "GPLv3",
    licensePaper: "CC BY 4.0",
    keywords: [
      "ArxOS",
      "ArxOS Linux",
      "Alpine Linux",
      "musl libc",
      "OpenRC",
      "KSPP",
      "Linux kernel hardening",
      "AppArmor",
      "eBPF syscall telemetry",
      "offline LLM runtime",
      "Unix domain socket IPC",
      "MITRE ATT&CK",
    ],
    abstract:
      "General-purpose desktop Linux distributions ship expansive default attack surfaces while emerging AI-enabled operating environments often rely on cloud-hosted APIs or expose unauthenticated local HTTP inference ports. This technical preprint presents an engineering architecture specification and candid source-level security review of ArxOS v0.1.0, a custom x86_64 Linux distribution built atop Alpine Linux 3.21 (musl libc, BusyBox, OpenRC). ArxOS integrates compile-time Kernel Self-Protection Project (KSPP) flags, runtime sysctl restrictions, four AppArmor Mandatory Access Control profiles, a BTF-independent eBPF syscall monitor over a 256 KB ring buffer, and an offline local LLM runtime (Qwen2.5-0.5B-Instruct via llama-server) mediated by an OpenRC-managed Unix domain socket daemon. It further documents integration into soc-log-analyzer (13 MITRE ATT&CK rules), TriageBoard (AppSec remediation tracking), and PhishLens (static zero-fetch URL classification), alongside an honest audit of IPC permission boundaries, incomplete eBPF socket decoding, build-pipeline divergence, and unbenchmarked performance targets.",
    highlights: [
      "Full KSPP compile-time & sysctl runtime hardening matrix mapped directly to repository artifacts.",
      "BTF-independent single-source C eBPF monitor capturing execve, connect, and sensitive openat events.",
      "End-to-end defensive telemetry pipeline: ArxOS -> soc-log-analyzer -> TriageBoard.",
      "Transparent self-audit documenting socket mode 0o666, loopback relay risks, and empirical evaluation roadmap.",
    ],
    keyFindings: [
      {
        heading: "Hybrid OverlayFS Live Pipeline",
        detail:
          "Combines BIOS (ISOLINUX 6.04) and UEFI (GRUB El Torito) boot over an XZ-compressed read-only SquashFS paired with a RAM tmpfs upper layer, bundling ld-musl dynamic loader dependencies cleanly inside initramfs.",
      },
      {
        heading: "Defense-in-Depth Control Stack",
        detail:
          "Enforces STACKPROTECTOR_STRONG, KASLR, module signing (SHA-512), KFENCE, UBSAN, kptr_restrict=2, yama.ptrace_scope=2, unprivileged_bpf_disabled=1, and four AppArmor MAC profiles denying kernel memory and admin capabilities.",
      },
      {
        heading: "BTF-Free Telemetry & MITRE Mapping",
        detail:
          "Uses raw syscall tracepoint layouts without vmlinux.h or target BTF, writing PID/UID/COMM/ARG events to a 256 KB BPF_MAP_TYPE_RINGBUF consumed directly by soc-log-analyzer rules EBPF-001..004.",
      },
      {
        heading: "Candid Security Audit Findings",
        detail:
          "Documents real source gaps: ai_daemon.py socket mode 0o666 and loopback HTTP relay (127.0.0.1:8080), non-decoded sockaddr metadata in connect tracepoints, missing forced kernel lockdown config, and ~1.5 GB full AI ISO size vs. <900 MB slim target.",
      },
    ],
    bibtex: `@article{kumar2026arxos,
  author       = {Kumar, Abhinav},
  title        = {{ArxOS}: Architecture, Security Hardening Review, and Offline {AI} Subsystem Design of a Minimal Alpine-Based {Linux} Distribution},
  year         = {2026},
  month        = dec,
  institution  = {Quantum University, Roorkee},
  note         = {Technical Preprint v0.1.0},
  url          = {https://abhinav-cyber-portfolio.vercel.app/papers/arxos-architecture-review},
  howpublished = {\\url{https://github.com/hashtagger01/arxos}}
}`,
    apa: "Kumar, A. (2026). ArxOS: Architecture, security hardening review, and offline AI subsystem design of a minimal Alpine-based Linux distribution (Technical Preprint v0.1.0). Quantum University, Roorkee. https://abhinav-cyber-portfolio.vercel.app/papers/arxos-architecture-review",
  },
];

export function getPaperBySlug(slug: string): PaperItem | undefined {
  return PAPERS.find((p) => p.slug === slug);
}
