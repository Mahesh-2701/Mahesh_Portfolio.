import Navigation from "@/components/layout/Navigation";
import Hero from "@/components/sections/Hero";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Achievements from "@/components/sections/Achievements";
import Principles from "@/components/sections/Principles";
import Education from "@/components/sections/Education";
import RecruiterFAQ from "@/components/sections/RecruiterFAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import InteractiveConsole from "@/components/ui/InteractiveConsole";
import ResumeModal from "@/components/ui/ResumeModal";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-[var(--accent-dim)] selection:text-[var(--accent)]">
      {/* Fixed Header Navigation */}
      <Navigation />

      {/* Main Content Area */}
      <main id="main-content">
        {/* 1. Hero Overview */}
        <Hero />

        {/* 2. Skills Section (Technical Stack) */}
        <Skills />

        {/* 3. Selected Projects with interactive mockups */}
        <Projects />

        {/* 4. About & Systems Architecture */}
        <About />

        {/* 5. Production Experience */}
        <Experience />

        {/* 6. Verified Honors & Agentic Automations */}
        <Achievements />

        {/* 7. Principles & Philosophy */}
        <Principles />

        {/* 8. Academic Foundation */}
        <Education />

        {/* 9. Recruiter & Founder FAQ ("Working with Mahesh") */}
        <RecruiterFAQ />

        {/* 10. Contact & Connect */}
        <Contact />
      </main>

      {/* Engineering Footer */}
      <Footer />

      {/* Interactive In-Page Resume PDF Viewer Modal */}
      <ResumeModal />

      {/* Interactive Developer CLI Terminal */}
      <InteractiveConsole />
    </div>
  );
}
