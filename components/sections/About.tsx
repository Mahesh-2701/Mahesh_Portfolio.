"use client";

import { Reveal, Stagger, fadeUp, fadeIn, LineDraw } from "../motion";
import { motion } from "framer-motion";
import { FileDown } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="section-padding"
      style={{
        position: "relative",
        borderTop: "1px solid var(--divider-subtle)",
      }}
    >
      <div className="section-container">
        {/* Section index */}
        <Reveal variants={fadeIn}>
          <div className="section-index" style={{ marginBottom: "var(--space-lg)" }}>
            03 — About & Engineering Approach
          </div>
        </Reveal>

        {/* Asymmetric layout */}
        <div className="about-grid">
          {/* Left — Statement */}
          <div>
            <Reveal variants={fadeUp}>
              <h2
                className="font-display"
                style={{
                  fontSize: "var(--fs-display)",
                  lineHeight: 1.1,
                  marginBottom: "var(--space-lg)",
                }}
              >
                Engineer by craft.
                <br />
                <span style={{ color: "var(--accent)" }}>Product thinker</span>{" "}
                by habit.
              </h2>
            </Reveal>

            <Stagger stagger={0.15} delay={0.2}>
              <motion.p
                variants={fadeUp}
                style={{
                  fontSize: "var(--fs-body)",
                  color: "var(--text-secondary)",
                  lineHeight: 1.8,
                  marginBottom: "1.5rem",
                  maxWidth: 560,
                }}
              >
                I&apos;m a Full Stack Developer at Dot Com Infoway, building web
                application features with React.js, Next.js, TypeScript, and
                Node.js. My work sits at the intersection of frontend experiences
                and backend systems — the place where application architecture
                actually matters.
              </motion.p>

              <motion.p
                variants={fadeUp}
                style={{
                  fontSize: "var(--fs-body)",
                  color: "var(--text-secondary)",
                  lineHeight: 1.8,
                  marginBottom: "1.5rem",
                  maxWidth: 560,
                }}
              >
                I work with AI-powered application workflows — LLM integrations,
                RAG-based systems, and Agentic AI — not as experiments, but as
                production features that solve real problems. Backend APIs,
                Supabase, PostgreSQL, Edge Functions — these are the layers I
                navigate daily to ship reliable software.
              </motion.p>

              <motion.p
                variants={fadeUp}
                style={{
                  fontSize: "var(--fs-body)",
                  color: "var(--text-secondary)",
                  lineHeight: 1.8,
                  maxWidth: 560,
                }}
              >
                I care about building software that&apos;s useful, maintainable,
                and architecturally sound. Not just interfaces — complete
                systems.
              </motion.p>
            </Stagger>
          </div>

          {/* Right — Technical annotations + architecture sketch */}
          <div>
            <Reveal variants={fadeUp} delay={0.3}>
              <div
                style={{
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--divider)",
                  padding: "var(--space-md)",
                  position: "relative",
                }}
              >
                {/* Corner markers */}
                <span
                  style={{
                    position: "absolute",
                    top: -1,
                    left: -1,
                    width: 12,
                    height: 12,
                    borderTop: "1px solid var(--accent)",
                    borderLeft: "1px solid var(--accent)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    top: -1,
                    right: -1,
                    width: 12,
                    height: 12,
                    borderTop: "1px solid var(--accent)",
                    borderRight: "1px solid var(--accent)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    bottom: -1,
                    left: -1,
                    width: 12,
                    height: 12,
                    borderBottom: "1px solid var(--accent)",
                    borderLeft: "1px solid var(--accent)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    bottom: -1,
                    right: -1,
                    width: 12,
                    height: 12,
                    borderBottom: "1px solid var(--accent)",
                    borderRight: "1px solid var(--accent)",
                  }}
                />

                <div
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.65rem",
                    color: "var(--text-muted)",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    marginBottom: "1.5rem",
                  }}
                >
                  Current Stack Overview
                </div>

                {/* Architecture layers */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  {[
                    {
                      layer: "UI Layer",
                      techs: ["React.js", "Next.js", "TypeScript"],
                      color: "var(--text-primary)",
                    },
                    {
                      layer: "API Layer",
                      techs: ["Node.js", "NestJS", "REST APIs"],
                      color: "var(--accent-secondary)",
                    },
                    {
                      layer: "Data Layer",
                      techs: ["PostgreSQL", "MongoDB", "Supabase"],
                      color: "var(--accent)",
                    },
                    {
                      layer: "AI Layer",
                      techs: ["LLMs", "RAG", "Agentic AI"],
                      color: "var(--accent)",
                    },
                    {
                      layer: "Infra Layer",
                      techs: ["AWS EC2", "Docker", "Edge Functions"],
                      color: "var(--text-muted)",
                    },
                  ].map((item, i) => (
                    <div key={item.layer}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.75rem",
                          marginBottom: "0.5rem",
                        }}
                      >
                        <span
                          style={{
                            width: 6,
                            height: 6,
                            background: item.color,
                          }}
                        />
                        <span
                          style={{
                            fontFamily: "var(--font-mono), monospace",
                            fontSize: "0.7rem",
                            color: item.color,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                          }}
                        >
                          {item.layer}
                        </span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "0.4rem",
                          paddingLeft: "1.5rem",
                        }}
                      >
                        {item.techs.map((tech) => (
                          <span
                            key={tech}
                            style={{
                              fontFamily: "var(--font-mono), monospace",
                              fontSize: "0.65rem",
                              color: "var(--text-secondary)",
                              background: "var(--bg-primary)",
                              padding: "0.2em 0.5em",
                              border: "1px solid var(--divider-subtle)",
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      {i < 4 && (
                        <LineDraw
                          className="about-line-draw"
                          delay={0.5 + i * 0.15}
                          direction="horizontal"
                        />
                      )}
                    </div>
                  ))}
                </div>

                {/* Coordinate annotation */}
                <div
                  style={{
                    marginTop: "1.5rem",
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.6rem",
                    color: "var(--text-muted)",
                    letterSpacing: "0.1em",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>09.94° N, 78.12° E</span>
                  <span>MADURAI, IN</span>
                </div>

                {/* Resume Download CTA */}
                <div style={{ marginTop: "1rem", paddingTop: "0.75rem", borderTop: "1px solid var(--divider-subtle)" }}>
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
                    style={{
                      width: "100%",
                      justifyContent: "center",
                      padding: "0.55rem 1rem",
                      fontSize: "0.75rem",
                      borderColor: "rgba(199, 255, 79, 0.35)",
                      color: "var(--accent)",
                      background: "rgba(199, 255, 79, 0.04)",
                    }}
                  >
                    <FileDown size={14} />
                    Download Official Resume (PDF)
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
