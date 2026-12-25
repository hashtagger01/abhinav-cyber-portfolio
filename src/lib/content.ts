export const SOCIAL_LINKS = {
  github: "https://github.com/hashtagger01",
  linkedin: "https://www.linkedin.com/in/abhinav-kumar-linkdin/",
  whatsapp:
    "https://wa.me/919289848947?text=Hi%20Abhinav%2C%20I%20found%20your%20portfolio%20and%20wanted%20to%20connect.",
  email: "abhinavkrai0@gmail.com",
} as const;

export type ResumeTrack = {
  id: "cybersecurity" | "aiml" | "web";
  label: string;
  roleTitle: string;
  summary: string;
  pdfPath: string;
  previewImage: string;
  downloadName: string;
};

export const RESUME_TRACKS: ResumeTrack[] = [
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    roleTitle: "Cybersecurity & Systems Engineer",
    summary: "Linux kernel/eBPF hardening, SOC log triage, ML phishing classification, and VAPT.",
    pdfPath: "/resume/abhinav-cybersecurity-resume.pdf",
    previewImage: "/resume/abhinav-cybersecurity-preview.jpg",
    downloadName: "Abhinav-Kumar-Cybersecurity-Resume.pdf",
  },
  {
    id: "aiml",
    label: "AI / ML & Trainer",
    roleTitle: "AI / ML Engineer & Python Instructor",
    summary: "Scikit-learn/XGBoost pipelines, computer vision demos, local LLMs, and technical instruction.",
    pdfPath: "/resume/abhinav-aiml-trainer-resume.pdf",
    previewImage: "/resume/abhinav-aiml-trainer-preview.jpg",
    downloadName: "Abhinav-Kumar-AIML-Trainer-Resume.pdf",
  },
  {
    id: "web",
    label: "Web Development",
    roleTitle: "Full-Stack Web Developer",
    summary: "Next.js 16, React 19, TypeScript, FastAPI REST APIs, and AppSec-hardened web UIs.",
    pdfPath: "/resume/abhinav-webdev-resume.pdf",
    previewImage: "/resume/abhinav-webdev-preview.jpg",
    downloadName: "Abhinav-Kumar-WebDev-Resume.pdf",
  },
];

export const RESUME_CONFIG = RESUME_TRACKS[0];

export const PROFILE_IMAGE = "/profile.jpg";

export type ProjectSlot = {
  id: string;
  title: string;
  category: "Cybersecurity" | "Systems" | "AI/ML" | "Web & AppSec" | "RF & Research";
  description: string;
  status: "SHIPPED" | "ACTIVE" | "COMPLETED";
  link: string;
  linkLabel: string;
  liveUrl?: string;
  enabled: boolean;
};

