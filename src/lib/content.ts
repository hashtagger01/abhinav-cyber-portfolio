export const SOCIAL_LINKS = {
  github: "https://github.com/hashtagger01",
  linkedin: "https://www.linkedin.com/in/abhinav-kumar-linkdin",
  instagram: "https://www.instagram.com/abhin_avkrai0/",
  whatsapp:
    "https://wa.me/919289848947?text=Hi%20Abhinav%2C%20I%20found%20your%20portfolio%20and%20wanted%20to%20connect.",
  email: "abhinavkrai0@gmail.com",
} as const;

export const RESUME_CONFIG = {
  pdfPath: "/resume/abhinav-resume.pdf",
  previewImage: "/resume/abhinav-resume-preview.jpg",
  downloadName: "Abhinav-Resume.pdf",
} as const;

export const PROFILE_IMAGE = "/profile.jpg";

export type ProjectSlot = {
  id: string;
  title: string;
  category: "Cybersecurity" | "AI/ML" | "Hardware" | "Systems" | "Other" | "";
  description: string;
  status: "COMPLETED" | "IN DEVELOPMENT" | "RESEARCH" | "FUTURE" | "EMPTY";
  pdfPath: string;
  link: string;
  linkLabel: string;
  enabled: boolean;
};

export const PROJECT_SLOTS: ProjectSlot[] = [
  {
    id: "01",
    title: "Custom Linux Distribution",
    category: "Systems",
    description:
      "An experimental Linux distribution focused on security, customization and future AI integration.",
    status: "IN DEVELOPMENT",
    pdfPath: "/projects/project-01.pdf",
    link: "",
    linkLabel: "View Repository",
    enabled: true,
  },
  {
    id: "02",
    title: "AI System",
    category: "AI/ML",
    description:
      "An ongoing project exploring the development of a capable AI system beyond a simple chatbot interface.",
    status: "RESEARCH",
    pdfPath: "/projects/project-02.pdf",
    link: "",
    linkLabel: "View Project",
    enabled: true,
  },
  {
    id: "03",
    title: "Secure AI Operating Environment",
    category: "Cybersecurity",
    description:
      "A long-term concept combining a secure Linux environment with intelligent system-level capabilities.",
    status: "FUTURE",
    pdfPath: "/projects/project-03.pdf",
    link: "",
    linkLabel: "Learn More",
    enabled: true,
  },
  {
    id: "04",
    title: "House Price Prediction",
    category: "AI/ML",
    description:
      "A machine-learning project exploring data preprocessing, visualization and predictive modeling.",
    status: "COMPLETED",
    pdfPath: "/projects/project-04.pdf",
    link: "",
    linkLabel: "View Project",
    enabled: true,
  },
  {
    id: "05",
    title: "Reserved",
    category: "",
    description: "",
    status: "EMPTY",
    pdfPath: "/projects/project-05.pdf",
    link: "",
    linkLabel: "View Project",
    enabled: false,
  },
  {
    id: "06",
    title: "Reserved",
    category: "",
    description: "",
    status: "EMPTY",
    pdfPath: "/projects/project-06.pdf",
    link: "",
    linkLabel: "View Project",
    enabled: false,
  },
  {
    id: "07",
    title: "Reserved",
    category: "",
    description: "",
    status: "EMPTY",
    pdfPath: "/projects/project-07.pdf",
    link: "",
    linkLabel: "View Project",
    enabled: false,
  },
  {
    id: "08",
    title: "Reserved",
    category: "",
    description: "",
    status: "EMPTY",
    pdfPath: "/projects/project-08.pdf",
    link: "",
    linkLabel: "View Project",
    enabled: false,
  },
  {
    id: "09",
    title: "Reserved",
    category: "",
    description: "",
    status: "EMPTY",
    pdfPath: "/projects/project-09.pdf",
    link: "",
    linkLabel: "View Project",
    enabled: false,
  },
  {
    id: "10",
    title: "Reserved",
    category: "",
    description: "",
    status: "EMPTY",
    pdfPath: "/projects/project-10.pdf",
    link: "",
    linkLabel: "View Project",
    enabled: false,
  },
];

export const SELECTED_PROJECTS = PROJECT_SLOTS.filter((p) =>
  ["01", "02", "03", "04"].includes(p.id),
);

