export const profile = {
  name: "Mahesh",
  title: "Full Stack Developer | AI Engineering",
  location: "India",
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
  previewImage?: string;
  allowLiveEmbed?: boolean;
  ctaText: string;
  ctaDisabled?: boolean;
}

export const projects: Project[] = [
  {
    id: "916-matrix",
    index: "01",
    title: "916 Matrix",
    subtitle: "AI Video Studio & Multi-Modal Media Generation Platform",
    category: "professional",
    role: "Full Stack & AI Engineer",
    badge: "AI Video Studio",
    description:
      "An AI video generation platform powering Text-to-Video, Image-to-Video, Text-to-Image, video upscaling, and voice generation workflows with credit management, generation tracking, and an admin CMS.",
    contributions: [
      "Contributed to an AI video generation platform using TypeScript, Vue 3, Next.js, Express 5, PostgreSQL, and S3-compatible storage.",
      "Worked on AI media workflows including Text-to-Video, Image-to-Video, Text-to-Image, video upscaling, and voice generation, with credit management and generation tracking.",
      "Developed React and Express-based admin CMS features for model pricing, credit controls, and support tickets; worked with FFmpeg video processing.",
    ],
    technologies: [
      "TypeScript",
      "Vue 3",
      "Next.js",
      "Express 5",
      "PostgreSQL",
      "S3 Storage",
      "FFmpeg",
    ],
    metrics: [
      { label: "AI Workflows", value: "T2V • I2V • T2I • Voice" },
      { label: "Media Engine", value: "FFmpeg + S3" },
      { label: "Stack", value: "Next.js • Vue 3 • Express 5" },
    ],
    architectureHighlights: [
      "Multi-modal AI media pipeline orchestrating Text-to-Video, Image-to-Video, upscaling, and voice synthesis",
      "Credit management ledger and real-time generation tracking backed by PostgreSQL",
      "React and Express 5 admin CMS for dynamic model pricing, credit controls, and support tickets",
      "FFmpeg video processing and S3-compatible object storage for scalable media asset delivery",
    ],
    websiteUrl: "https://matrix.916studio.in/",
    websiteLabel: "matrix.916studio.in",
    previewImage: "/projects/916-matrix.jpg",
    allowLiveEmbed: false,
    ctaText: "Visit 916 Matrix",
  },
  {
    id: "vizuna",
    index: "02",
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
      "Support AI-enabled application workflows across web and mobile experiences for iOS and Android.",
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
      "Client UI (Next.js) with responsive reactive reflection stages",
      "Supabase Edge Functions acting as low-latency gateway to LLM endpoints",
      "Row-Level Security (RLS) policies enforcing multi-tenant reflection privacy",
      "Synchronous vector & state management between mobile and web clients",
    ],
    websiteUrl: "https://vizuna.com/",
    websiteLabel: "vizuna.com",
    previewImage: "/projects/vizuna.jpg",
    allowLiveEmbed: false,
    ctaText: "Visit Vizuna",
  },
  {
    id: "916-magic",
    index: "03",
    title: "916 Magic",
    subtitle: "Multilingual OTT Streaming & Video Asset Distribution Platform",
    category: "professional",
    role: "Backend & Streaming Engineer",
    badge: "High-Throughput OTT",
    description:
      "An OTT streaming platform architected for multilingual content distribution, delivering synchronized multi-track audio and multiple video formats with low-latency playback.",
    contributions: [
      "Develop an OTT streaming platform using NestJS and PostgreSQL to support video content management and streaming-related backend services.",
      "Build backend APIs for managing video metadata, multilingual audio tracks, and multiple video formats to support flexible playback experiences.",
      "Focus on low-latency video playback through efficient API design, database queries, and integration with video delivery and streaming workflows.",
    ],
    technologies: [
      "NestJS",
      "PostgreSQL",
      "Video Streaming",
      "REST APIs",
      "Node.js",
      "TypeScript",
    ],
    metrics: [
      { label: "Audio Tracks", value: "Multilingual" },
      { label: "Playback", value: "Low-Latency Adaptive" },
      { label: "Backend Core", value: "NestJS / Postgres" },
    ],
    architectureHighlights: [
      "Modular NestJS microservice handling video metadata, manifests, and entitlements",
      "PostgreSQL schema with composite indexing for sub-10ms catalog search queries",
      "Dynamic multilingual audio-stream track switching without playback interrupts",
      "Multi-format video delivery and streaming workflow integration",
    ],
    websiteUrl: "https://www.magic.916studio.in/",
    websiteLabel: "magic.916studio.in",
    previewImage: "/projects/916-magic.jpg",
    ctaText: "Visit 916 Magic",
  },
  {
    id: "food-discovery",
    index: "04",
    title: "AI-Powered Food Discovery & Ordering",
    subtitle: "Smart Geo-Spatial Restaurant Discovery with RAG Assistant",
    category: "personal",
    role: "Full Stack Architect",
    badge: "AI RAG & Realtime",
    description:
      "A food discovery and ordering application with AI-driven recommendations for popular local dishes and budget-conscious choices, real-time WebSockets, map-based discovery, and a RAG chatbot.",
    contributions: [
      "Build a food discovery and ordering application with AI-driven recommendations for popular local dishes and budget-conscious food choices.",
      "Develop frontend and backend functionality using React.js, Node.js, and MongoDB, with WebSockets for real-time communication.",
      "Integrate a RAG-based AI chatbot that retrieves current database records to answer questions about company information and order status.",
      "Integrate map-based location services to support nearby restaurant discovery and location-aware recommendations.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "MongoDB",
      "WebSockets",
      "RAG Architecture",
      "Location Maps",
    ],
    metrics: [
      { label: "AI Architecture", value: "RAG + Live DB" },
      { label: "Realtime Sync", value: "WebSockets" },
      { label: "Discovery", value: "Map-Based Radius" },
    ],
    architectureHighlights: [
      "Context-aware RAG chatbot grounding LLM answers in live MongoDB order and menu records",
      "Full-duplex WebSocket server dispatching instant order preparation status changes",
      "Map-based geo-indexing for low-latency nearby restaurant discovery",
      "AI-driven recommendation engine for popular local dishes and budget-conscious dining",
    ],
    websiteUrl: "https://cravecart-frontend-phi.vercel.app/",
    websiteLabel: "CraveCart.in",
    previewImage: "/projects/cravecart.jpg",
    ctaText: "Visit CraveCart",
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
      "Contribute to multiple production applications, including 916 Matrix, 916 Magic, and Vizuna, developing full-stack features, backend services, and AI-powered workflows across diverse products.",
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
      "I am based in India. I am highly comfortable and experienced with remote-first collaboration across timezones, open to hybrid setups, and receptive to relocation for high-conviction engineering roles in major tech hubs.",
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

