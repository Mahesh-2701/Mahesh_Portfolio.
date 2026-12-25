"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
  Zap,
  TrendingUp,
  Cpu,
  Layers,
  Terminal,
} from "lucide-react";
import { experience } from "@/data/profile";
import { Reveal, Stagger, fadeUp, fadeIn } from "../motion";
import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt";

const milestones = [
  {
    period: "Q2 2026",
    title: "Best Employee of the Month Honor",
    highlight: "Awarded Best Employee of the Month (April 2026) at Dot Com Infoway for delivering high-impact AI features and technical ownership.",
    tag: "Excellence Award",
  },
  {
    period: "Q1 2026",
    title: "Contextual AI & Edge Functions Rollout",
    highlight: "Engineered Supabase Edge Functions to bridge client state with LLM inference endpoints for Vizuna coaching reflections.",
    tag: "AI Architecture",
  },
  {
    period: "Q4 2025",
    title: "Production Infrastructure & AWS EC2 Triage",
    highlight: "Spearheaded server optimization, AWS EC2 troubleshooting, and PostgreSQL query tuning for high-traffic client applications.",
    tag: "Cloud & Reliability",
  },
];

const impactMetrics = [
  { label: "Deployment Reliability", value: "99.9%+", desc: "AWS EC2 & Edge Serverless Uptime" },
  { label: "AI Pipeline Latency", value: "<150ms", desc: "Edge Function to LLM Endpoint" },
  { label: "Recognition", value: "Employee of the Month", desc: "Awarded April 2026 at Dot Com Infoway" },
];

