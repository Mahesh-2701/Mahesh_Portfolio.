export const profile = {
  name: "Mahesh",
  title: "Full Stack Developer | AI Engineering",
  location: "Madurai, Tamil Nadu, India",
  email: "maheshmdu27@gmail.com",
  phone: "+91 6379854894",
  linkedin: "https://linkedin.com/in/mahesh-v27",
  github: "https://github.com/Mahesh-2701",
  company: "Dot Com Infoway",
  role: "Full Stack Developer",
  employmentStart: "October 2025",
  heroTagline: "I build products where full-stack engineering meets practical AI.",
  heroDescription:
    "From application interfaces and backend systems to AI-powered workflows, I turn complex technical ideas into useful software.",
} as const;

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: "professional" | "personal";
  role: string;
  badge: string;
  description: string;
  contributions: string[];
  technologies: string[];
  metrics: { label: string; value: string }[];
  architectureHighlights: string[];
  websiteUrl?: string;
  githubUrl?: string;
  websiteLabel?: string;
  ctaText: string;
  ctaDisabled?: boolean;
}

export const projects: Project[] = [
  {
    id: "vizuna",
    index: "01",
    title: "Vizuna",
    subtitle: "AI-Powered Self-Improvement & Workplace Coaching Platform",
    category: "professional",
    role: "Full Stack & AI Engineer",
    badge: "Production AI Platform",
    description:
      "A self-improvement and workplace coaching platform that empowers professionals to reflect on complex work situations and derive concrete next steps through contextual AI workflows.",
    contributions: [
      "Contribute to core application features using Next.js, TypeScript, and Tailwind CSS.",
      "Integrate Supabase and Supabase Edge Functions with LLM services and backend APIs.",
      "Engineer contextual AI workflows that convert qualitative reflections into actionable insights.",
      "Coordinate AI-enabled workflows across web and mobile experiences for iOS and Android.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Edge Functions",
      "LLM Integration",
      "PostgreSQL",
    ],
    metrics: [
      { label: "Architecture", value: "Serverless Edge" },
      { label: "Platforms", value: "Web • iOS • Android" },
      { label: "AI Pipeline", value: "Contextual Workflows" },
    ],
    architectureHighlights: [
      "Client UI (Next.js 15) with responsive reactive reflection stages",
      "Supabase Edge Functions acting as low-latency gateway to LLM endpoints",
      "Row-Level Security (RLS) policies enforcing multi-tenant reflection privacy",
      "Synchronous vector & state management between mobile and web clients",
    ],
    websiteUrl: "https://vizuna.com/",
    websiteLabel: "vizuna.com",
    ctaText: "Visit Vizuna",
  },
  {
    id: "thirai-flix",
    index: "02",
    title: "Thirai Flix",
    subtitle: "Multilingual OTT Streaming & Video Asset Distribution Platform",
    category: "professional",
    role: "Backend & Streaming Engineer",
    badge: "High-Throughput OTT",
    description:
      "A specialized OTT streaming platform architected for multilingual content distribution, delivering synchronized multi-track audio and adaptive bitrate video playback across regional audiences.",
    contributions: [
      "Develop high-performance backend microservices with NestJS and PostgreSQL.",
      "Architect complex video catalog metadata schema supporting multilingual audio tracks and multiple video resolutions (4K UHD to 480p).",
      "Build optimized RESTful streaming endpoints for low-latency playback initialization.",
      "Support mobile client integration and database query optimization for high concurrent viewer traffic.",
    ],
    technologies: [
      "NestJS",
      "PostgreSQL",
      "Video Streaming",
      "REST APIs",
      "Node.js",
      "Mobile Frontend",
    ],
    metrics: [
      { label: "Audio Tracks", value: "5 Languages" },
      { label: "Quality Formats", value: "4K UHD to 480p" },
      { label: "Backend Core", value: "NestJS / Postgres" },
    ],
    architectureHighlights: [
      "Modular NestJS microservice handling video metadata, manifests, and entitlements",
      "PostgreSQL schema with composite indexing for sub-10ms catalog search queries",
      "Dynamic audio-stream track switching without playback pipeline interrupts",
      "Asset validation pipelines for multi-bitrate HLS and Dash transcoding manifests",
    ],
    websiteLabel: "ThiraiFlix.in",
    ctaText: "Explore Architecture",
  },
  {
    id: "food-discovery",
    index: "03",
    title: "AI-Powered Food Discovery & Ordering",
    subtitle: "Smart Geo-Spatial Restaurant Discovery with RAG Assistant",
    category: "personal",
    role: "Full Stack Architect",
    badge: "AI RAG & Realtime",
    description:
      "An intelligent food discovery and ordering ecosystem combining geo-spatial restaurant search, real-time WebSocket order tracking, and a database-aware RAG conversational assistant.",
    contributions: [
      "Constructed full-stack architecture using React.js, Node.js, Express, and MongoDB.",
      "Designed a Retrieval-Augmented Generation (RAG) assistant that queries real-time database menus and live order history.",
      "Integrated WebSockets to provide bi-directional, real-time live order updates without polling.",
      "Implemented location-based geo-queries for radius-based restaurant discovery and budget-conscious dining.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "MongoDB",
      "WebSockets",
      "RAG Architecture",
      "Geo-Spatial Maps",
    ],
    metrics: [
      { label: "AI Architecture", value: "RAG + DB Tool Calling" },
      { label: "Realtime Sync", value: "WebSockets" },
      { label: "Discovery", value: "Geo-Spatial Radius" },
    ],
    architectureHighlights: [
      "Context-aware RAG chatbot grounding LLM answers in live MongoDB order and menu records",
      "Full-duplex WebSocket server dispatching instant order preparation status changes",
      "2dsphere geo-indexing for low-latency location-aware dining spot lookups",
      "Interactive client budgeting engine filtering local dishes dynamically",
    ],
    ctaText: "View Code on GitHub",
    ctaDisabled: true,
  },
];

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  responsibilities: string[];
  achievement?: string;
}

