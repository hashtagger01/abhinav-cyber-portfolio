export const SOCIAL_LINKS = {
  github: "https://github.com/hashtagger01",
  linkedin: "https://www.linkedin.com/in/abhinav-kumar-linkdin/",
  whatsapp:
    "https://wa.me/919289848947?text=Hi%20Abhinav%2C%20I%20found%20your%20portfolio%20and%20wanted%20to%20connect.",
  email: "abhinavkrai0@gmail.com",
} as const;

export const RESUME_CONFIG = {
  pdfPath: "/resume/abhinav-resume.pdf",
  previewImage: "/resume/abhinav-resume-preview.jpg",
  downloadName: "Abhinav-Kumar-Resume.pdf",
} as const;

export const PROFILE_IMAGE = "/profile.jpg";

export type ProjectSlot = {
  id: string;
  title: string;
  category: "Cybersecurity" | "Systems" | "AI/ML" | "RF & Research";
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
    title: "Hardened Security Portfolio",
    category: "Cybersecurity",
    description:
      "Next.js and TypeScript web application configured with strict Content Security Policy, HSTS preload, Permissions-Policy, and URL protocol sanitization.",
    status: "SHIPPED",
    link: "https://github.com/hashtagger01/abhinav-cyber-portfolio",
    linkLabel: "GitHub Repo",
    liveUrl: "https://abhinav-cyber-portfolio.vercel.app/",
    enabled: true,
  },
  {
    id: "03",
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
    id: "04",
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
    id: "05",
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
      "Network Recon & VAPT",
      "Nmap, Wireshark, Burp Suite",
    ],
  },
  {
    title: "Programming",
    skills: ["Python", "C", "C++", "Bash", "TypeScript / JavaScript", "SQL"],
  },
  {
    title: "AI / ML & Data",
    skills: [
      "Scikit-learn & XGBoost",
      "NumPy & Pandas",
      "NetworkX",
      "OpenCV & MediaPipe",
      "FastAPI ML Pipelines",
    ],
  },
  {
    title: "Infrastructure & Tools",
    skills: [
      "Docker & Docker Compose",
      "Git & GitHub",
      "Next.js",
      "OpenRC & Initramfs",
      "Metasploit",
    ],
  },
] as const;

export type JourneyItem = {
  period: string;
  title: string;
  institution: string;
  institutionUrl?: string;
  description: string;
};

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    period: "2025 – 2029",
    title: "B.Tech CSE (Cybersecurity)",
    institution: "Quantum University, Roorkee (CGPA: 7.86 / 10)",
    institutionUrl: "https://quantumuniversity.edu.in/",
    description:
      "Undergraduate computer science and security coursework focused on Linux internals, defensive security, networking, and systems programming.",
  },
  {
    period: "Apr 2026 – Present",
    title: "AI & Python Trainer (Part-Time)",
    institution: "SCEF Education & Solutions",
    institutionUrl: "https://scef.in/",
    description:
      "Teach Python, C, NumPy, and Pandas through practical coding sessions, debugging drills, and applied classroom demos.",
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
      "Completed foundational engineering coursework in Python, data structures, and applied AI projects before specializing in Cybersecurity at Quantum University.",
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
    label: "Application Security",
    description:
      "Practicing defensive web security controls, strict CSP design, input validation, and vulnerability reporting.",
  },
  {
    id: "03",
    label: "Security Tooling in Python & C",
    description:
      "Writing lightweight network, log-analysis, and RF inspection utilities grounded in real system interfaces.",
  },
] as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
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
      "Static portfolio deployments often ship permissive headers, unsafe href targets, and weak DOM overlay isolation.",
    goal: "Build a fast, accessible security portfolio applying practical browser and HTTP hardening patterns.",
    approach:
      "Configured strict response headers in next.config.ts and centralized URL and filename validation helpers in src/lib/security.ts.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "CSP / HSTS"],
    securityNotes:
      "Blocks framing via X-Frame-Options: DENY and frame-ancestors 'none', disables object embeds, enforces HSTS preload, and filters non-HTTP(S)/mailto URLs.",
    implementation:
      "Uses native App Router static generation with theme persistence and zero tracking scripts enabled by default.",
    challenges:
      "Balancing strict Content Security Policy rules with inline theme initialization before first paint.",
    results: "Deployed cleanly on Vercel with consistent security headers across all routes.",
    future: "Migrate CSP script policy from unsafe-inline to per-request nonces.",
  },
  "03": {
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
    results:
      "Working end-to-end API and UI with MAE, RMSE, R2, and RMSPE evaluation reporting.",
    future: "Expand training datasets beyond Bengaluru and add neighborhood amenity features.",
  },
  "04": {
    problem:
      "Evaluating connectome reservoir networks requires verifying degree-preserving null controls, while RF prototyping needs reliable IQ power logging.",
    goal: "Build lightweight verification and RF signal-sampling scripts in Python.",
    approach:
      "Used networkx.directed_edge_swap to validate degree preservation and pyrtlsdr to sample 4096-point IQ buffers for dB power estimation.",
    technologies: ["Python", "NetworkX", "NumPy", "RTL-SDR"],
    securityNotes: "Supports hardware-level RF spectrum observation without modifying transmitted frames.",
    implementation:
      "Organized into standalone benchmark and sensor scripts accompanied by a literature comparison evidence table.",
    challenges: "Handling Windows DLL path loading for librtlsdr via os.add_dll_directory.",
    results: "Verifies exact sorted in-degree invariance across rewired topologies and logs real-time dB power.",
    future: "Add FFT waterfall plotting and unit tests for graph edge-swap invariants.",
  },
  "05": {
    problem:
      "Students learning Python and NumPy often find abstract matrix math disconnected from visual feedback.",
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
    question: "What roles is Abhinav targeting?",
    answer:
      "Cybersecurity, SOC Analyst, Application Security, and Linux/Security Engineering internships where Python, C, Linux hardening, and defensive tooling intersect.",
  },
  {
    question: "What is his strongest technical project?",
    answer:
      "ArxOS, a custom Alpine-based Linux distribution implementing KSPP kernel configs, sysctl hardening, AppArmor profiles, an eBPF syscall monitor in C, and an automated audit script.",
  },
  {
    question: "What practical security experience does he have?",
    answer:
      "Completed a Security Analysis internship at Softpool Technologies covering local network reconnaissance, port scanning, web vulnerability testing (SQLi, XSS), and firewall/SSL review, alongside teaching Python and AI/ML at SCEF.",
  },
  {
    question: "What core technologies does he work with?",
    answer:
      "Python, C, C++, Bash, TypeScript, Linux (Alpine/Ubuntu), AppArmor, eBPF (libbpf), Nmap, Wireshark, Burp Suite, Docker, FastAPI, and Next.js.",
  },
] as const;