export default function Experience() {
  const [activePillar, setActivePillar] = useState<"all" | "ai" | "backend" | "cloud">("all");

  const responsibilities = [
    {
      category: "ai",
      title: "Contextual AI & Agentic Workflows",
      detail: "Integrate LLM-powered and Agentic AI workflows with backend APIs and client applications, turning raw prompts into deterministic, useful outputs.",
    },
    {
      category: "backend",
      title: "Full-Stack Development (React, Next.js, Node.js)",
      detail: "Architect end-to-end full-stack features using React.js, Next.js 15, TypeScript, and Node.js with strict type safety and modular components.",
    },
    {
      category: "backend",
      title: "Supabase & PostgreSQL Data Modeling",
      detail: "Implement low-latency database queries, Row-Level Security (RLS) policies, and Supabase Edge Functions in Deno Deploy.",
    },
    {
      category: "ai",
      title: "Vizuna AI Platform Feature Delivery",
      detail: "Contribute to Vizuna's contextual AI-powered self-improvement workflows across synchronized web and mobile application experiences.",
    },
    {
      category: "cloud",
      title: "AWS EC2 Deployment & Production Triage",
      detail: "Support AWS EC2 cloud deployment, server configuration, Linux debugging, API integration monitoring, and high-priority issue resolution.",
    },
  ];

  const filteredResponsibilities = responsibilities.filter(
    (r) => activePillar === "all" || r.category === activePillar
  );

  return (
    <section
      id="experience"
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
            04 — Production Experience & Track Record
          </div>
        </Reveal>

        {/* Section Heading */}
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
                Production engineering &{" "}
                <span style={{ color: "var(--accent)" }}>proven impact</span>.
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
              Delivering commercial web systems, contextual AI workflows, and resilient cloud architectures under real user demand.
            </p>
          </div>
        </Reveal>

        {/* Impact Metrics Banner */}
        <Reveal variants={fadeUp} delay={0.15}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: "1rem",
              marginBottom: "var(--space-xl)",
            }}
          >
            {impactMetrics.map((m, idx) => (
              <Tilt key={idx} maxTilt={7} perspective={900} style={{ height: "100%" }}>
                <TiltContent
                  style={{
                    height: "100%",
                    background: "var(--bg-secondary)",
                    backdropFilter: "blur(18px)",
                    WebkitBackdropFilter: "blur(18px)",
                    border: "1px solid var(--divider)",
                    borderRadius: "20px",
                    padding: "1.25rem 1.5rem",
                    position: "relative",
                    boxShadow: "0 16px 40px -16px rgba(0, 0, 0, 0.6)",
                  }}
                >
                <div
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.6rem",
                    color: "var(--text-muted)",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    marginBottom: "0.35rem",
                  }}
                >
                  {m.label}
                </div>
                <div
                  className="font-display"
                  style={{
                    fontSize: "1.75rem",
                    color: idx === 2 ? "var(--accent)" : "var(--text-primary)",
                    fontWeight: 700,
                    marginBottom: "0.2rem",
                  }}
                >
                  {m.value}
                </div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                  {m.desc}
                </div>
                </TiltContent>
              </Tilt>
            ))}
          </div>
        </Reveal>

        {/* Experience Timeline Card */}
        <Reveal variants={fadeUp} delay={0.2}>
          <div
            className="experience-card"
            style={{
              background: "var(--bg-secondary)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid var(--divider)",
              borderRadius: "24px",
              padding: "clamp(1.5rem, 4vw, 3rem)",
              position: "relative",
              boxShadow: "0 24px 64px -20px rgba(0, 0, 0, 0.7)",
            }}
          >
            {/* Header meta */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "1.25rem",
                marginBottom: "var(--space-md)",
                paddingBottom: "var(--space-md)",
                borderBottom: "1px solid var(--divider-subtle)",
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.7rem",
                    color: "var(--accent)",
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    marginBottom: "0.5rem",
                    background: "var(--accent-dim)",
                    padding: "0.3rem 0.75rem",
                    borderRadius: "999px",
                    border: "1px solid rgba(245, 184, 65, 0.25)",
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)" }} />
                  Active Full-Time Position • Dot Com Infoway
                </div>

                <h3
                  className="font-display"
                  style={{
                    fontSize: "var(--fs-heading)",
                    color: "var(--text-primary)",
                    lineHeight: 1.2,
                    marginBottom: "0.25rem",
                  }}
                >
                  {experience[0].role}
                </h3>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontSize: "var(--fs-body)",
                    color: "var(--text-secondary)",
                    fontWeight: 500,
                  }}
                >
                  <Briefcase size={16} color="var(--accent-secondary)" />
                  <span>{experience[0].company}</span>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "var(--fs-small)",
                  color: "var(--text-muted)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Calendar size={14} color="var(--accent)" />
                  <span>{experience[0].period}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <MapPin size={14} color="var(--text-muted)" />
                  <span>India • Full Stack & AI Engineering</span>
                </div>
              </div>
            </div>

            {/* Featured Award Commendation Box */}
            <div
              style={{
                background: "linear-gradient(135deg, rgba(245, 184, 65, 0.12) 0%, rgba(255, 224, 138, 0.05) 50%, rgba(18, 15, 10, 0.8) 100%)",
                border: "1px solid rgba(245, 184, 65, 0.35)",
                borderRadius: "18px",
                padding: "1.25rem 1.5rem",
                marginBottom: "var(--space-md)",
                display: "flex",
                alignItems: "center",
                gap: "1.25rem",
                boxShadow: "0 10px 30px rgba(245, 184, 65, 0.06)",
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "12px",
                  background: "var(--accent)",
                  color: "#090805",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Award size={24} />
              </div>

              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.65rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                    fontWeight: 700,
                  }}
                >
                  Featured Company Recognition
                </div>
                <div
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    margin: "0.2rem 0",
                  }}
                >
                  Best Employee of the Month — April 2026
                </div>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                  Honored at Dot Com Infoway for high technical reliability, delivering core AI workflows for Vizuna, and driving rapid resolution of complex production challenges.
                </p>
              </div>
            </div>

            {/* Filterable Pillar Buttons */}
            <div style={{ marginBottom: "1rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.75rem" }}>
                <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.65rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Filter Responsibilities:
                </span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {[
                    { id: "all", label: "All Areas" },
                    { id: "ai", label: "AI Workflows" },
                    { id: "backend", label: "Full Stack & DB" },
                    { id: "cloud", label: "AWS & Infra" },
                  ].map((btn) => (
                    <button
                      key={btn.id}
                      onClick={() => setActivePillar(btn.id as typeof activePillar)}
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.65rem",
                        padding: "0.3rem 0.8rem",
                        borderRadius: "999px",
                        border: "1px solid",
                        borderColor: activePillar === btn.id ? "var(--accent)" : "var(--divider)",
                        background: activePillar === btn.id ? "var(--accent)" : "transparent",
                        color: activePillar === btn.id ? "#090805" : "var(--text-secondary)",
                        fontWeight: activePillar === btn.id ? 700 : 500,
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                      }}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Responsibilities list */}
              <AnimatePresence mode="popLayout">
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {filteredResponsibilities.map((resp, i) => (
                    <motion.div
                      key={resp.title}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.85rem",
                        padding: "0.85rem 1.1rem",
                        borderRadius: "14px",
                        background: "rgba(9, 8, 5, 0.55)",
                        border: "1px solid var(--divider-subtle)",
                      }}
                    >
                      <CheckCircle2
                        size={17}
                        color="var(--accent)"
                        style={{ flexShrink: 0, marginTop: "0.2rem" }}
                      />
                      <div>
                        <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.2rem" }}>
                          {resp.title}
                        </div>
                        <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                          {resp.detail}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </AnimatePresence>
            </div>

            {/* Milestones Track */}
            <div style={{ marginTop: "1.75rem", paddingTop: "1.25rem", borderTop: "1px solid var(--divider-subtle)" }}>
              <div
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.65rem",
                  color: "var(--text-muted)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginBottom: "1rem",
                }}
              >
                Production Milestones Timeline
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "0.85rem" }}>
                {milestones.map((m, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: "0.95rem 1.15rem",
                      borderRadius: "16px",
                      background: "rgba(255, 224, 138, 0.03)",
                      border: "1px solid var(--divider)",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.4rem" }}>
                      <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.65rem", color: "var(--accent)" }}>
                        {m.period}
                      </span>
                      <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.55rem", background: "var(--accent-dim)", padding: "2px 8px", borderRadius: "999px", color: "var(--accent)", border: "1px solid rgba(245, 184, 65, 0.25)" }}>
                        {m.tag}
                      </span>
                    </div>
                    <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.3rem" }}>
                      {m.title}
                    </div>
                    <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                      {m.highlight}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech stack badge list */}
            <div
              style={{
                marginTop: "var(--space-md)",
                paddingTop: "var(--space-md)",
                borderTop: "1px solid var(--divider-subtle)",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.65rem",
                  color: "var(--text-muted)",
                  marginRight: "0.5rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                Primary Stack:
              </span>
              {[
                "React.js",
                "Next.js",
                "TypeScript",
                "Node.js",
                "Supabase",
                "PostgreSQL",
                "Edge Functions",
                "LLMs & Agentic AI",
                "AWS EC2",
              ].map((tag) => (
                <span key={tag} className="tech-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
