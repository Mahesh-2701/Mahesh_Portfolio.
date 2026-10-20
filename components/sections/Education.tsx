"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Calendar, MapPin } from "lucide-react";
import { education } from "@/data/profile";
import { Reveal, Stagger, fadeUp, fadeIn } from "../motion";

export default function Education() {
  return (
    <section
      id="education"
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
            06 — Academic Foundation
          </div>
        </Reveal>

        {/* Section Header */}
        <Reveal variants={fadeUp} delay={0.1}>
          <h2
            className="font-display"
            style={{
              fontSize: "var(--fs-display)",
              lineHeight: 1.1,
              maxWidth: 600,
              marginBottom: "var(--space-xl)",
            }}
          >
            Computer science{" "}
            <span style={{ color: "var(--accent)" }}>foundations</span>.
          </h2>
        </Reveal>

        {/* Degree & Coursework Card */}
        <Reveal variants={fadeUp} delay={0.2}>
          <div
            style={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--divider)",
              padding: "clamp(1.5rem, 4vw, 3rem)",
              position: "relative",
            }}
          >
            {/* Corner technical brackets */}
            <span
              style={{
                position: "absolute",
                top: -1,
                left: -1,
                width: 14,
                height: 14,
                borderTop: "2px solid var(--accent-secondary)",
                borderLeft: "2px solid var(--accent-secondary)",
              }}
            />
            <span
              style={{
                position: "absolute",
                bottom: -1,
                right: -1,
                width: 14,
                height: 14,
                borderBottom: "2px solid var(--accent-secondary)",
                borderRight: "2px solid var(--accent-secondary)",
              }}
            />

            <div className="education-grid">
              {/* Institution details */}
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.7rem",
                    color: "var(--accent-secondary)",
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    marginBottom: "0.75rem",
                    background: "rgba(140, 169, 255, 0.1)",
                    padding: "0.25rem 0.6rem",
                    border: "1px solid rgba(140, 169, 255, 0.2)",
                  }}
                >
                  <GraduationCap size={14} color="var(--accent-secondary)" />
                  Bachelor of Science
                </div>

                <h3
                  className="font-display"
                  style={{
                    fontSize: "var(--fs-heading)",
                    color: "var(--text-primary)",
                    lineHeight: 1.2,
                    marginBottom: "0.5rem",
                  }}
                >
                  {education.degree}
                </h3>

                <p
                  style={{
                    fontSize: "1.1rem",
                    color: "var(--text-secondary)",
                    fontWeight: 500,
                    marginBottom: "1rem",
                  }}
                >
                  {education.institution}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.4rem",
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "var(--fs-small)",
                    color: "var(--text-muted)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Calendar size={14} color="var(--accent)" />
                    <span>Graduation: {education.period}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <MapPin size={14} color="var(--text-muted)" />
                    <span>Madurai, Tamil Nadu, India</span>
                  </div>
                </div>
              </div>

              {/* Coursework list */}
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.7rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "var(--text-muted)",
                    marginBottom: "1rem",
                  }}
                >
                  <BookOpen size={14} color="var(--accent)" />
                  <span>Key Academic Coursework</span>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.6rem",
                  }}
                >
                  {education.coursework.map((course, idx) => (
                    <motion.div
                      key={course}
                      whileHover={{ scale: 1.02, y: -2 }}
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.8rem",
                        color: "var(--text-primary)",
                        background: "var(--bg-primary)",
                        padding: "0.6rem 1rem",
                        border: "1px solid var(--divider)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.6rem",
                      }}
                    >
                      <span
                        style={{
                          width: 5,
                          height: 5,
                          background: "var(--accent)",
                          borderRadius: "50%",
                        }}
                      />
                      {course}
                    </motion.div>
                  ))}
                </div>

                <p
                  style={{
                    marginTop: "1.5rem",
                    fontSize: "var(--fs-small)",
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                  }}
                >
                  Rigorous theoretical foundations in algorithm complexity, relational algebra, and computer systems architecture, applied to modern full-stack web and distributed software development.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
