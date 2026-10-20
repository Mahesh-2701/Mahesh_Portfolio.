# Mahesh — Full Stack Developer & AI Engineering Portfolio

A modern, high-performance developer portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Framer Motion**, and **Tailwind CSS**. Designed with a high-contrast dark aesthetic, fluid responsive layouts, interactive project mockups, an interactive in-page PDF resume viewer, and production AI engineering highlights.

---

## ⚡ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) (Turbopack, App Router, SSR & Static Pre-rendering)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict typing)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & Vanilla CSS custom design tokens
- **Animations**: [Framer Motion](https://www.framer.com/motion/) (Scroll-driven reveals, interactive drawer, spring physics)
- **Icons**: [Lucide React](https://lucide.dev)
- **SEO & Metadata**: JSON-LD Structured Data, Dynamic OpenGraph metadata, `robots.txt`, and auto-generated `sitemap.xml`

---

## 🚀 Key Features

1. **Interactive In-Page Resume Viewer Modal**:
   - Preview Mahesh's verified 2026 Resume PDF directly inside the app with backdrop blur.
   - 1-click direct download (`Mahesh_Resume.pdf`) and new tab launcher.
   - Fully keyboard accessible (`Esc` key dismiss, focus trapping, click-outside dismissal).

2. **Core Technical Competencies (Filterable & Searchable)**:
   - Full stack application technologies, specialized AI engineering (LLMs, Agentic AI, RAG, LangChain, MCP), relational & document databases, and cloud infra.
   - Real-time search and category filtering with reactive counters.

3. **Production Projects & Systems Architecture**:
   - **Vizuna**: AI-powered workplace reflection platform (Next.js, Supabase Edge Functions, LLM integration, PostgreSQL RLS).
   - **Thirai Flix**: Multilingual OTT streaming engine (NestJS, PostgreSQL, multi-track audio, adaptive bitrate HLS/DASH).
   - **AI Food Discovery**: RAG-assisted dining platform with real-time WebSockets and geo-spatial MongoDB indexing.

4. **Honors & Autonomous Automations Spotlight**:
   - Company-wide **Best Employee of the Month — April 2026** recognition at Dot Com Infoway.
   - Practical **Hermes Agent, OpenClaw & n8n** agentic automation pipelines reducing developer triage by 80%.
   - Sub-150ms p99 query latency tuning and PostgreSQL Row-Level Security.

5. **Recruiter & Hiring FAQ**:
   - Direct answers to common technical screening questions (notice period, relocation, core stack, and delivery autonomy).
   - Fast-Track Recruiter card with 1-tap WhatsApp chat dispatch and direct email launch.

6. **Interactive Developer CLI Console**:
   - Floating terminal with command execution (`help`, `skills`, `projects`, `contact`, `resume`, `clear`).

---

## 📁 Project Structure

```bash
├── app/
│   ├── favicon.ico
│   ├── globals.css         # Global design tokens, layout grids & typography
│   ├── layout.tsx          # Root layout with SEO metadata & JSON-LD
│   ├── page.tsx            # Main portfolio composition
│   ├── robots.ts           # Search engine crawling rules
│   └── sitemap.ts          # Automated sitemap generator
├── components/
│   ├── layout/
│   │   ├── Navigation.tsx  # Responsive desktop nav & animated mobile drawer
│   │   └── Footer.tsx      # System status ribbon & engineering links
│   ├── motion/
│   │   └── index.tsx       # Reusable Framer Motion variants & Reveal wrapper
│   ├── projects/
│   │   └── ProjectVisual.tsx # Interactive mockups & architecture diagrams
│   ├── sections/
│   │   ├── Hero.tsx        # High-impact introduction & CTAs
│   │   ├── HeroVisual.tsx  # Dynamic interactive visual showcase
│   │   ├── Skills.tsx      # Filterable skills catalog
│   │   ├── Projects.tsx    # Selected engineering case studies
│   │   ├── About.tsx       # Engineering philosophy & system architecture
│   │   ├── Experience.tsx  # Production timeline & milestone tracker
│   │   ├── Achievements.tsx# Verified honors & agentic automation spotlight
│   │   ├── Principles.tsx  # Core software development principles
│   │   ├── Education.tsx   # Academic background & coursework
│   │   ├── RecruiterFAQ.tsx# Interactive hiring accordion & fast-track card
│   │   └── Contact.tsx     # Direct connection channels & WhatsApp launcher
│   └── ui/
│       ├── InteractiveConsole.tsx # Developer terminal emulator
│       └── ResumeModal.tsx        # Interactive in-page PDF viewer modal
├── data/
│   └── profile.ts          # Structured single source of truth data
└── public/
    └── Mahesh_Resume.pdf   # Verified 2026 downloadable resume
```

---

## 🛠️ Getting Started Locally

### Prerequisites

- [Node.js](https://nodejs.org) (v18.18.0 or newer recommended)
- `npm` or `yarn` or `pnpm`

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Mahesh-2701/Mahesh_Portfolio..git
   cd Mahesh_Portfolio.
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Production Build

To build the project for production and test static export:

```bash
npm run build
npm run start
```

---

## 📬 Contact & Connect

- **Engineer**: Mahesh
- **Role**: Full Stack Developer | AI Engineering
- **Company**: Dot Com Infoway
- **Email**: [maheshmdu27@gmail.com](mailto:maheshmdu27@gmail.com)
- **Phone / WhatsApp**: [+91 6379854894](https://wa.me/916379854894)
- **LinkedIn**: [linkedin.com/in/mahesh-v27](https://linkedin.com/in/mahesh-v27)
- **GitHub**: [github.com/Mahesh-2701](https://github.com/Mahesh-2701)

---

## 📄 License

This project is open-source under the [MIT License](LICENSE).
