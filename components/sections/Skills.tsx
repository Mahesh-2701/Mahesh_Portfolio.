"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  BrainCircuit,
  Database,
  Cloud,
  Wrench,
  Cpu,
  Search,
  Sparkles,
} from "lucide-react";
import { skillCategories } from "@/data/profile";
import { Reveal, fadeUp, fadeIn } from "../motion";

const categoryIcons: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  Languages: Code2,
  Frontend: Layout,
  "Backend & APIs": Server,
  "AI Engineering": BrainCircuit,
  Databases: Database,
  "Cloud & Infra": Cloud,
  Tools: Wrench,
  "Core Concepts": Cpu,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredCategories = useMemo(() => {
    return skillCategories
      .map((cat) => {
        const matchesCategory =
          selectedCategory === "All" || cat.name === selectedCategory;

        if (!matchesCategory) return null;

        if (!searchQuery.trim()) return cat;

        const filteredSkills = cat.skills.filter((s) =>
          s.toLowerCase().includes(searchQuery.toLowerCase().trim())
        );

        if (filteredSkills.length === 0) return null;

        return {
          ...cat,
          skills: filteredSkills,
        };
      })
      .filter((cat): cat is typeof skillCategories[0] => cat !== null);
  }, [selectedCategory, searchQuery]);

  const totalSkillsCount = useMemo(() => {
    return skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0);
  }, []);

  return (
    <section
      id="skills"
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
            01 — Technical Skills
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
                  maxWidth: 600,
                }}
              >
                Core technical{" "}
                <span style={{ color: "var(--accent)" }}>competencies</span>.
              </h2>
            </div>
            <p
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "var(--fs-small)",
                color: "var(--text-muted)",
                maxWidth: 380,
                lineHeight: 1.6,
              }}
            >
              Full-stack application stack, specialized AI engineering workflows, relational & document databases, and cloud infrastructure.
            </p>
          </div>
        </Reveal>

        {/* Simple & Clean Filter / Search Bar */}
        <Reveal variants={fadeUp} delay={0.15}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "1rem",
              marginBottom: "var(--space-lg)",
              padding: "0.6rem 0.85rem",
              background: "var(--bg-secondary)",
              border: "1px solid var(--divider)",
            }}
          >
            {/* Category tabs */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              <button
                onClick={() => setSelectedCategory("All")}
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.7rem",
                  padding: "0.3rem 0.7rem",
                  border: "1px solid",
                  borderColor:
                    selectedCategory === "All"
                      ? "var(--accent)"
                      : "var(--divider-subtle)",
                  background:
                    selectedCategory === "All"
                      ? "var(--accent-dim)"
                      : "transparent",
                  color:
                    selectedCategory === "All"
                      ? "var(--accent)"
                      : "var(--text-secondary)",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                All ({totalSkillsCount})
              </button>

              {skillCategories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.7rem",
                    padding: "0.3rem 0.7rem",
                    border: "1px solid",
                    borderColor:
                      selectedCategory === cat.name
                        ? "var(--accent)"
                        : "var(--divider-subtle)",
                    background:
                      selectedCategory === cat.name
                        ? "var(--accent-dim)"
                        : "transparent",
                    color:
                      selectedCategory === cat.name
                        ? "var(--accent)"
                        : "var(--text-secondary)",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Quick search input */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "var(--bg-primary)",
                border: "1px solid var(--divider)",
                padding: "0.3rem 0.75rem",
                width: "min(100%, 260px)",
                maxWidth: "100%",
              }}
            >
              <Search size={13} color="var(--text-muted)" />
              <input
                type="text"
                placeholder="Search skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.75rem",
                  color: "var(--text-primary)",
                  width: "100%",
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--text-muted)",
                    cursor: "pointer",
                    fontSize: "0.75rem",
                  }}
                >
                  ×
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Clean, Animated Skills Grid */}
        <div
          className="skills-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))",
            gap: "1.25rem",
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat, i) => {
              const Icon = categoryIcons[cat.name] || Sparkles;
              const isAiCategory = cat.name === "AI Engineering";

              return (
                <motion.div
                  key={cat.name}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  whileHover={{ y: -3 }}
                  style={{
                    background: "var(--bg-secondary)",
                    border: `1px solid ${
                      isAiCategory ? "rgba(199, 255, 79, 0.35)" : "var(--divider)"
                    }`,
                    padding: "1.35rem 1.25rem",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    position: "relative",
                    transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                  }}
                >
                  {/* Category Title Header */}
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.65rem",
                        marginBottom: "1rem",
                        paddingBottom: "0.65rem",
                        borderBottom: "1px solid var(--divider-subtle)",
                      }}
                    >
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: "4px",
                          background: isAiCategory
                            ? "var(--accent-dim)"
                            : "var(--bg-tertiary)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Icon
                          size={15}
                          color={isAiCategory ? "var(--accent)" : "var(--accent-secondary)"}
                        />
                      </div>
                      <div style={{ flex: 1 }}>
                        <h3
                          style={{
                            fontFamily: "var(--font-display), sans-serif",
                            fontSize: "0.95rem",
                            fontWeight: 600,
                            color: "var(--text-primary)",
                            lineHeight: 1.2,
                          }}
                        >
                          {cat.name}
                        </h3>
                      </div>
                      <span
                        style={{
                          fontFamily: "var(--font-mono), monospace",
                          fontSize: "0.6rem",
                          color: isAiCategory ? "var(--accent)" : "var(--text-muted)",
                          background: isAiCategory ? "var(--accent-dim)" : "var(--bg-primary)",
                          padding: "1px 6px",
                          border: `1px solid ${isAiCategory ? "rgba(199, 255, 79, 0.2)" : "var(--divider-subtle)"}`,
                        }}
                      >
                        {cat.skills.length}
                      </span>
                    </div>

                    {/* Skill Tags */}
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.45rem",
                      }}
                    >
                      {cat.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={{ scale: 1.04 }}
                          style={{
                            fontFamily: "var(--font-mono), monospace",
                            fontSize: "0.75rem",
                            padding: "0.3rem 0.65rem",
                            background: isAiCategory
                              ? "rgba(199, 255, 79, 0.08)"
                              : "var(--bg-primary)",
                            color: isAiCategory
                              ? "var(--accent)"
                              : "var(--text-secondary)",
                            border: `1px solid ${
                              isAiCategory
                                ? "rgba(199, 255, 79, 0.25)"
                                : "var(--divider-subtle)"
                            }`,
                            display: "inline-block",
                            transition: "all 0.2s ease",
                          }}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filteredCategories.length === 0 && (
          <div
            style={{
              padding: "2.5rem",
              textAlign: "center",
              background: "var(--bg-secondary)",
              border: "1px dashed var(--divider)",
              marginTop: "1rem",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.85rem",
                color: "var(--text-muted)",
              }}
            >
              No technologies match &ldquo;{searchQuery}&rdquo;.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