export const PROJECT_SLOTS: ProjectSlot[] = [
  {
    id: "01",
    title: "ArxOS: Hardened Alpine Linux",
    category: "Systems",
    description:
      "Custom x86_64 Alpine Linux build enforcing KSPP kernel hardening, AppArmor MAC profiles, an eBPF syscall monitor, and a Unix-socket local LLM daemon.",
    status: "SHIPPED",
    link: "https://github.com/hashtagger01/arxos",
    linkLabel: "GitHub Repo",
    enabled: true,
  },
  {
    id: "02",
    title: "PhishLens: ML Phishing Classifier",
    category: "AI/ML",
    description:
      "Static SSRF-safe URL scanner pairing character TF-IDF with Shannon entropy, punycode, IP-literal, and Levenshtein brand-typosquatting features behind FastAPI.",
    status: "SHIPPED",
    link: "https://github.com/hashtagger01/phishlens",
    linkLabel: "GitHub Repo",
    enabled: true,
  },
  {
    id: "03",
    title: "SOC Log & Threat Analyzer",
    category: "Cybersecurity",
    description:
      "Zero-dependency Python triage CLI detecting SSH brute-force/compromise chains, HTTP SQLi/XSS/traversal probes, and ArxOS eBPF anomalies with MITRE ATT&CK tags.",
    status: "SHIPPED",
    link: "https://github.com/hashtagger01/soc-log-analyzer",
    linkLabel: "GitHub Repo",
    enabled: true,
  },
  {
    id: "04",
    title: "TriageBoard: AppSec Workspace",
    category: "Web & AppSec",
    description:
      "Full-stack Next.js 16 and TypeScript remediation tracker ingesting soc-log-analyzer JSON reports with strict CSP headers, audit trails, and safe CSV export.",
    status: "SHIPPED",
    link: "https://github.com/hashtagger01/triageboard",
    linkLabel: "GitHub Repo",
    enabled: true,
  },
  {
    id: "05",
    title: "Hardened Security Portfolio",
    category: "Web & AppSec",
    description:
      "Next.js and TypeScript web application configured with strict Content Security Policy, HSTS preload, Permissions-Policy, and URL protocol sanitization.",
    status: "SHIPPED",
    link: "https://github.com/hashtagger01/abhinav-cyber-portfolio",
    linkLabel: "GitHub Repo",
    liveUrl: "https://abhinav-cyber-portfolio.vercel.app/",
    enabled: true,
  },
  {
    id: "06",
    title: "India Property Intelligence",
    category: "AI/ML",
    description:
      "Full-stack FastAPI, Leaflet.js, and XGBoost property price estimator featuring browser geolocation, rate-limited Nominatim reverse geocoding, and security middleware.",
    status: "COMPLETED",
    link: "https://github.com/hashtagger01/india-property-intelligence",
    linkLabel: "GitHub Repo",
    enabled: true,
  },
  {
    id: "07",
    title: "RF Signal & Connectome Benchmark",
    category: "RF & Research",
    description:
      "Python utilities pairing an RTL-SDR RF spectrum power logger with a NetworkX degree-preserving directed edge-swap null-topology verifier.",
    status: "COMPLETED",
    link: "https://github.com/hashtagger01/connectome_benchmark_project",
    linkLabel: "GitHub Repo",
    enabled: true,
  },
  {
    id: "08",
    title: "3D Hand-Gesture Controller",
    category: "AI/ML",
    description:
      "Real-time MediaPipe, OpenCV, and pure-NumPy 3D wireframe renderer built for live classroom computer-vision demonstrations at SCEF.",
    status: "COMPLETED",
    link: "https://github.com/hashtagger01/scef",
    linkLabel: "GitHub Repo",
    enabled: true,
  },
];

export const SELECTED_PROJECTS = PROJECT_SLOTS.filter((p) =>
  ["01", "02", "03", "04"].includes(p.id),
);

export const SKILL_CATEGORIES = [
  {
    title: "Cybersecurity & Linux",
    skills: [
      "Linux (Alpine & Ubuntu)",
      "AppArmor MAC & sysctl",
      "eBPF (libbpf)",
      "SOC Triage & Log Analysis",
      "Nmap, Wireshark, Burp Suite",
    ],
  },
  {
    title: "Web & Backend",
    skills: [
      "Next.js 16 & React 19",
      "TypeScript & JavaScript",
      "FastAPI & REST APIs",
      "Tailwind CSS",
      "CSP, HSTS & Input Validation",
    ],
  },
  {
    title: "AI / ML & Data",
    skills: [
      "scikit-learn & XGBoost",
      "NumPy & Pandas",
      "TF-IDF & Feature Engineering",
      "OpenCV & MediaPipe",
      "NetworkX",
    ],
  },
  {
    title: "Systems & Tooling",
    skills: [
      "Python, C, C++, Bash, SQL",
      "Docker & Docker Compose",
      "Git & GitHub",
      "OpenRC & Initramfs",
      "pytest, unittest & node:test",
    ],
  },
] as const;

export type CertificateCategory =
  | "Cybersecurity"
  | "Containers & Data"
  | "Software Dev"
  | "AI & Tooling";

