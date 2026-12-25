import type { Metadata } from "next";
import { Sora, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mahesh-portfolio-snowy-zeta.vercel.app"),
  title: {
    default: "Mahesh.dev | Full Stack Developer & AI Engineering Specialist",
    template: "%s | Mahesh.dev",
  },
  description:
    "Portfolio of Mahesh (Mahesh.dev), Full Stack Developer & AI Engineer at Dot Com Infoway. Builder of 916 Matrix, Vizuna, 916 Magic, and CraveCart using React, Next.js, TypeScript, NestJS, Supabase, RAG, and Agentic AI.",
  applicationName: "Mahesh.dev Portfolio",
  authors: [{ name: "Mahesh", url: "https://github.com/Mahesh-2701" }],
  generator: "Next.js",
  keywords: [
    "Mahesh",
    "Mahesh.dev",
    "Mahesh Developer",
    "Full Stack Developer",
    "AI Engineer India",
    "Dot Com Infoway",
    "916 Matrix",
    "916 Magic",
    "Vizuna",
    "CraveCart",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Node.js Backend Engineer",
    "NestJS",
    "FastAPI",
    "Supabase Developer",
    "PostgreSQL",
    "Agentic AI",
    "RAG",
    "LangChain",
    "MCP",
    "Hermes Agent",
    "Vector Search",
    "AWS EC2",
  ],
  creator: "Mahesh",
  publisher: "Mahesh",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/icon.svg" }],
  },
  openGraph: {
    title: "Mahesh.dev | Full Stack Developer & AI Engineering Specialist",
    description:
      "Crafting production web applications, high-throughput backend microservices, and practical AI workflows at Dot Com Infoway.",
    url: "https://mahesh-portfolio-snowy-zeta.vercel.app",
    siteName: "Mahesh.dev Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahesh.dev | Full Stack Developer & AI Engineering Specialist",
    description:
      "Full Stack & AI Engineer crafting production systems, Agentic AI workflows, and distributed backends.",
    creator: "@mahesh",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://mahesh-portfolio-snowy-zeta.vercel.app/#person",
      name: "Mahesh",
      alternateName: "Mahesh.dev",
      jobTitle: "Full Stack Developer | AI Engineer",
      worksFor: {
        "@type": "Organization",
        name: "Dot Com Infoway",
        url: "https://www.dotcominfoway.com",
      },
      url: "https://mahesh-portfolio-snowy-zeta.vercel.app",
      email: "mailto:maheshmdu27@gmail.com",
      sameAs: [
        "https://linkedin.com/in/mahesh-v27",
        "https://github.com/Mahesh-2701",
      ],
      address: {
        "@type": "PostalAddress",
        addressCountry: "India",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "The Madura College",
      },
      knowsAbout: [
        "Full Stack Web Development",
        "Artificial Intelligence",
        "Generative AI",
        "Large Language Models (LLMs)",
        "Retrieval-Augmented Generation (RAG)",
        "Agentic AI",
        "Model Context Protocol (MCP)",
        "React.js",
        "Next.js",
        "TypeScript",
        "Node.js",
        "NestJS",
        "FastAPI",
        "PostgreSQL",
        "MongoDB",
        "Supabase",
        "Amazon Web Services (AWS)",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://mahesh-portfolio-snowy-zeta.vercel.app/#website",
      url: "https://mahesh-portfolio-snowy-zeta.vercel.app",
      name: "Mahesh.dev Portfolio",
      description:
        "Personal developer portfolio of Mahesh - Full Stack & AI Engineer.",
      publisher: {
        "@id": "https://mahesh-portfolio-snowy-zeta.vercel.app/#person",
      },
    },
    {
      "@type": "ItemList",
      name: "Selected Engineering Projects",
      itemListElement: [
        {
          "@type": "SoftwareApplication",
          position: 1,
          name: "916 Matrix — AI Video Studio",
          applicationCategory: "MultimediaApplication",
          url: "https://matrix.916studio.in/",
        },
        {
          "@type": "SoftwareApplication",
          position: 2,
          name: "Vizuna — AI Self-Improvement Platform",
          applicationCategory: "BusinessApplication",
          url: "https://vizuna.com/",
        },
        {
          "@type": "SoftwareApplication",
          position: 3,
          name: "916 Magic — Multilingual OTT Streaming Platform",
          applicationCategory: "EntertainmentApplication",
          url: "https://www.magic.916studio.in/",
        },
        {
          "@type": "SoftwareApplication",
          position: 4,
          name: "CraveCart — AI Food Discovery & Ordering Platform",
          applicationCategory: "LifestyleApplication",
          url: "https://cravecart-frontend-phi.vercel.app/",
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#090805" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
