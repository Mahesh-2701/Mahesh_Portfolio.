"use client";

import { useState, useMemo } from "react";
import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt";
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
import SkillIcon from "../ui/SkillIcon";

const categoryIcons: Record<
  string,
  React.ComponentType<{ size?: number; color?: string }>
> = {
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
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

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
      .filter((cat): cat is (typeof skillCategories)[0] => cat !== null);
  }, [selectedCategory, searchQuery]);

  const totalSkillsCount = useMemo(() => {
    return skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0);
  }, []);

  const filterTabs = [
    { label: `All (${totalSkillsCount})`, value: "All" },
    ...skillCategories.map((cat) => ({ label: cat.name, value: cat.name })),
  ];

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
              marginBottom: "var(--space-lg)",
            }}
          >
            <div>
              <h2
                className="font-display"
                style={{
                  fontSize: "var(--fs-display)",
                  lineHeight: 1.08,
                  maxWidth: 620,
                }}
              >
                Core technical{" "}
                <span className="text-gradient-gold">competencies</span>.
              </h2>
            </div>
            <p
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "var(--fs-small)",
                color: "var(--text-secondary)",
                maxWidth: 380,
                lineHeight: 1.6,
              }}
            >
              Full-stack application stack, specialized AI engineering workflows, relational & document databases, and cloud infrastructure.
            </p>
          </div>
        </Reveal>

        {/* Modern Animated Pill Filter & Search Controls */}
        <Reveal variants={fadeUp} delay={0.15}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
              marginBottom: "var(--space-xl)",
            }}
          >
            {/* Animated Filter Pills */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.35rem",
                padding: "5px",
                borderRadius: "24px",
                background: "rgba(18, 15, 10, 0.58)",
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
                border: "1px solid rgba(245, 184, 65, 0.2)",
              }}
            >
              {filterTabs.map((tab) => {
                const isActive = selectedCategory === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setSelectedCategory(tab.value)}
                    style={{
                      position: "relative",
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.68rem",
                      padding: "0.42rem 0.9rem",
                      borderRadius: "999px",
                      border: "none",
                      background: "transparent",
                      color: isActive ? "#090805" : "var(--text-secondary)",
                      fontWeight: isActive ? 700 : 500,
                      cursor: "pointer",
                      textTransform: "uppercase",
                      letterSpacing: "0.07em",
                      transition: "color 0.2s ease",
                      zIndex: 1,
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skills-filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: "999px",
                          background: "var(--accent)",
                          boxShadow: "0 4px 16px rgba(245, 184, 65, 0.35)",
                          zIndex: -1,
                        }}
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Sleek Pill Search */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.55rem",
                background: "rgba(18, 15, 10, 0.65)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1px solid rgba(245, 184, 65, 0.25)",
                borderRadius: "999px",
                padding: "0.5rem 1rem",
                width: "min(100%, 260px)",
                boxShadow: "0 8px 24px -10px rgba(0, 0, 0, 0.5)",
              }}
            >
              <Search size={14} color="var(--accent)" />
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
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--accent)",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                    lineHeight: 1,
                  }}
                >
                  ×
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Animated Golden-Glass Skills Grid */}
        <div
          className="skills-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 275px), 1fr))",
            gap: "1.25rem",
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat, i) => {
              const Icon = categoryIcons[cat.name] || Sparkles;
              const isAiCategory = cat.name === "AI Engineering";
              const isHovered = hoveredCard === cat.name;

              return (
                <motion.div
                  key={cat.name}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.4,
                    delay: i * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onMouseEnter={() => setHoveredCard(cat.name)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{ height: "100%" }}
                >
                  <Tilt maxTilt={8} perspective={950} style={{ height: "100%" }}>
                    <TiltContent
                      style={{
                        height: "100%",
                        background:
                          "linear-gradient(180deg, rgba(245, 184, 65, 0.06) 0%, rgba(18, 15, 10, 0.65) 45%, rgba(12, 10, 7, 0.72) 100%)",
                        backdropFilter: "blur(22px) saturate(1.35)",
                        WebkitBackdropFilter: "blur(22px) saturate(1.35)",
                        border: `1px solid ${
                          isHovered || isAiCategory
                            ? "rgba(245, 184, 65, 0.45)"
                            : "rgba(245, 184, 65, 0.2)"
                        }`,
                        borderRadius: "22px",
                        padding: "1.4rem 1.35rem",
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                        position: "relative",
                        overflow: "hidden",
                        boxShadow: isHovered
                          ? "0 20px 48px -12px rgba(245, 184, 65, 0.18), inset 0 1px 0 rgba(255, 224, 138, 0.14)"
                          : "0 16px 40px -16px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 224, 138, 0.06)",
                        transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                      }}
                    >
                      {/* Category Title Header */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.75rem",
                          paddingBottom: "0.85rem",
                          borderBottom: "1px solid rgba(245, 184, 65, 0.12)",
                        }}
                      >
                        <motion.div
                          animate={isHovered ? { scale: 1.08, rotate: 4 } : { scale: 1, rotate: 0 }}
                          transition={{ type: "spring", stiffness: 360, damping: 20 }}
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: "12px",
                            background: isAiCategory
                              ? "rgba(245, 184, 65, 0.22)"
                              : "rgba(245, 184, 65, 0.12)",
                            border: "1px solid rgba(245, 184, 65, 0.3)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={17} color="var(--accent)" />
                        </motion.div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <h3
                            className="font-display"
                            style={{
                              fontSize: "1rem",
                              fontWeight: 700,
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
                            fontSize: "0.65rem",
                            fontWeight: 600,
                            color: "var(--accent)",
                            background: "rgba(245, 184, 65, 0.12)",
                            padding: "2px 9px",
                            borderRadius: "999px",
                            border: "1px solid rgba(245, 184, 65, 0.25)",
                          }}
                        >
                          {cat.skills.length}
                        </span>
                      </div>

                      {/* Staggered Skill Pills */}
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "0.45rem",
                        }}
                      >
                        {cat.skills.map((skill, idx) => (
                          <motion.span
                            key={skill}
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.25,
                              delay: Math.min(idx * 0.025, 0.2),
                            }}
                            whileHover={{
                              scale: 1.06,
                              y: -2,
                              backgroundColor: "rgba(245, 184, 65, 0.18)",
                              borderColor: "rgba(245, 184, 65, 0.55)",
                              color: "#FFFBF0",
                            }}
                            style={{
                              fontFamily: "var(--font-mono), monospace",
                              fontSize: "0.74rem",
                              padding: "0.35rem 0.8rem",
                              borderRadius: "999px",
                              background: isAiCategory
                                ? "rgba(245, 184, 65, 0.1)"
                                : "rgba(255, 224, 138, 0.05)",
                              color: isAiCategory
                                ? "var(--accent-secondary)"
                                : "var(--text-primary)",
                              border: `1px solid ${
                                isAiCategory
                                  ? "rgba(245, 184, 65, 0.32)"
                                  : "rgba(245, 184, 65, 0.18)"
                              }`,
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.42rem",
                              cursor: "default",
                              transition: "border-color 0.2s ease, background 0.2s ease",
                            }}
                          >
                            <SkillIcon name={skill} size={14} />
                            <span>{skill}</span>
                          </motion.span>
                        ))}
                      </div>
                    </TiltContent>
                  </Tilt>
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
              borderRadius: "20px",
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
              No skills matched &ldquo;{searchQuery}&rdquo;. Try clearing the filter.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