export type CertificateItem = {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  category: CertificateCategory;
  credentialId: string;
  verifyUrl: string;
};

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-01",
    title: "Career Essentials in Cybersecurity by Microsoft and LinkedIn",
    issuer: "Microsoft & LinkedIn",
    issued: "Sep 2026",
    category: "Cybersecurity",
    credentialId: "4209fe350be6eea8af34ecca31dba4a49164c8bfa571e6acb8c341b359c2ac79",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/4209fe350be6eea8af34ecca31dba4a49164c8bfa571e6acb8c341b359c2ac79/",
  },
  {
    id: "cert-02",
    title: "Cybersecurity Foundations",
    issuer: "LinkedIn Learning",
    issued: "Sep 2026",
    category: "Cybersecurity",
    credentialId: "78928b121056e578f4aa16ae06d3e054658252f1a43495d0f071deccf6657985",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/78928b121056e578f4aa16ae06d3e054658252f1a43495d0f071deccf6657985/",
  },
  {
    id: "cert-03",
    title: "The Cybersecurity Threat Landscape",
    issuer: "LinkedIn Learning",
    issued: "Sep 2026",
    category: "Cybersecurity",
    credentialId: "72b630848d419093f0605d5c7dd0b422448e586f46baea4b740cdd5dcc62e654",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/72b630848d419093f0605d5c7dd0b422448e586f46baea4b740cdd5dcc62e654/",
  },
  {
    id: "cert-04",
    title: "Cybersecurity Awareness: Cybersecurity Terminology",
    issuer: "LinkedIn Learning",
    issued: "Sep 2026",
    category: "Cybersecurity",
    credentialId: "d44dccc20aa03e8be125eb92c85492d8b6b765145e047c88a2246c209d6f09d3",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/d44dccc20aa03e8be125eb92c85492d8b6b765145e047c88a2246c209d6f09d3/",
  },
  {
    id: "cert-05",
    title: "Learning Docker",
    issuer: "LinkedIn Learning",
    issued: "Dec 2026",
    category: "Containers & Data",
    credentialId: "c24538bfc52787c1337f1aabce0b80db99de6157c02d9cfe8a301a316b369848",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/c24538bfc52787c1337f1aabce0b80db99de6157c02d9cfe8a301a316b369848/",
  },
  {
    id: "cert-06",
    title: "Learning Docker Compose",
    issuer: "LinkedIn Learning",
    issued: "Dec 2026",
    category: "Containers & Data",
    credentialId: "a6ee791a0ca4924c6208aae3361c12acc3dfc7c881e06aa3129c0072cdd1b815",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/a6ee791a0ca4924c6208aae3361c12acc3dfc7c881e06aa3129c0072cdd1b815/",
  },
  {
    id: "cert-07",
    title: "Docker: Your First Project",
    issuer: "LinkedIn Learning",
    issued: "Dec 2026",
    category: "Containers & Data",
    credentialId: "312e9d2985bf9899ab20bcdc30cec6d7a2afd55f6250ed9a6ce10fc7751f529f",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/312e9d2985bf9899ab20bcdc30cec6d7a2afd55f6250ed9a6ce10fc7751f529f/",
  },
  {
    id: "cert-08",
    title: "Intro to Snowflake for Devs, Data Scientists, Data Engineers",
    issuer: "LinkedIn Learning",
    issued: "Dec 2026",
    category: "Containers & Data",
    credentialId: "0c6eb34b36a8aff84b9fa90cbd1389e495a469d1f559c66a11fb5968d2c8018e",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/0c6eb34b36a8aff84b9fa90cbd1389e495a469d1f559c66a11fb5968d2c8018e/",
  },
  {
    id: "cert-09",
    title: "Career Essentials in Software Development by Microsoft and LinkedIn",
    issuer: "Microsoft & LinkedIn",
    issued: "Dec 2026",
    category: "Software Dev",
    credentialId: "fc78499f03ef97f5fad1d3ec5a94b52350409d9967fb8c55d4fa639c9d42896d",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/fc78499f03ef97f5fad1d3ec5a94b52350409d9967fb8c55d4fa639c9d42896d/",
  },
  {
    id: "cert-10",
    title: "Programming Foundations: Fundamentals",
    issuer: "LinkedIn Learning",
    issued: "Dec 2026",
    category: "Software Dev",
    credentialId: "ef9156c2a0c4b69981c85f2f06a874de5d6b90a2dd18ad25a12fb042b21d278",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/ef9156c2a0c4b69981c85f2f06a874de5d6b90a2dd18ad25a12fb042b21d278/",
  },
  {
    id: "cert-11",
    title: "Programming Foundations: Beyond the Fundamentals",
    issuer: "LinkedIn Learning",
    issued: "Dec 2026",
    category: "Software Dev",
    credentialId: "3f716c173237a1a51c6f092e48ee1ffd6d7a085fafc04a54a35bc9d1f39d3669",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/3f716c173237a1a51c6f092e48ee1ffd6d7a085fafc04a54a35bc9d1f39d3669/",
  },
  {
    id: "cert-12",
    title: "Programming Foundations: Object-Oriented Design",
    issuer: "LinkedIn Learning",
    issued: "Dec 2026",
    category: "Software Dev",
    credentialId: "7dfb5211d9ef818e22614449564707e3f847ffb1cfbab1acf1427bb4a047948e",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/7dfb5211d9ef818e22614449564707e3f847ffb1cfbab1acf1427bb4a047948e/",
  },
  {
    id: "cert-13",
    title: "Introduction to Career Skills in Software Development",
    issuer: "LinkedIn Learning",
    issued: "Dec 2026",
    category: "Software Dev",
    credentialId: "5441cdc9f3bee4163ca82c4ad50c4bda740ec5f147f05a7318ec68c07b477fe2",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/5441cdc9f3bee4163ca82c4ad50c4bda740ec5f147f05a7318ec68c07b477fe2/",
  },
  {
    id: "cert-14",
    title: "Introduction to Gen AI with Snowflake",
    issuer: "LinkedIn Learning",
    issued: "Dec 2026",
    category: "AI & Tooling",
    credentialId: "d271d2cb10b4c9c863972d5f7f1fdfc002ae2f0c213d86b2303adecedcff7a8c",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/d271d2cb10b4c9c863972d5f7f1fdfc002ae2f0c213d86b2303adecedcff7a8c/",
  },
  {
    id: "cert-15",
    title: "Career Essentials in GitHub Copilot Professional Certificate",
    issuer: "GitHub",
    issued: "Dec 2026",
    category: "AI & Tooling",
    credentialId: "afa25b4bc60deec59e2ee48ae46d74752febb8011d7aa93be6d9ca82b990309b",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/afa25b4bc60deec59e2ee48ae46d74752febb8011d7aa93be6d9ca82b990309b/",
  },
  {
    id: "cert-16",
    title: "Responsible GitHub Copilot: Creating Reliable Code Ethically",
    issuer: "LinkedIn Learning",
    issued: "Dec 2026",
    category: "AI & Tooling",
    credentialId: "a8dad891474692272ba4fc9f9f7ceadb6d35829c2ea6c2f6bb087508434a63e3",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/a8dad891474692272ba4fc9f9f7ceadb6d35829c2ea6c2f6bb087508434a63e3/",
  },
  {
    id: "cert-17",
    title: "Supercharge the Development Process with GitHub Extensions for Copilot Chat",
    issuer: "LinkedIn Learning",
    issued: "Dec 2026",
    category: "AI & Tooling",
    credentialId: "48753a998bfa064d34326f2da637687d43e3246daad44aa6dd83e248cd5c1ebb",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/48753a998bfa064d34326f2da637687d43e3246daad44aa6dd83e248cd5c1ebb/",
  },
  {
    id: "cert-18",
    title: "Refactoring with GitHub Copilot",
    issuer: "LinkedIn Learning",
    issued: "Dec 2026",
    category: "AI & Tooling",
    credentialId: "653444030d544c3c1e1d1b400f57bc2c70045aa7863e44bba4b8accc05736f93",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/653444030d544c3c1e1d1b400f57bc2c70045aa7863e44bba4b8accc05736f93/",
  },
  {
    id: "cert-19",
    title: "AI Pair Programming with GitHub Copilot",
    issuer: "LinkedIn Learning",
    issued: "Dec 2026",
    category: "AI & Tooling",
    credentialId: "197133bdd19a095987c10012dd16b9d05c86d51dbc349fee2e1d57dd68d53db8",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/197133bdd19a095987c10012dd16b9d05c86d51dbc349fee2e1d57dd68d53db8/",
  },
];

