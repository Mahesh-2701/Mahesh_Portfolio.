"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { recruiterFAQs } from "@/data/profile";
import { Reveal, fadeUp, fadeIn } from "@/components/motion";
import { ChevronDown, FileDown, MessageSquare, Sparkles, FileText } from "lucide-react";

export default function RecruiterFAQ() {
  const [openId, setOpenId] = useState<string | null>("availability");

  const toggleQuestion = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleOpenResumeModal = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-resume-modal"));
    }
  };

  return (
    <section
      id="faq"
      className="section-padding"
      style={{
        borderTop: "1px solid var(--divider-subtle)",
        position: "relative",
      }}
    >
      <div className="section-container">
        {/* Section index */}
        <Reveal variants={fadeIn}>
          <div className="section-index" style={{ marginBottom: "var(--space-md)" }}>
            08 — Recruiter & Hiring FAQ
          </div>
        </Reveal>

        {/* Section Header */}
        <Reveal variants={fadeUp} delay={0.1}>
          <div style={{ marginBottom: "var(--space-xl)" }}>
            <h2
              className="font-display"
              style={{
                fontSize: "var(--fs-display)",
                lineHeight: 1.1,
                maxWidth: 680,
                marginBottom: "0.75rem",
              }}
            >
              Working with <span style={{ color: "var(--accent)" }}>Mahesh</span>.
            </h2>
            <p
              style={{
                fontSize: "var(--fs-body)",
                color: "var(--text-secondary)",
                maxWidth: 620,
                lineHeight: 1.65,
              }}
            >
              Direct, transparent answers regarding availability, technical strengths, delivery autonomy,
              and remote / relocation flexibility.
            </p>
          </div>
        </Reveal>

        {/* Content Layout: Responsive FAQ Grid */}
        <div className="faq-grid">
          {/* FAQ Accordion Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", width: "100%", minWidth: 0 }}>
            {recruiterFAQs.map((faq) => {
              const isOpen = openId === faq.id;

              return (
                <div
                  key={faq.id}
                  style={{
                    background: isOpen ? "var(--bg-elevated)" : "var(--bg-secondary)",
                    border: isOpen
                      ? "1px solid var(--border-accent)"
                      : "1px solid var(--border-subtle)",
                    borderRadius: "4px",
                    overflow: "hidden",
                    transition: "border-color 0.25s ease, background 0.25s ease",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => toggleQuestion(faq.id)}
                    aria-expanded={isOpen}
                    style={{
                      width: "100%",
                      padding: "clamp(1rem, 2vw, 1.25rem)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "0.75rem",
                      background: "transparent",
                      border: "none",
                      color: isOpen ? "var(--text-primary)" : "var(--text-secondary)",
                      cursor: "pointer",
                      textAlign: "left",
                      fontFamily: "var(--font-display), 'Space Grotesk', sans-serif",
                      fontSize: "clamp(0.95rem, 1.4vw, 1.05rem)",
                      fontWeight: 600,
                      lineHeight: 1.35,
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: "0.75rem", minWidth: 0 }}>
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: isOpen ? "var(--accent)" : "var(--text-muted)",
                          display: "inline-block",
                          flexShrink: 0,
                          transition: "background 0.2s ease",
                        }}
                      />
                      <span style={{ wordBreak: "break-word" }}>{faq.question}</span>
                    </span>

                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: isOpen ? "var(--accent)" : "var(--text-muted)",
                        flexShrink: 0,
                      }}
                    >
                      <ChevronDown size={18} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div
                          style={{
                            padding: "0 clamp(1rem, 2vw, 1.25rem) clamp(1rem, 2vw, 1.25rem) clamp(1.5rem, 3vw, 2rem)",
                            fontSize: "0.9rem",
                            color: "var(--text-secondary)",
                            lineHeight: 1.65,
                            borderTop: "1px dashed var(--divider)",
                            paddingTop: "0.85rem",
                          }}
                        >
                          <p>{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Quick Hiring Summary Card */}
          <div
            className="fast-track-card"
            style={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-accent)",
              borderRadius: "4px",
              padding: "clamp(1.25rem, 2.5vw, 2rem)",
              boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
              width: "100%",
              minWidth: 0,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.25rem 0.65rem",
                borderRadius: "2px",
                background: "var(--accent-dim)",
                border: "1px solid rgba(199, 255, 79, 0.35)",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.7rem",
                fontWeight: 600,
                color: "var(--accent)",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: "1rem",
              }}
            >
              <Sparkles size={12} />
              Fast-Track Profile
            </div>

            <h3
              className="font-display"
              style={{
                fontSize: "1.25rem",
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: "0.5rem",
              }}
            >
              Direct Recruiter Summary
            </h3>

            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--text-secondary)",
                lineHeight: 1.6,
                marginBottom: "1.25rem",
              }}
            >
              Looking to add a versatile builder who operates across UI, scalable microservices, and practical AI systems?
            </p>

            {/* Key Factoids */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.65rem",
                padding: "1rem",
                background: "rgba(0, 0, 0, 0.25)",
                borderRadius: "3px",
                border: "1px solid var(--divider)",
                marginBottom: "1.5rem",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.3rem", fontSize: "0.8rem" }}>
                <span style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>Notice Period:</span>
                <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>Standard / Negotiable</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.3rem", fontSize: "0.8rem" }}>
                <span style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>Location:</span>
                <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>Madurai (Open to Relocate)</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.3rem", fontSize: "0.8rem" }}>
                <span style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>Core Stack:</span>
                <span style={{ color: "var(--accent)", fontWeight: 600 }}>Next.js • NestJS • Supabase • AI</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.3rem", fontSize: "0.8rem" }}>
                <span style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>Direct Phone:</span>
                <span style={{ color: "var(--text-primary)", fontFamily: "var(--font-mono)" }}>+91 6379854894</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              <button
                type="button"
                onClick={handleOpenResumeModal}
                className="btn-primary"
                style={{
                  width: "100%",
                  justifyContent: "center",
                  fontSize: "0.825rem",
                  gap: "0.5rem",
                  padding: "0.65rem 1rem",
                  cursor: "pointer",
                }}
              >
                <FileText size={15} />
                <span>Interactive Resume Preview</span>
              </button>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "0.5rem" }}>
                <a
                  href="/Mahesh_Resume.pdf"
                  download="Mahesh_Resume.pdf"
                  className="btn-secondary"
                  style={{
                    justifyContent: "center",
                    fontSize: "0.75rem",
                    gap: "0.4rem",
                    padding: "0.55rem 0.5rem",
                  }}
                >
                  <FileDown size={14} />
                  <span>Download PDF</span>
                </a>

                <a
                  href="https://wa.me/916379854894?text=Hi%20Mahesh,%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20connect%20regarding%20an%20engineering%20role."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{
                    justifyContent: "center",
                    fontSize: "0.75rem",
                    gap: "0.4rem",
                    padding: "0.55rem 0.5rem",
                    borderColor: "rgba(37, 211, 102, 0.4)",
                    color: "#25D366",
                  }}
                >
                  <MessageSquare size={14} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
