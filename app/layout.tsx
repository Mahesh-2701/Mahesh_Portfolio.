import type { Metadata } from "next";
import { Space_Grotesk, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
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
  metadataBase: new URL("https://mahesh-portfolio.vercel.app"),
  title: {
    default: "Mahesh | Full Stack Developer & AI Engineering Specialist",
    template: "%s | Mahesh",
  },
  description:
    "Official portfolio of Mahesh, a Full Stack Developer & AI Engineer at Dot Com Infoway. Specializing in React, Next.js, TypeScript, Node.js, NestJS, Supabase, Agentic AI, LLM workflows, and high-concurrency systems.",
  applicationName: "Mahesh Portfolio",
  authors: [{ name: "Mahesh", url: "https://github.com/Mahesh-2701" }],
  generator: "Next.js",
  keywords: [
    "Mahesh",
    "Mahesh Developer",
    "Full Stack Developer",
    "AI Engineer India",
    "Dot Com Infoway",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Node.js Backend Engineer",
    "NestJS",
    "Supabase Developer",
    "PostgreSQL",
    "Agentic AI",
    "RAG",
    "LangChain",
    "Vector Search",
    "Madurai Developer",
    "Tamil Nadu Software Engineer",
    "AWS EC2",
    "FastAPI",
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
    title: "Mahesh | Full Stack Developer & AI Engineering Specialist",
    description:
      "Crafting production web applications, high-throughput backend microservices, and practical AI workflows at Dot Com Infoway.",
    url: "https://mahesh-portfolio.vercel.app",
    siteName: "Mahesh Developer Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahesh | Full Stack Developer & AI Engineering Specialist",
    description:
      "Full Stack & AI Engineer crafting production systems, Agentic workflows, and distributed backends.",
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
      "@id": "https://mahesh-portfolio.vercel.app/#person",
      name: "Mahesh",
      jobTitle: "Full Stack Developer | AI Engineer",
      worksFor: {
        "@type": "Organization",
        name: "Dot Com Infoway",
        url: "https://www.dotcominfoway.com",
      },
      url: "https://mahesh-portfolio.vercel.app",
      sameAs: [
        "https://linkedin.com/in/mahesh-v27",
        "https://github.com/Mahesh-2701",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Madurai",
        addressRegion: "Tamil Nadu",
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
        "React.js",
        "Next.js",
        "TypeScript",
        "Node.js",
        "NestJS",
        "PostgreSQL",
        "MongoDB",
        "Supabase",
        "Amazon Web Services (AWS)",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://mahesh-portfolio.vercel.app/#website",
      url: "https://mahesh-portfolio.vercel.app",
      name: "Mahesh Portfolio",
      description:
        "Personal developer portfolio of Mahesh - Full Stack & AI Engineer.",
      publisher: {
        "@id": "https://mahesh-portfolio.vercel.app/#person",
      },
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
      className={`${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#0B0C0E" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