export type JourneyItem = {
  period: string;
  title: string;
  institution: string;
  institutionUrl?: string;
  description: string;
};

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    period: "Apr 2026 – Present",
    title: "AI & Python Instructor (Part-Time)",
    institution: "SCEF Education & Solutions",
    institutionUrl: "https://scef.in/",
    description:
      "Teach Python, C, NumPy, and Pandas through structured programming labs, debugging drills, and applied classroom engineering demos.",
  },
  {
    period: "Aug 2025 – Present (Class of 2029)",
    title: "B.Tech CSE (Cybersecurity)",
    institution: "Quantum University, Roorkee (CGPA: 7.86 / 10)",
    institutionUrl: "https://quantumuniversity.edu.in/",
    description:
      "B.Tech CSE (Cybersecurity) coursework focused on Linux internals, defensive security, networking, and systems programming.",
  },
  {
    period: "Jun 2025 – Jul 2025",
    title: "Cyber Security Analyst Intern",
    institution: "Softpool Technologies",
    description:
      "Completed a 1-month Security Analysis internship covering local network reconnaissance, port scanning, authorized web vulnerability testing (SQLi, XSS, misconfigurations), firewall checks, and SSL/TLS review.",
  },
  {
    period: "2024 – 2025",
    title: "B.Tech (Artificial Intelligence) — First Year",
    institution: "Hindustan University (9.6 GPA)",
    institutionUrl: "https://hindustanuniv.ac.in/",
    description:
      "Completed foundational engineering coursework in Python, data structures, and applied AI projects prior to specializing in Cybersecurity at Quantum University.",
  },
];

