"use client";

import { useState } from "react";
import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt";
import { motion } from "framer-motion";
import { achievements } from "@/data/profile";
import { Reveal, fadeUp, staggerContainer, fadeIn } from "@/components/motion";
import { Trophy, Cpu, Zap, Award, Sparkles, FileText } from "lucide-react";

export default function Achievements() {
  const [activeCard, setActiveCard] = useState<string | null>(achievements[0]?.id || null);

  const getIcon = (type: string) => {
    switch (type) {
      case "trophy":
        return <Trophy size={20} className="text-[var(--accent)]" />;
      case "workflow":
        return <Cpu size={20} className="text-[var(--accent)]" />;
      case "speed":
        return <Zap size={20} className="text-[var(--accent)]" />;
      default:
        return <Award size={20} className="text-[var(--accent)]" />;
    }
  };

  const handleOpenResume = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-resume-modal"));
    }
  };

  return (
    <section
      id="achievements"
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
            05 — Verified Honors & Automation Spotlight
          </div>
        </Reveal>

        {/* Section Header */}
        <Reveal variants={fadeUp} delay={0.1}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "1.5rem",
              marginBottom: "var(--space-xl)",
            }}
          >
            <div>
              <h2
                className="font-display"
                style={{
                  fontSize: "var(--fs-display)",
                  lineHeight: 1.1,
                  maxWidth: 680,
                  marginBottom: "0.75rem",
                }}
              >
                Verified honors &{" "}
                <span style={{ color: "var(--accent)" }}>agentic systems</span>.
              </h2>
              <p
                style={{
                  fontSize: "var(--fs-body)",
                  color: "var(--text-secondary)",
                  maxWidth: 600,
                  lineHeight: 1.65,
                }}
              >
                Recognized performance at Dot Com Infoway alongside practical autonomous agent
                workflows engineered for production reliability and cost efficiency.
              </p>
            </div>

            {/* Resume Trigger CTA */}
            <button
              type="button"
              onClick={handleOpenResume}
              className="btn-secondary"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.8rem",
                borderColor: "rgba(245, 184, 65, 0.4)",
                color: "var(--accent)",
                cursor: "pointer",
              }}
            >
              <FileText size={15} />
              <span>Verify in Resume (PDF)</span>
            </button>
          </div>
        </Reveal>

        {/* Responsive Achievements Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="achievements-grid"
        >
          {achievements.map((item) => {
            const isSelected = activeCard === item.id;

            return (
              <motion.div
                key={item.id}
                variants={fadeUp}
                onMouseEnter={() => setActiveCard(item.id)}
                style={{ height: "100%" }}
              >
                <Tilt maxTilt={7} perspective={950} style={{ height: "100%" }}>
                  <TiltContent
                    style={{
                      height: "100%",
                      background: isSelected ? "var(--bg-elevated)" : "var(--bg-secondary)",
                      backdropFilter: "blur(20px)",
                      WebkitBackdropFilter: "blur(20px)",
                      border: isSelected
                        ? "1px solid rgba(245, 184, 65, 0.4)"
                        : "1px solid var(--divider)",
                      borderRadius: "22px",
                      padding: "clamp(1.25rem, 2.5vw, 1.75rem)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                      position: "relative",
                      boxShadow: isSelected
                        ? "0 18px 44px -12px rgba(245, 184, 65, 0.14)"
                        : "0 14px 36px -16px rgba(0, 0, 0, 0.6)",
                    }}
                  >
                {/* Top Badge & Date */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "0.5rem",
                      marginBottom: "1.25rem",
                    }}
                  >
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        padding: "0.28rem 0.75rem",
                        borderRadius: "999px",
                        background: "var(--accent-dim)",
                        border: "1px solid rgba(245, 184, 65, 0.35)",
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.7rem",
                        fontWeight: 600,
                        color: "var(--accent)",
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                      }}
                    >
                      <Sparkles size={12} />
                      {item.badge}
                    </div>

                    <div
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.75rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      {item.date}
                    </div>
                  </div>

                  {/* Icon + Title */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.85rem",
                      marginBottom: "0.85rem",
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: "4px",
                        background: "rgba(255, 255, 255, 0.03)",
                        border: "1px solid var(--border-subtle)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {getIcon(item.iconType)}
                    </div>
                    <div>
                      <h3
                        className="font-display"
                        style={{
                          fontSize: "1.1rem",
                          fontWeight: 700,
                          lineHeight: 1.3,
                          color: "var(--text-primary)",
                          marginBottom: "0.25rem",
                        }}
                      >
                        {item.title}
                      </h3>
                      <div
                        style={{
                          fontFamily: "var(--font-mono), monospace",
                          fontSize: "0.75rem",
                          color: "var(--accent)",
                        }}
                      >
                        {item.organization}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.6,
                      marginBottom: "1.25rem",
                    }}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Impact Metrics Row */}
                <div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(80px, 1fr))",
                      gap: "0.5rem",
                      padding: "0.75rem 0.5rem",
                      background: "rgba(0, 0, 0, 0.2)",
                      borderRadius: "3px",
                      border: "1px solid var(--divider-subtle)",
                      marginBottom: "1rem",
                    }}
                  >
                    {item.impactMetrics.map((metric, idx) => (
                      <div key={idx} style={{ textAlign: "center", minWidth: 0 }}>
                        <div
                          style={{
                            fontFamily: "var(--font-mono), monospace",
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            color: "var(--text-primary)",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {metric.value}
                        </div>
                        <div
                          style={{
                            fontFamily: "var(--font-mono), monospace",
                            fontSize: "0.625rem",
                            color: "var(--text-muted)",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                            marginTop: "0.15rem",
                          }}
                        >
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontFamily: "var(--font-mono), monospace",
                          fontSize: "0.68rem",
                          color: "var(--text-secondary)",
                          background: "rgba(255, 255, 255, 0.03)",
                          border: "1px solid var(--border-subtle)",
                          padding: "0.2rem 0.5rem",
                          borderRadius: "2px",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                  </TiltContent>
                </Tilt>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