export const SKILL_CATEGORIES = [
  {
    title: "Cybersecurity",
    skills: [
      "Network Security",
      "Linux",
      "Ethical Hacking",
      "Security Fundamentals",
      "Web Security",
    ],
  },
  {
    title: "Programming",
    skills: ["Python", "C++", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "AI / ML",
    skills: [
      "Python for AI/ML",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Machine Learning fundamentals",
    ],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Linux", "VS Code", "DaVinci Resolve"],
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
    period: "Ongoing",
    title: "AI/ML Python Teacher — Intern",
    institution: "SCEF Institute",
    description:
      "Teaching Python and AI/ML fundamentals as an intern — hands-on sessions, practical exercises, and mentoring students through core programming concepts.",
  },
  {
    period: "Present",
    title: "B.Tech — Cybersecurity",
    institution: "Quantum University",
    description:
      "Building foundational expertise in defensive security, systems thinking, and secure software development.",
  },
  {
    period: "Past",
    title: "Internship",
    institution: "Softpool Technologies",
    description:
      "Industry internship gaining practical exposure to software development and professional engineering workflows.",
  },
  {
    period: "Past",
    title: "B.Tech — CSE (AI/ML)",
    institution: "Hindustan University",
    institutionUrl: "https://hindustanuniv.ac.in/",
    description:
      "Undergraduate program in Computer Science and Engineering with focus on Artificial Intelligence and Machine Learning.",
  },
];

export const BUILDING_ITEMS = [
  {
    id: "01",
    label: "Linux",
    description:
      "Building and learning how operating systems work from the ground up.",
  },
  {
    id: "02",
    label: "AI",
    description:
      "Exploring how intelligent systems can move beyond traditional chatbot interfaces.",
  },
  {
    id: "03",
    label: "Cybersecurity",
    description:
      "Developing deeper expertise in defensive security, systems and secure software.",
  },
] as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "FAQ", href: "#faq" },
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
    problem: "Standard Linux distributions are broad; I wanted a tighter base for security experiments.",
    goal: "Build a custom distribution focused on security tooling and room for future AI integration.",
    approach: "Research base system components, package selection, and hardening options.",
    technologies: ["Linux", "Shell", "System configuration"],
    securityNotes: "Prioritizing minimal attack surface and controlled package selection.",
    implementation: "Currently in development — documenting architecture and build steps.",
    challenges: "Balancing usability with a security-focused minimal setup.",
    results: "Work in progress.",
    future: "Continue iteration on base system, tooling, and documentation.",
  },
  "02": {
    problem: "Most AI interfaces stop at chat-style interaction.",
    goal: "Explore a more capable AI system architecture beyond a simple chatbot.",
    approach: "Research model integration patterns, tooling, and system boundaries.",
    technologies: ["Python", "AI/ML fundamentals"],
    securityNotes: "Considering data handling and safe execution boundaries early.",
    implementation: "Research and prototyping phase.",
    challenges: "Scope management while learning core AI system concepts.",
    results: "Early-stage research project.",
    future: "Define clearer modules and testable milestones.",
  },
  "03": {
    problem: "Secure environments and intelligent tooling are often treated separately.",
    goal: "Concept for a secure Linux environment with system-level intelligent capabilities.",
    approach: "Long-term planning around OS security, automation, and controlled AI access.",
    technologies: ["Linux", "Cybersecurity", "Systems"],
    securityNotes: "Security-first design is the starting point for this concept.",
    implementation: "Future project — currently documented as a direction.",
    challenges: "Requires deeper systems and security knowledge before implementation.",
    results: "Concept stage.",
    future: "Break into smaller milestones once foundational skills are in place.",
  },
  "04": {
    problem: "Need practical experience with ML workflow from raw data to prediction.",
    goal: "Build a house price prediction model with clear preprocessing and evaluation.",
    approach: "Dataset cleaning, visualization, model training, and result review.",
    technologies: ["Python", "Pandas", "Matplotlib", "Scikit-learn basics"],
    securityNotes: "Not security-focused; used as a structured ML learning exercise.",
    implementation: "Completed as an experimental academic-style project.",
    challenges: "Feature selection and understanding model limitations on small datasets.",
    results: "Working experimental pipeline — not production-grade.",
    future: "Improve evaluation methodology and try additional models.",
  },
};

export const FAQ_ITEMS = [
  {
    question: "What does Abhinav focus on?",
    answer:
      "Cybersecurity, with active interest in AI/ML, Linux, systems programming, and secure software development.",
  },
  {
    question: "What technologies does he work with?",
    answer:
      "Python, C++, JavaScript, HTML/CSS, Linux, Git, and common AI/ML libraries such as NumPy and Pandas.",
  },
  {
    question: "Is he available for internships or projects?",
    answer:
      "Yes — open to internships, collaborations, and technical projects related to security, AI/ML, or systems work.",
  },
  {
    question: "What cybersecurity areas interest him?",
    answer:
      "Network security fundamentals, Linux hardening, web security basics, ethical hacking concepts, and defensive security.",
  },
  {
    question: "What is he currently building?",
    answer:
      "Linux/systems learning, AI experimentation beyond basic chat interfaces, and deeper defensive security practice.",
  },
] as const;