export const BUILDING_ITEMS = [
  {
    id: "01",
    label: "Kernel & eBPF Hardening",
    description:
      "Expanding ArxOS syscall monitoring, AppArmor enforcement profiles, and automated post-boot verification scripts.",
  },
  {
    id: "02",
    label: "ML Phishing & SOC Triage",
    description:
      "Connecting PhishLens URL scoring, soc-log-analyzer detections, and TriageBoard remediation workflows.",
  },
  {
    id: "03",
    label: "Full-Stack AppSec",
    description:
      "Designing Next.js and FastAPI applications with strict CSP, input schema validation, and formula-safe exports.",
  },
] as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certs", href: "#certifications" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
] as const;

export type CaseStudy = {
  problem: string;
  goal: string;
  approach: string;
  technologies: string[];
  securityNotes: string;
  implementation: string;
  challenges: string;
  results: string;
  future: string;
};

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "01": {
    problem:
      "General-purpose Linux distributions ship large default attack surfaces, background daemons, and unisolated AI wrappers bound to local HTTP ports.",
    goal: "Build a compact Alpine-based distribution with kernel hardening, Mandatory Access Control, syscall telemetry, and an offline Unix-socket AI service.",
    approach:
      "Layered KSPP kernel config flags, runtime sysctl restrictions, AppArmor profiles for Firefox/Nmap/Zenmap/daemons, and a dual-target C eBPF monitor.",
    technologies: ["C (libbpf)", "Linux Kernel 6.12", "AppArmor", "Bash", "Python", "OpenRC"],
    securityNotes:
      "Enforces KASLR, kptr_restrict=2, yama.ptrace_scope=2, unprivileged_bpf_disabled=1, and blocks raw network exposure of the local LLM daemon.",
    implementation:
      "Assembles hybrid BIOS/UEFI bootable ISOs via WSL2, Docker, or native Make targets with writable OverlayFS over SquashFS.",
    challenges:
      "Fixing initramfs musl dynamic loader dependencies, CRLF shell line-ending issues, and keeping eBPF tracepoint structs BTF-independent.",
    results:
      "Produces bootable v0.1.0 ISO images verified with an automated scored security_audit.sh suite (--json and terminal modes).",
    future:
      "Expand eBPF connect/socket event decoding and add automated QEMU smoke tests to CI.",
  },
  "02": {
    problem:
      "URL phishing detection tools often fetch live remote pages (introducing SSRF risk) or act as opaque black boxes without explaining why a link was flagged.",
    goal: "Build a static, SSRF-safe phishing URL classifier combining ML n-grams with explainable security features and a FastAPI scanner UI.",
    approach:
      "Combined character TF-IDF with 17 engineered lexical features (Shannon domain entropy, punycode xn--, IP literals, Levenshtein brand typosquatting distance) in a scikit-learn FeatureUnion.",
    technologies: ["Python 3", "scikit-learn", "FastAPI", "Pydantic", "pytest"],
    securityNotes:
      "Zero external HTTP fetching during analysis, strict Pydantic URL length bounds (max 2048 chars), CSP, X-Frame-Options: DENY, and XSS-safe DOM rendering.",
    implementation:
      "Evaluated LogisticRegression and RandomForest on a stratified split, exporting metrics and serving /api/scan and /api/scan-batch.",
    challenges:
      "Distinguishing legitimate brand domains (e.g. paypal.com) from subdomain impersonation (paypal.com.user-verify.top) and single-edit lookalikes (paypa1.com).",
    results:
      "Trained and verified across pytest unit and API integration tests with human-readable indicator explanations.",
    future: "Benchmark against larger live PhishTank and Tranco benign URL feeds.",
  },
  "03": {
    problem:
      "SOC analysts and Linux admins often need fast, zero-dependency triage across raw SSH logs, HTTP access logs, and eBPF syscall logs without deploying a full SIEM stack.",
    goal: "Build a modular Python log-triage CLI mapping auth bursts, web probes, and syscall telemetry directly to MITRE ATT&CK techniques.",
    approach:
      "Implemented format auto-detection, bounded deque sliding-window brute-force counters, post-failure compromise correlation, URL-decoded web payload checks, and JSON/Markdown exporters.",
    technologies: ["Python 3", "MITRE ATT&CK", "eBPF Telemetry", "unittest"],
    securityNotes:
      "Avoids catastrophic regex backtracking (ReDoS), handles malformed lines gracefully, and flags non-root /etc/shadow and /tmp execution anomalies.",
    implementation:
      "Packaged cleanly under src/soc_log_analyzer with sample log corpora and automated unittest verification.",
    challenges:
      "Correlating syslog timestamps without explicit years and safely double-unquoting URL-encoded traversal/SQLi payloads.",
    results:
      "All 7 unit test cases pass across auth, HTTP, and eBPF formats with text, JSON, and Markdown reporting.",
    future: "Add Sigma rule loading and Windows Event Log XML/EVTX support.",
  },
  "04": {
    problem:
      "CLI security triage tools produce JSON reports that still need workflow tracking, remediation notes, and audit trails across engineering teams.",
    goal: "Build a full-stack Next.js and TypeScript vulnerability workspace that directly ingests soc-log-analyzer JSON exports.",
    approach:
      "Implemented App Router REST handlers (/api/incidents, /api/incidents/[id], /api/import), strict input validation, native modal dialogs, and container-responsive triage tables.",
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "node:test"],
    securityNotes:
      "Neutralizes CSV formula injection (=, +, -, @ prefixes) on export, enforces strict CSP/X-Frame-Options: DENY, validates MITRE formats, and records audit logs on every state transition.",
    implementation:
      "Backed by atomic file persistence with seeded security incidents and direct JSON ingestion from soc-log-analyzer.",
    challenges:
      "Keeping table layouts readable on narrow mobile screens via container queries and ensuring serverless-safe storage fallback.",
    results: "Verified with node:test unit tests, ESLint, TypeScript checks, and Next.js production build.",
    future: "Add PostgreSQL adapter and role-based authentication via NextAuth.",
  },
  "05": {
    problem:
      "Static portfolio deployments often ship permissive headers, unsafe href targets, and weak DOM overlay isolation.",
    goal: "Build a fast, accessible security portfolio applying practical browser and HTTP hardening patterns.",
    approach:
      "Configured strict response headers in next.config.ts and centralized URL and filename validation helpers in src/lib/security.ts.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "CSP / HSTS"],
    securityNotes:
      "Blocks framing via X-Frame-Options: DENY and frame-ancestors 'none', disables object embeds, enforces HSTS preload, and filters non-HTTP(S)/mailto URLs.",
    implementation:
      "Uses native App Router static generation with theme persistence, role-specific resume downloads, and zero tracking scripts by default.",
    challenges:
      "Balancing strict Content Security Policy rules with inline theme initialization before first paint.",
    results: "Deployed cleanly on Vercel with consistent security headers across all routes.",
    future: "Migrate CSP script policy from unsafe-inline to per-request nonces.",
  },
  "06": {
    problem:
      "Property price estimators frequently expose unvalidated CORS policies, store user GPS coordinates, or lack model comparison transparency.",
    goal: "Create a live geolocation price-estimation app for Indian real estate with a clean API boundary and multi-model evaluation.",
    approach:
      "Paired a Leaflet.js browser frontend with a FastAPI service, Nominatim reverse-geocoding LRU cache, and Scikit-learn / XGBoost training scripts.",
    technologies: ["Python", "FastAPI", "XGBoost", "Scikit-learn", "Leaflet.js"],
    securityNotes:
      "Enforces strict CORS methods/headers, X-Frame-Options: DENY, Permissions-Policy geolocation=(self), and avoids persisting user coordinates.",
    implementation:
      "Trains and compares Linear Regression, Random Forest, and XGBoost on the Bengaluru House Price dataset and serves predictions via REST endpoints.",
    challenges:
      "Respecting Nominatim's 1 req/sec rate limit without degrading interactive map responsiveness.",
    results: "Working end-to-end API and UI with MAE, RMSE, R2, and RMSPE evaluation reporting.",
    future: "Expand training datasets beyond Bengaluru and add neighborhood amenity features.",
  },
  "07": {
    problem:
      "Evaluating connectome reservoir networks requires verifying degree-preserving null controls, while RF prototyping needs reliable IQ power logging.",
    goal: "Build lightweight verification and RF signal-sampling scripts in Python.",
    approach:
      "Used networkx.directed_edge_swap to validate degree preservation and pyrtlsdr to sample 4096-point IQ buffers for dB power estimation.",
    technologies: ["Python", "NetworkX", "NumPy", "RTL-SDR"],
    securityNotes:
      "Supports hardware-level RF spectrum observation without modifying transmitted frames.",
    implementation:
      "Organized into standalone benchmark and sensor scripts accompanied by a literature comparison evidence table.",
    challenges: "Handling Windows DLL path loading for librtlsdr via os.add_dll_directory.",
    results:
      "Verifies exact sorted in-degree invariance across rewired topologies and logs real-time dB power.",
    future: "Add FFT waterfall plotting and unit tests for graph edge-swap invariants.",
  },
  "08": {
    problem:
      "First-time Python and NumPy learners often find abstract matrix math disconnected from visual feedback.",
    goal: "Build an interactive 3D wireframe controller driven purely by webcam hand gestures without heavy game engines.",
    approach:
      "Combined MediaPipe hand landmark detection with pure-NumPy 3D perspective projection and two-pass OpenCV neon wireframe rendering.",
    technologies: ["Python", "OpenCV", "MediaPipe", "NumPy"],
    securityNotes: "Runs completely offline on the local webcam feed without uploading video frames.",
    implementation:
      "Maps finger counts (0-5) to six 3D geometries, pinch distance normalized by palm size to scale, and palm tilt to Z-axis roll.",
    challenges: "Reducing landmark jitter and normalizing scale across changing camera distances.",
    results: "Used in live SCEF training sessions to demonstrate coordinate math and computer vision.",
    future: "Add gesture smoothing presets and configurable color palettes.",
  },
};

