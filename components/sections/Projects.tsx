"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Layers,
  Code2,
  CheckCircle2,
  Cpu,
  Sparkles,
  ChevronRight,
  ShieldAlert,
} from "lucide-react";
import { projects, type Project } from "@/data/profile";
import { Reveal, Stagger, fadeUp, fadeIn } from "../motion";
import VizunaMockup from "../projects/VizunaMockup";
import ThiraiFlixMockup from "../projects/ThiraiFlixMockup";
import FoodDiscoveryMockup from "../projects/FoodDiscoveryMockup";

const mockups: Record<string, React.ComponentType> = {
  vizuna: VizunaMockup,
  "thirai-flix": ThiraiFlixMockup,
  "food-discovery": FoodDiscoveryMockup,
};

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
                <span style={{ color: "var(--accent)" }}>AI products</span>.
              </h2>
            </div>

            {/* Filter pills */}
            <div
              style={{
                display: "flex",
                background: "var(--bg-secondary)",
                border: "1px solid var(--divider)",
                padding: "4px",
                gap: "4px",
              }}
            >
              {[
                { label: `All (${projects.length})`, val: "all" },
                { label: "Professional", val: "professional" },
                { label: "Personal / AI", val: "personal" },
              ].map((tab) => (
                <button
                  key={tab.val}
                  onClick={() => setFilter(tab.val as typeof filter)}
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.6875rem",
                    padding: "0.4rem 0.85rem",
                    border: "none",
                    background:
                      filter === tab.val ? "var(--accent)" : "transparent",
                    color:
                      filter === tab.val
                        ? "var(--bg-primary)"
                        : "var(--text-secondary)",
                    fontWeight: filter === tab.val ? 700 : 500,
                    cursor: "pointer",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    transition: "all 0.2s ease",
                  }}
                >
                  {tab.label}
                </button>
              ))}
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
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
              >
                <ProjectShowcase
                  project={project}
                  index={i}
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
  index,
  reversed,
}: {
  project: Project;
  index: number;
  reversed: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const [activeTab, setActiveTab] = useState<"contributions" | "architecture">("contributions");
  const MockupComponent = mockups[project.id];

  return (
    <div
      ref={ref}
      style={{
        background: "var(--bg-secondary)",
        border: "1px solid var(--divider)",
        position: "relative",
      }}
    >
      {/* Corner Technical Accents */}
      <span
        style={{
          position: "absolute",
          top: -1,
          left: -1,
          width: 14,
          height: 14,
          borderTop: "2px solid var(--accent)",
          borderLeft: "2px solid var(--accent)",
          zIndex: 5,
        }}
      />
      <span
        style={{
          position: "absolute",
          bottom: -1,
          right: -1,
          width: 14,
          height: 14,
          borderBottom: "2px solid var(--accent)",
          borderRight: "2px solid var(--accent)",
          zIndex: 5,
        }}
      />

      {/* Project Card Header Ribbon */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem",
          padding: "1rem clamp(1.25rem, 3vw, 2rem)",
          borderBottom: "1px solid var(--divider)",
          background: "rgba(18, 20, 23, 0.7)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.8rem",
              fontWeight: 700,
              color: "var(--accent)",
              letterSpacing: "0.15em",
            }}
          >
            {project.index}
          </span>
          <span
            className="tech-tag"
            style={{
              background:
                project.category === "professional"
                  ? "rgba(140, 169, 255, 0.12)"
                  : "var(--accent-dim)",
              color:
                project.category === "professional"
                  ? "var(--accent-secondary)"
                  : "var(--accent)",
              borderColor:
                project.category === "professional"
                  ? "rgba(140, 169, 255, 0.25)"
                  : undefined,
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
      <div
        className={`project-grid ${reversed ? "project-grid-reversed" : ""}`}
      >
        {/* Left / Mockup Interactive Frame */}
        <div
          className="project-visual-wrapper"
          style={{
            order: reversed ? 2 : 1,
            position: "relative",
            borderRight: reversed ? "none" : "1px solid var(--divider)",
            borderLeft: reversed ? "1px solid var(--divider)" : "none",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {MockupComponent && <MockupComponent />}
        </div>

        {/* Right / Information & Technical Tabs */}
        <div
          style={{
            order: reversed ? 1 : 2,
            padding: "clamp(1.5rem, 3.5vw, 2.5rem)",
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
                color: "var(--accent)",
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
            <div className="project-metrics-grid">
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

            {/* Deep-Dive Subtabs */}
            <div style={{ marginBottom: "1rem" }}>
              <div
                style={{
                  display: "flex",
                  gap: "0.5rem",
                  borderBottom: "1px solid var(--divider-subtle)",
                  paddingBottom: "0.5rem",
                  marginBottom: "1rem",
                }}
              >
                <button
                  onClick={() => setActiveTab("contributions")}
                  style={{
                    background: "none",
                    border: "none",
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.7rem",
                    color:
                      activeTab === "contributions"
                        ? "var(--accent)"
                        : "var(--text-muted)",
                    cursor: "pointer",
                    padding: "0.2rem 0",
                    position: "relative",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  My Deliverables
                  {activeTab === "contributions" && (
                    <motion.div
                      layoutId={`tab-line-${project.id}`}
                      style={{
                        position: "absolute",
                        bottom: -9,
                        left: 0,
                        right: 0,
                        height: 2,
                        background: "var(--accent)",
                      }}
                    />
                  )}
                </button>

                <button
                  onClick={() => setActiveTab("architecture")}
                  style={{
                    background: "none",
                    border: "none",
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.7rem",
                    color:
                      activeTab === "architecture"
                        ? "var(--accent)"
                        : "var(--text-muted)",
                    cursor: "pointer",
                    padding: "0.2rem 0",
                    position: "relative",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginLeft: "1rem",
                  }}
                >
                  Architecture & Invariants
                  {activeTab === "architecture" && (
                    <motion.div
                      layoutId={`tab-line-${project.id}`}
                      style={{
                        position: "absolute",
                        bottom: -9,
                        left: 0,
                        right: 0,
                        height: 2,
                        background: "var(--accent)",
                      }}
                    />
                  )}
                </button>
              </div>

              {/* Tab Content */}
              <AnimatePresence mode="wait">
                {activeTab === "contributions" ? (
                  <motion.ul
                    key="contrib"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.6rem",
                    }}
                  >
                    {project.contributions.map((c, i) => (
                      <li
                        key={i}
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
                      </li>
                    ))}
                  </motion.ul>
                ) : (
                  <motion.ul
                    key="arch"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.6rem",
                    }}
                  >
                    {project.architectureHighlights.map((arch, i) => (
                      <li
                        key={i}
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
                      </li>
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
                gap: "0.4rem",
                marginTop: "1.25rem",
                marginBottom: "1.5rem",
              }}
            >
              {project.technologies.map((t) => (
                <span key={t} className="tech-tag">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Link Buttons */}
          <div style={{ paddingTop: "1rem", borderTop: "1px solid var(--divider-subtle)" }}>
            {project.websiteUrl ? (
              <a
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
              </a>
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
              <button className="btn-secondary">
                {project.ctaText}
                <ExternalLink size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