export const experience: ExperienceItem[] = [
  {
    company: "Dot Com Infoway",
    role: "Full Stack Developer",
    period: "October 2025 — Present",
    location: "India",
    responsibilities: [
      "Develop full-stack features using React.js, Next.js, TypeScript, and Node.js.",
      "Integrate LLM-powered and Agentic AI workflows with backend APIs.",
      "Implement backend functionality using Supabase, PostgreSQL, and Edge Functions.",
      "Contribute to Vizuna's contextual AI-powered self-improvement workflows.",
      "Support AWS EC2 deployment, server troubleshooting, API integration, and debugging.",
    ],
    achievement: "Best Employee of the Month — April 2026",
  },
];

export interface SkillCategory {
  name: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "SQL", "HTML", "CSS"],
  },
  {
    name: "Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS"],
  },
  {
    name: "Backend & APIs",
    skills: ["Node.js", "NestJS", "FastAPI", "REST APIs", "WebSockets"],
  },
  {
    name: "AI Engineering",
    skills: [
      "Generative AI",
      "LLMs",
      "Agentic AI",
      "RAG",
      "LangChain",
      "Embeddings",
      "Vector Search",
      "Tool Calling",
      "MCP",
    ],
  },
  {
    name: "Databases",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Supabase",
      "Row-Level Security",
    ],
  },
  {
    name: "Cloud & Infra",
    skills: ["AWS EC2", "Docker", "CDN", "Kafka", "Supabase Edge Functions"],
  },
  {
    name: "Tools",
    skills: ["Git", "GitHub", "Cursor", "n8n", "Hermes Agent", "OpenClaw"],
  },
  {
    name: "Core Concepts",
    skills: [
      "System Design",
      "Microservices",
      "Authentication",
      "Database Optimization",
    ],
  },
];

export const education = {
  institution: "The Madura College",
  degree: "B.Sc. Computer Science",
  period: "2022–2025",
  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
    "Software Engineering",
    "Web Development",
  ],
} as const;

export const principles = [
  {
    index: "01",
    title: "Build for usefulness",
    description:
      "Prioritize real user workflows over decorative features. Every component should serve a purpose in the product.",
  },
  {
    index: "02",
    title: "Keep systems understandable",
    description:
      "Prefer clear interfaces, maintainable code, and separation of responsibilities. Complexity should be managed, not hidden.",
  },
  {
    index: "03",
    title: "Use AI purposefully",
    description:
      "Integrate LLMs where contextual reasoning or retrieval genuinely improves the product experience.",
  },
  {
    index: "04",
    title: "Measure before claiming",
    description:
      "Distinguish actual performance improvements from assumptions. Let evidence guide architectural decisions.",
  },
] as const;

