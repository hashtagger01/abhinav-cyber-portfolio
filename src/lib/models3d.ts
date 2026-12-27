export type Scene3DId = "01" | "02" | "03" | "04";

export type ScenePartSpec = {
  /** Matches the parent Empty object name exported from Blender */
  nodeName: string;
  label: string;
  shortLabel: string;
  summary: string;
  /** Offset applied when "Explode Layers" is active (Three.js Y-up units) */
  explodeOffset: [number, number, number];
};

export type Scene3DConfig = {
  id: Scene3DId;
  glbUrl: string;
  posterUrl: string;
  posterAlt: string;
  hudTitle: string;
  hudTag: string;
  initialCamera: [number, number, number];
  autoRotateSpeed: number;
  parts: ScenePartSpec[];
};

export const SCENE_3D_CONFIGS: Record<Scene3DId, Scene3DConfig> = {
  "01": {
    id: "01",
    glbUrl: "/models/arxos-kernel-stack.glb",
    posterUrl: "/visuals/arxos-kernel-stack.webp",
    posterAlt:
      "Interactive 3D architectural model of ArxOS layered KSPP kernel, AppArmor MAC containment, eBPF syscall telemetry core, and offline Unix-socket AI subsystem",
    hudTitle: "ArxOS // Kernel & eBPF",
    hudTag: "LIVE 3D · GLB",
    initialCamera: [4.2, 2.1, 4.4],
    autoRotateSpeed: 0.48,
    parts: [
      {
        nodeName: "Part_UnixSocket_AI",
        label: "Offline AI IPC",
        shortLabel: "AI IPC",
        summary: "Qwen2.5 0.5B via llama-server behind /run/arxos/ai-daemon.sock (no exposed LAN port).",
        explodeOffset: [0, 0.72, 0],
      },
      {
        nodeName: "Part_AppArmor_MAC",
        label: "AppArmor MAC",
        shortLabel: "AppArmor",
        summary: "4 confinement profiles (firefox, nmap, zenmap, profile-default) blocking kernel mem & raw caps.",
        explodeOffset: [0, 0.34, 0],
      },
      {
        nodeName: "Part_Kernel_KSPP",
        label: "Kernel 6.12 + KSPP",
        shortLabel: "KSPP",
        summary: "STACKPROTECTOR_STRONG, KASLR, module signing SHA-512, kptr_restrict=2, yama.ptrace_scope=2.",
        explodeOffset: [0, -0.04, 0],
      },
      {
        nodeName: "Part_OverlayFS_Boot",
        label: "OverlayFS + OpenRC",
        shortLabel: "OverlayFS",
        summary: "Hybrid BIOS/UEFI ISO: read-only XZ SquashFS merged with RAM tmpfs via BusyBox/musl initramfs.",
        explodeOffset: [0, -0.46, 0],
      },
      {
        nodeName: "Part_eBPF_Core",
        label: "eBPF Telemetry Core",
        shortLabel: "eBPF",
        summary: "BTF-free tracepoint monitor on execve, connect, and sensitive openat over 256 KB ring buffer.",
        explodeOffset: [0, 0.25, 0],
      },
    ],
  },
  "02": {
    id: "02",
    glbUrl: "/models/phishlens-signal-prism.glb",
    posterUrl: "/visuals/phishlens-signal-prism.webp",
    posterAlt:
      "Interactive 3D model of PhishLens signal prism separating skewed phishing anomaly beams into verified lexical and TF-IDF outputs",
    hudTitle: "PhishLens // Signal Prism",
    hudTag: "LIVE 3D · GLB",
    initialCamera: [0.4, 1.0, 5.4],
    autoRotateSpeed: 0.4,
    parts: [
      {
        nodeName: "Part_Anomaly_Beams",
        label: "Untrusted URL Input",
        shortLabel: "Input URLs",
        summary: "Static urllib.parse.urlsplit parsing with zero DNS or HTTP fetches (SSRF-safe).",
        explodeOffset: [-0.65, 0, 0],
      },
      {
        nodeName: "Part_Classifier_Prism",
        label: "FeatureUnion Classifier",
        shortLabel: "Prism ML",
        summary: "Character n-gram TF-IDF (3..5) fused with LogisticRegression & RandomForest scoring.",
        explodeOffset: [0, 0.28, 0],
      },
      {
        nodeName: "Part_Lexical_Features",
        label: "17 Lexical Signals",
        shortLabel: "Features",
        summary: "Shannon domain entropy, punycode (xn--), IP literals, and Levenshtein brand distance.",
        explodeOffset: [0.32, -0.22, 0.28],
      },
      {
        nodeName: "Part_Verified_Signals",
        label: "Explainable Risk Score",
        shortLabel: "Output",
        summary: "0–100 risk score with indicator breakdown served over CSP-hardened FastAPI UI.",
        explodeOffset: [0.65, 0, 0],
      },
    ],
  },
  "03": {
    id: "03",
    glbUrl: "/models/soc-triage-matrix.glb",
    posterUrl: "/visuals/soc-triage-matrix.webp",
    posterAlt:
      "Interactive 3D telemetry matrix displaying 13 MITRE ATT&CK log detection rules in SOC Log & Threat Analyzer",
    hudTitle: "SOC Matrix // 13 Rules",
    hudTag: "LIVE 3D · GLB",
    initialCamera: [3.6, 2.5, 4.1],
    autoRotateSpeed: 0.38,
    parts: [
      {
        nodeName: "Part_EBPF_Rules",
        label: "EBPF-001..004",
        shortLabel: "eBPF (4)",
        summary: "T1003 non-root /etc/shadow & /proc/kcore reads, T1059 /tmp execve, T1087 passwd access.",
        explodeOffset: [0, 0.48, -0.35],
      },
      {
        nodeName: "Part_AUTH_Rules",
        label: "AUTH-001..003",
        shortLabel: "Auth (3)",
        summary: "T1110 SSH brute-force deque window, T1078 compromise after burst, T1548 sudo failures.",
        explodeOffset: [0, 0.28, 0],
      },
      {
        nodeName: "Part_WEB_Rules",
        label: "WEB-001..006",
        shortLabel: "Web (6)",
        summary: "T1190 double-decoded SQLi/XSS/LFI probes, T1595 enumeration, scanner UAs, and 4xx spikes.",
        explodeOffset: [0, 0.14, 0.38],
      },
      {
        nodeName: "Part_Scanner_Frame",
        label: "Triage Scanner",
        shortLabel: "Scanner",
        summary: "Zero-dependency Python stdlib CLI emitting terminal, JSON, and Markdown MITRE reports.",
        explodeOffset: [0, 0.62, 0],
      },
    ],
  },
  "04": {
    id: "04",
    glbUrl: "/models/triageboard-appsec-gate.glb",
    posterUrl: "/visuals/triageboard-appsec-gate.webp",
    posterAlt:
      "Interactive 3D pipeline of four sequential AppSec remediation gates linked by audit rails representing TriageBoard",
    hudTitle: "TriageBoard // 4 Gates",
    hudTag: "LIVE 3D · GLB",
    initialCamera: [3.6, 1.8, 4.1],
    autoRotateSpeed: 0.38,
    parts: [
      {
        nodeName: "Part_Gate_OPEN",
        label: "OPEN",
        shortLabel: "Open",
        summary: "Ingests soc-log-analyzer JSON findings with strict MITRE T\\d{4} and CVSS 0–10 validation.",
        explodeOffset: [-0.62, 0, 0],
      },
      {
        nodeName: "Part_Gate_IN_REVIEW",
        label: "IN_REVIEW",
        shortLabel: "Review",
        summary: "Container-responsive triage workspace with native accessible <dialog> inspection workflow.",
        explodeOffset: [-0.20, 0, 0],
      },
      {
        nodeName: "Part_Gate_PATCHED",
        label: "PATCHED",
        shortLabel: "Patched",
        summary: "Enforced state machine transitions with timestamped actor audit trail on every mutation.",
        explodeOffset: [0.20, 0, 0],
      },
      {
        nodeName: "Part_Gate_VERIFIED",
        label: "VERIFIED",
        shortLabel: "Verified",
        summary: "CSP/HSTS hardened export using escapeCsvFormula to neutralize spreadsheet formula injection.",
        explodeOffset: [0.62, 0, 0],
      },
    ],
  },
};

export function getScene3DConfig(projectId: string): Scene3DConfig | undefined {
  if (projectId === "01" || projectId === "02" || projectId === "03" || projectId === "04") {
    return SCENE_3D_CONFIGS[projectId];
  }
  return undefined;
}
