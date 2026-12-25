"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import { projects, type Project } from "@/data/profile";
import { Reveal, fadeUp, fadeIn } from "../motion";
import LiveProjectPreview from "../projects/LiveProjectPreview";
import SkillIcon from "../ui/SkillIcon";

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "professional" | "personal">("all");

  const filteredProjects = projects.filter((p) => {
    if (filter === "all") return true;
    return p.category === filter;
  });

  return (
    <section
      id="work"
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
            02 — Selected Engineering Work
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
                  lineHeight: 1.08,
                  maxWidth: 680,
                }}
              >
                Production systems &{" "}
                <span className="text-gradient-gold">AI products</span>.
              </h2>
            </div>

            {/* Animated Filter Pills */}
            <div
              style={{
                display: "inline-flex",
                flexWrap: "wrap",
                background: "rgba(18, 15, 10, 0.65)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1px solid var(--divider)",
                borderRadius: "999px",
                padding: "4px",
                gap: "4px",
              }}
            >
              {[
                { label: `All (${projects.length})`, val: "all" },
                { label: "Professional", val: "professional" },
                { label: "Personal / AI", val: "personal" },
              ].map((tab) => {
                const isActive = filter === tab.val;
                return (
                  <button
                    key={tab.val}
                    type="button"
                    onClick={() => setFilter(tab.val as typeof filter)}
                    style={{
                      position: "relative",
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.7rem",
                      padding: "0.45rem 1rem",
                      border: "none",
                      borderRadius: "999px",
                      background: "transparent",
                      color: isActive ? "#090805" : "var(--text-secondary)",
                      fontWeight: isActive ? 700 : 500,
                      cursor: "pointer",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      transition: "color 0.2s ease",
                      zIndex: 1,
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: "999px",
                          background: "var(--accent)",
                          boxShadow: "0 4px 18px rgba(245, 184, 65, 0.35)",
                          zIndex: -1,
                        }}
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Projects List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2xl)" }}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectShowcase
                  project={project}
                  reversed={i % 2 === 1}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function ProjectShowcase({
  project,
  reversed,
}: {
  project: Project;
  reversed: boolean;
}) {
  const [activeTab, setActiveTab] = useState<"contributions" | "architecture">("contributions");

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: "rgba(18, 15, 10, 0.58)",
        backdropFilter: "blur(22px) saturate(1.35)",
        WebkitBackdropFilter: "blur(22px) saturate(1.35)",
        border: "1px solid rgba(245, 184, 65, 0.18)",
        borderRadius: "24px",
        position: "relative",
        overflow: "hidden",
        boxShadow:
          "0 24px 64px -20px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 224, 138, 0.08)",
      }}
    >
      {/* Project Card Header Ribbon */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "0.75rem 1rem",
          padding: "1rem clamp(1.25rem, 3vw, 2rem)",
          borderBottom: "1px solid var(--divider-subtle)",
          background: "rgba(255, 224, 138, 0.03)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
          <span
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.78rem",
              fontWeight: 700,
              color: "#090805",
              background: "var(--accent)",
              padding: "0.2rem 0.65rem",
              borderRadius: "999px",
              letterSpacing: "0.08em",
            }}
          >
            {project.index}
          </span>
          <span
            className="tech-tag"
            style={{
              fontSize: "0.65rem",
              textTransform: "uppercase",
            }}
          >
            {project.badge}
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.7rem",
              color: "var(--text-muted)",
            }}
          >
            Role: <span style={{ color: "var(--text-primary)" }}>{project.role}</span>
          </span>
        </div>

        {project.websiteLabel && (
          <span
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.7rem",
              color: "var(--text-muted)",
              letterSpacing: "0.05em",
            }}
          >
            Domain: <span style={{ color: "var(--accent)" }}>{project.websiteLabel}</span>
          </span>
        )}
      </div>

      {/* Main 2-Column Grid */}
      <div className={`project-grid ${reversed ? "project-grid-reversed" : ""}`}>
        {/* Left / Mockup Interactive Frame */}
        <div
          className="project-visual-wrapper"
          style={{
            order: reversed ? 2 : 1,
            position: "relative",
            padding: "clamp(0.75rem, 2vw, 1.25rem)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid var(--divider-subtle)",
              width: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <LiveProjectPreview project={project} />
          </div>
        </div>

        {/* Right / Information & Technical Tabs */}
        <div
          style={{
            order: reversed ? 1 : 2,
            padding: "clamp(1.25rem, 3.5vw, 2.5rem)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            {/* Title & Subtitle */}
            <h3
              className="font-display"
              style={{
                fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)",
                color: "var(--text-primary)",
                lineHeight: 1.15,
                marginBottom: "0.4rem",
              }}
            >
              {project.title}
            </h3>

            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--accent-secondary)",
                fontFamily: "var(--font-mono), monospace",
                marginBottom: "1rem",
              }}
            >
              {project.subtitle}
            </p>

            <p
              style={{
                fontSize: "var(--fs-body)",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
                marginBottom: "1.25rem",
              }}
            >
              {project.description}
            </p>

            {/* Metrics Ribbon */}
            <div
              className="project-metrics-grid"
              style={{
                borderRadius: "14px",
                background: "rgba(9, 8, 5, 0.45)",
                border: "1px solid var(--divider-subtle)",
                padding: "0.85rem 1rem",
                marginBottom: "1.5rem",
              }}
            >
              {project.metrics.map((m, idx) => (
                <div key={idx}>
                  <div
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.55rem",
                      color: "var(--text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      marginBottom: "0.2rem",
                    }}
                  >
                    {m.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      color: "var(--text-primary)",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Deep-Dive Pill Subtabs */}
            <div style={{ marginBottom: "1rem" }}>
              <div
                style={{
                  display: "inline-flex",
                  flexWrap: "wrap",
                  gap: "0.35rem",
                  background: "rgba(9, 8, 5, 0.55)",
                  border: "1px solid var(--divider-subtle)",
                  borderRadius: "999px",
                  padding: "4px",
                  marginBottom: "1rem",
                }}
              >
                {[
                  { id: "contributions", label: "My Deliverables" },
                  { id: "architecture", label: "Architecture & Invariants" },
                ].map((sub) => {
                  const active = activeTab === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setActiveTab(sub.id as typeof activeTab)}
                      style={{
                        position: "relative",
                        background: "transparent",
                        border: "none",
                        borderRadius: "999px",
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.68rem",
                        color: active ? "#090805" : "var(--text-muted)",
                        fontWeight: active ? 700 : 500,
                        cursor: "pointer",
                        padding: "0.38rem 0.9rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        transition: "color 0.2s ease",
                        zIndex: 1,
                      }}
                    >
                      {active && (
                        <motion.span
                          layoutId={`tab-pill-${project.id}`}
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                          style={{
                            position: "absolute",
                            inset: 0,
                            borderRadius: "999px",
                            background: "var(--accent)",
                            zIndex: -1,
                          }}
                        />
                      )}
                      {sub.label}
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              <AnimatePresence mode="wait">
                {activeTab === "contributions" ? (
                  <motion.ul
                    key="contrib"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    style={{
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.6rem",
                    }}
                  >
                    {project.contributions.map((c, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04, duration: 0.25 }}
                        style={{
                          fontSize: "var(--fs-small)",
                          color: "var(--text-secondary)",
                          lineHeight: 1.6,
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.75rem",
                        }}
                      >
                        <CheckCircle2
                          size={15}
                          color="var(--accent)"
                          style={{ flexShrink: 0, marginTop: "0.2rem" }}
                        />
                        <span>{c}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                ) : (
                  <motion.ul
                    key="arch"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    style={{
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.6rem",
                    }}
                  >
                    {project.architectureHighlights.map((arch, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04, duration: 0.25 }}
                        style={{
                          fontSize: "var(--fs-small)",
                          color: "var(--text-secondary)",
                          lineHeight: 1.6,
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.75rem",
                        }}
                      >
                        <Cpu
                          size={15}
                          color="var(--accent-secondary)"
                          style={{ flexShrink: 0, marginTop: "0.2rem" }}
                        />
                        <span>{arch}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {/* Technologies */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.45rem",
                marginTop: "1.25rem",
                marginBottom: "1.5rem",
              }}
            >
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="tech-tag"
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
                >
                  <SkillIcon name={t} size={13} />
                  <span>{t}</span>
                </span>
              ))}
            </div>
          </div>

          {/* CTA Link Buttons */}
          <div style={{ paddingTop: "1rem", borderTop: "1px solid var(--divider-subtle)" }}>
            {project.websiteUrl ? (
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{
                  display: "inline-flex",
                  gap: "0.5rem",
                  alignItems: "center",
                }}
              >
                {project.ctaText}
                <ArrowUpRight size={15} />
              </motion.a>
            ) : project.ctaDisabled ? (
              <span
                className="btn-secondary"
                style={{
                  opacity: 0.65,
                  cursor: "default",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                {project.ctaText}
                <span
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.6rem",
                    color: "var(--text-muted)",
                  }}
                >
                  [Internal / Protected]
                </span>
              </span>
            ) : (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-secondary"
              >
                {project.ctaText}
                <ExternalLink size={14} />
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
