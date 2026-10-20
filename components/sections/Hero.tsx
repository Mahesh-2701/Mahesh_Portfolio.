"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowRight, FileText } from "lucide-react";
import { WordReveal, Reveal, fadeUp, fadeIn } from "../motion";
import HeroVisual from "./HeroVisual";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      ref={ref}
      id="hero"
      className="hero-section"
    >
      {/* Background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(var(--divider-subtle) 1px, transparent 1px),
            linear-gradient(90deg, var(--divider-subtle) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          opacity: 0.4,
          maskImage: "radial-gradient(ellipse 70% 50% at 50% 50%, black, transparent)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 50% at 50% 50%, black, transparent)",
        }}
      />

      {/* Accent glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.07 } : {}}
        transition={{ duration: 2, delay: 0.5 }}
        style={{
          position: "absolute",
          top: "10%",
          right: "5%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "var(--accent)",
          filter: "blur(120px)",
          pointerEvents: "none",
        }}
      />

      <div
        className="section-container"
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
        }}
      >
        {/* Main content grid */}
        <div className="hero-grid">
          {/* Left — Text */}
          <div style={{ maxWidth: 680 }}>
            {/* Eyebrow */}
            <Reveal variants={fadeIn} delay={0.2}>
              <div
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "var(--fs-mono)",
                  color: "var(--accent)",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  marginBottom: "clamp(0.75rem, 1.5vw, 1.25rem)",
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
                <span
                  style={{
                    width: 32,
                    height: 1,
                    background: "var(--accent)",
                    display: "block",
                  }}
                />
                Full Stack Developer / AI Engineering
              </div>
            </Reveal>

            {/* Name / Headline */}
            <h1 className="hero-headline font-display">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                style={{ display: "block" }}
              >
                I build products
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                style={{ display: "block" }}
              >
                where engineering
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{ display: "block" }}
              >
                meets <span style={{ color: "var(--accent)" }}>practical AI</span>.
              </motion.span>
            </h1>

            {/* Description */}
            <Reveal variants={fadeUp} delay={0.9}>
              <p
                style={{
                  fontSize: "var(--fs-body)",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                  maxWidth: 520,
                  marginBottom: "var(--space-lg)",
                }}
              >
                From application interfaces and backend systems to AI-powered
                workflows, I turn complex technical ideas into useful software.
              </p>
            </Reveal>

            {/* CTAs */}
            <Reveal variants={fadeUp} delay={1.1}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", alignItems: "center" }}>
                <a href="#skills" className="btn-primary">
                  Technical Stack
                  <ArrowRight size={16} />
                </a>
                <a href="#work" className="btn-secondary">
                  Featured Projects
                </a>
                <a href="#contact" className="btn-secondary">
                  Connect
                </a>
                <a
                  href="/Mahesh_Resume.pdf"
                  download="Mahesh_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (e.button === 0 && !e.metaKey && !e.ctrlKey) {
                      e.preventDefault();
                      window.dispatchEvent(new CustomEvent("open-resume-modal"));
                    }
                  }}
                  className="btn-secondary"
                  title="Click to preview interactive resume, right click to download"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.45rem",
                    borderColor: "rgba(199, 255, 79, 0.4)",
                    color: "var(--accent)",
                    cursor: "pointer",
                  }}
                >
                  <FileText size={15} />
                  Resume (PDF)
                </a>
                <a
                  href="https://github.com/Mahesh-2701"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "var(--fs-mono)",
                    color: "var(--text-muted)",
                    textDecoration: "none",
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--text-primary)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--text-muted)")
                  }
                >
                  <GithubIcon size={14} />
                  View GitHub
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right — Architecture Visual */}
          <Reveal variants={fadeIn} delay={0.6}>
            <div className="hero-visual" style={{ position: "relative", width: "100%" }}>
              <HeroVisual />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="hero-scroll-cue"
      >
        <span
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.6rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
          }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} color="var(--text-muted)" />
        </motion.div>
      </motion.div>
    </section>
  );
}