export const FAQ_ITEMS = [
  {
    question: "What engineering roles does Abhinav focus on?",
    answer:
      "Cybersecurity & Systems Engineering, SOC Analysis, Application Security, Applied AI/ML, and Full-Stack Web Development (Next.js, TypeScript, FastAPI) — with tailored resumes available in the Resume section.",
  },
  {
    question: "What are his flagship technical projects?",
    answer:
      "ArxOS (security-hardened Alpine Linux distribution with C eBPF syscall monitoring and AppArmor profiles), PhishLens (ML phishing URL engine with Shannon entropy and typosquatting features), soc-log-analyzer (Python MITRE-mapped triage CLI), and TriageBoard (Next.js/TypeScript remediation workspace).",
  },
  {
    question: "What practical industry and instructional experience does he hold?",
    answer:
      "Completed a Cyber Security Analyst internship at Softpool Technologies covering network reconnaissance, web vulnerability testing (SQLi, XSS), and firewall/SSL review, and works part-time as an AI & Python Instructor at SCEF.",
  },
  {
    question: "What core technologies does he build with?",
    answer:
      "Python, C, C++, Bash, TypeScript, Next.js, FastAPI, Linux (Alpine/Ubuntu), AppArmor, eBPF (libbpf), scikit-learn, XGBoost, Docker, Nmap, Wireshark, and Burp Suite.",
  },
] as const;