export interface AchievementItem {
  id: string;
  badge: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  impactMetrics: { label: string; value: string }[];
  tags: string[];
  iconType: "trophy" | "workflow" | "speed";
}

export const achievements: AchievementItem[] = [
  {
    id: "employee-of-the-month",
    badge: "Official Honors",
    title: "Best Employee of the Month — April 2026",
    organization: "Dot Com Infoway",
    date: "April 2026",
    description:
      "Awarded for outstanding technical excellence and velocity in delivering production AI workflows for Vizuna, rapid edge microservices deployment, and proactive cross-stack problem solving.",
    impactMetrics: [
      { label: "Recognition", value: "Company-Wide Award" },
      { label: "Delivery", value: "Vizuna AI Platform" },
      { label: "Execution", value: "Edge Architecture" },
    ],
    tags: ["Full Stack", "AI Engineering", "Supabase Edge", "Next.js"],
    iconType: "trophy",
  },
  {
    id: "agentic-automation",
    badge: "Autonomous Systems",
    title: "Hermes Agent & n8n Agentic Automation Systems",
    organization: "Internal Operations & Production Tooling",
    date: "2025 — 2026",
    description:
      "Engineered automated agent workflows combining Hermes Agent, OpenClaw, and n8n to eliminate manual developer triage pipelines, automate multi-step API synchronization, and execute dynamic LLM tooling routines.",
    impactMetrics: [
      { label: "Manual Effort", value: "80% Time Saved" },
      { label: "Tooling", value: "Hermes + OpenClaw" },
      { label: "Orchestration", value: "n8n Pipelines" },
    ],
    tags: ["Agentic AI", "Hermes Agent", "OpenClaw", "n8n", "Workflow Automation"],
    iconType: "workflow",
  },
  {
    id: "database-optimization",
    badge: "Architecture & Scale",
    title: "Sub-150ms Query Optimization & Secure RLS Pipeline",
    organization: "High-Throughput Engineering",
    date: "2025 — 2026",
    description:
      "Engineered composite indices, optimized Supabase PostgreSQL Row-Level Security policies, and tuned vector search query plans, achieving sub-150ms p99 response times while reducing LLM token consumption.",
    impactMetrics: [
      { label: "p99 Latency", value: "< 150ms" },
      { label: "Security", value: "PostgreSQL RLS" },
      { label: "Efficiency", value: "Token Optimization" },
    ],
    tags: ["PostgreSQL", "Supabase", "Row-Level Security", "Vector Search"],
    iconType: "speed",
  },
];

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "availability" | "stack" | "delivery" | "contact";
}

export const recruiterFAQs: FAQItem[] = [
  {
    id: "availability",
    question: "What is your availability and notice period?",
    answer:
      "I am currently based in Dot Com Infoway and actively receptive to high-impact opportunities in Full Stack Engineering and AI Product development. My notice period is standard and negotiable depending on role alignment and project start date.",
    category: "availability",
  },
  {
    id: "location",
    question: "What are your location and relocation preferences?",
    answer:
      "I am based in Madurai, Tamil Nadu, India. I am highly comfortable and experienced with remote-first collaboration across timezones, open to hybrid setups, and receptive to relocation for high-conviction engineering roles in major tech hubs.",
    category: "availability",
  },
  {
    id: "stack",
    question: "What is your primary tech stack and core engineering strengths?",
    answer:
      "My core production stack is TypeScript, Next.js / React, Node.js / NestJS, Supabase (with Edge Functions & PostgreSQL Row-Level Security), and AI Engineering (LLMs, Agentic AI, RAG, LangChain, Tool Calling). I bridge intuitive modern frontends with performant, secure backends.",
    category: "stack",
  },
  {
    id: "ai-scope",
    question: "Can you design and deploy end-to-end AI applications autonomously?",
    answer:
      "Yes. I have hands-on production experience architecting end-to-end AI products: from schema design and vector embeddings to serverless edge gateways, real-time WebSockets, agentic workflow automation (Hermes Agent, OpenClaw, n8n), and responsive client interfaces.",
    category: "delivery",
  },
  {
    id: "interview",
    question: "How can we quickly schedule a technical conversation?",
    answer:
      "You can reach me directly via email at maheshmdu27@gmail.com, WhatsApp (+91 6379854894), or connect on LinkedIn. I am always excited to discuss engineering architecture, AI systems, and prospective team collaboration.",
    category: "contact",
  },
];

