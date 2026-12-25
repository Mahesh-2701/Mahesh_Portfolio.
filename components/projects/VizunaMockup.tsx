"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import {
  Sparkles,
  ShieldCheck,
  CheckCircle,
  Circle,
  Cpu,
  Layers,
  ArrowRight,
  Terminal,
} from "lucide-react";

interface ReflectionScenario {
  id: string;
  title: string;
  situation: string;
  prompt: string;
  aiInsight: string;
  recommendations: string[];
  edgeExecutionTime: string;
}

const scenarios: ReflectionScenario[] = [
  {
    id: "feedback",
    title: "Review Feedback",
    situation: "Critical architecture critique received during cross-team engineering review.",
    prompt: "How can I separate technical architectural feedback from personal performance anxiety?",
    aiInsight:
      "Architectural critique is objective technical data. Shift the focus from defensiveness to collaborative verification by requesting concrete stress test benchmarks.",
    recommendations: [
      "Draft benchmark comparison matrix for proposed microservice",
      "Schedule 15-min sync with principal engineer to review latency trade-offs",
      "Document ADR (Architectural Decision Record) with agreed invariants",
    ],
    edgeExecutionTime: "42ms Edge Latency",
  },
  {
    id: "friction",
    title: "Cross-Team Alignment",
    situation: "Sprint deadline mismatch between frontend client release and backend API deprecation.",
    prompt: "What is the optimal path to de-escalate blocker while preserving deployment cadence?",
    aiInsight:
      "Decouple deployment dependencies using backward-compatible feature flags and API response adapters. Focus on incremental rollout rather than lockstep release.",
    recommendations: [
      "Implement temporary adapter middleware for legacy endpoint contracts",
      "Wrap breaking schema changes behind dynamic feature flags",
      "Conduct joint 10-minute API contract verification call",
    ],
    edgeExecutionTime: "36ms Edge Latency",
  },
  {
    id: "priority",
    title: "Tech Debt vs Features",
    situation: "Pressure to ship rapid prototypes while database query latency is growing under high traffic.",
    prompt: "How to articulate refactoring value to product management without stalling roadmap?",
    aiInsight:
      "Translate query degradation into concrete business metrics: user bounce rate, server provisioning costs, and checkout conversion risks.",
    recommendations: [
      "Present APM p99 latency spike graph alongside conversion curves",
      "Propose composite index optimization sprint requiring only 1 dev day",
      "Set measurable SLA threshold (>200ms triggers automatic refactor)",
    ],
    edgeExecutionTime: "48ms Edge Latency",
  },
];

export default function VizunaMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>("feedback");
  const [completedActions, setCompletedActions] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<"session" | "edge-telemetry">("session");

  const currentScenario =
    scenarios.find((s) => s.id === selectedScenarioId) || scenarios[0];

  const toggleAction = (index: number) => {
    const key = `${selectedScenarioId}-${index}`;
    setCompletedActions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div
      ref={ref}
      style={{
        background: "#08090C",
        color: "var(--text-primary)",
        minHeight: 460,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Top Browser Chrome Bar */}
      <div
        style={{
          background: "#0D0F13",
          borderBottom: "1px solid var(--divider-subtle)",
          padding: "0.6rem 0.85rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <div style={{ display: "flex", gap: "5px" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#FF5F56", display: "inline-block" }} />
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#FFBD2E", display: "inline-block" }} />
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#27C93F", display: "inline-block" }} />
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.04)",
              borderRadius: "4px",
              padding: "2px 8px",
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.65rem",
              color: "var(--text-muted)",
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              maxWidth: "clamp(130px, 40vw, 240px)",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            <ShieldCheck size={11} color="var(--accent)" style={{ flexShrink: 0 }} />
            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>vizuna.com/coaching/session-492</span>
          </div>
        </div>

        {/* View toggles */}
        <div style={{ display: "flex", gap: "0.4rem" }}>
          <button
            onClick={() => setActiveTab("session")}
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.6rem",
              padding: "2px 8px",
              border: "1px solid",
              borderColor: activeTab === "session" ? "var(--accent)" : "var(--divider)",
              background: activeTab === "session" ? "var(--accent-dim)" : "transparent",
              color: activeTab === "session" ? "var(--accent)" : "var(--text-muted)",
              cursor: "pointer",
            }}
          >
            Session Flow
          </button>
          <button
            onClick={() => setActiveTab("edge-telemetry")}
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.6rem",
              padding: "2px 8px",
              border: "1px solid",
              borderColor: activeTab === "edge-telemetry" ? "var(--accent)" : "var(--divider)",
              background: activeTab === "edge-telemetry" ? "var(--accent-dim)" : "transparent",
              color: activeTab === "edge-telemetry" ? "var(--accent)" : "var(--text-muted)",
              cursor: "pointer",
            }}
          >
            Edge Telemetry
          </button>
        </div>
      </div>

      {/* Scenario selector tabs */}
      <div
        style={{
          display: "flex",
          borderBottom: "1px solid var(--divider-subtle)",
          background: "#0A0B0E",
          padding: "0.4rem 1rem",
          gap: "0.5rem",
          overflowX: "auto",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.6rem",
            color: "var(--text-muted)",
            alignSelf: "center",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginRight: "0.25rem",
          }}
        >
          Preset:
        </span>
        {scenarios.map((s) => (
          <button
            key={s.id}
            onClick={() => setSelectedScenarioId(s.id)}
            style={{
              background:
                selectedScenarioId === s.id ? "var(--bg-tertiary)" : "transparent",
              border: `1px solid ${
                selectedScenarioId === s.id ? "var(--accent)" : "var(--divider-subtle)"
              }`,
              color:
                selectedScenarioId === s.id
                  ? "var(--accent)"
                  : "var(--text-secondary)",
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.65rem",
              padding: "0.25rem 0.6rem",
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.2s ease",
            }}
          >
            {s.title}
          </button>
        ))}
      </div>

      {/* Main Body */}
      <div style={{ padding: "1.25rem", flex: 1, display: "flex", flexDirection: "column" }}>
        <AnimatePresence mode="wait">
          {activeTab === "session" ? (
            <motion.div
              key={selectedScenarioId}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              style={{ display: "flex", flexDirection: "column", gap: "1rem", flex: 1 }}
            >
              {/* Situation Card */}
              <div
                style={{
                  background: "rgba(140, 169, 255, 0.05)",
                  border: "1px solid rgba(140, 169, 255, 0.2)",
                  padding: "0.75rem 1rem",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.6rem",
                    color: "var(--accent-secondary)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: "0.25rem",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>Workplace Context</span>
                  <span>Supabase Edge Pipeline</span>
                </div>
                <p style={{ fontSize: "0.8rem", color: "var(--text-primary)", lineHeight: 1.5 }}>
                  {currentScenario.situation}
                </p>
              </div>

              {/* AI Insight Card */}
              <div
                style={{
                  background: "linear-gradient(135deg, rgba(245, 184, 65, 0.06) 0%, rgba(11, 12, 14, 0.8) 100%)",
                  border: "1px solid rgba(245, 184, 65, 0.3)",
                  padding: "0.85rem 1rem",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "0.4rem",
                  }}
                >
                  <Sparkles size={14} color="var(--accent)" />
                  <span
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.65rem",
                      color: "var(--accent)",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      fontWeight: 600,
                    }}
                  >
                    Contextual AI Coaching Synthesis
                  </span>
                  <span
                    style={{
                      marginLeft: "auto",
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.55rem",
                      color: "var(--text-muted)",
                      background: "rgba(0,0,0,0.4)",
                      padding: "1px 6px",
                    }}
                  >
                    RLS Verified
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--text-primary)",
                    lineHeight: 1.6,
                    fontWeight: 500,
                  }}
                >
                  &ldquo;{currentScenario.aiInsight}&rdquo;
                </p>
              </div>

              {/* Action Steps Checklist */}
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.6rem",
                    color: "var(--text-muted)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: "0.5rem",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>Derived Next Actions (Interactive)</span>
                  <span>Click to complete</span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  {currentScenario.recommendations.map((step, idx) => {
                    const isDone = completedActions[`${selectedScenarioId}-${idx}`];
                    return (
                      <div
                        key={idx}
                        onClick={() => toggleAction(idx)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.65rem",
                          padding: "0.5rem 0.75rem",
                          background: isDone ? "rgba(245, 184, 65, 0.08)" : "var(--bg-primary)",
                          border: `1px solid ${isDone ? "rgba(245, 184, 65, 0.3)" : "var(--divider)"}`,
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }}
                      >
                        {isDone ? (
                          <CheckCircle size={14} color="var(--accent)" />
                        ) : (
                          <Circle size={14} color="var(--text-muted)" />
                        )}
                        <span
                          style={{
                            fontSize: "0.75rem",
                            color: isDone ? "var(--accent)" : "var(--text-secondary)",
                            textDecoration: isDone ? "line-through" : "none",
                            lineHeight: 1.4,
                          }}
                        >
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="edge-telemetry"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.7rem",
                color: "var(--text-secondary)",
                background: "var(--bg-primary)",
                border: "1px solid var(--divider)",
                padding: "1rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                flex: 1,
              }}
            >
              <div style={{ color: "var(--accent)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Terminal size={14} />
                <span>Supabase Edge Function Workflow Execution Trace</span>
              </div>
              <div style={{ color: "var(--text-muted)", fontSize: "0.65rem" }}>
                [POST] /v1/functions/reflection-context-engine • HTTP 200 OK
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginTop: "0.5rem" }}>
                <div style={{ background: "var(--bg-secondary)", padding: "0.5rem", border: "1px solid var(--divider-subtle)" }}>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.55rem" }}>EDGE GATEWAY</div>
                  <div style={{ color: "var(--text-primary)", fontWeight: 600 }}>Deno Deploy Runtime</div>
                  <div style={{ color: "var(--accent)", fontSize: "0.6rem" }}>{currentScenario.edgeExecutionTime}</div>
                </div>
                <div style={{ background: "var(--bg-secondary)", padding: "0.5rem", border: "1px solid var(--divider-subtle)" }}>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.55rem" }}>ROW-LEVEL SECURITY</div>
                  <div style={{ color: "var(--text-primary)", fontWeight: 600 }}>PostgreSQL pg_crypto</div>
                  <div style={{ color: "#27C93F", fontSize: "0.6rem" }}>Encrypted Multi-Tenant</div>
                </div>
                <div style={{ background: "var(--bg-secondary)", padding: "0.5rem", border: "1px solid var(--divider-subtle)" }}>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.55rem" }}>CLIENT STATE</div>
                  <div style={{ color: "var(--text-primary)", fontWeight: 600 }}>Next.js 15 App Router</div>
                  <div style={{ color: "var(--accent-secondary)", fontSize: "0.6rem" }}>Optimistic Mutation</div>
                </div>
                <div style={{ background: "var(--bg-secondary)", padding: "0.5rem", border: "1px solid var(--divider-subtle)" }}>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.55rem" }}>MOBILE SYNC</div>
                  <div style={{ color: "var(--text-primary)", fontWeight: 600 }}>iOS & Android Endpoints</div>
                  <div style={{ color: "var(--accent)", fontSize: "0.6rem" }}>Synced via Supabase Realtime</div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Status Bar */}
      <div
        style={{
          padding: "0.5rem 1rem",
          background: "#0A0B0E",
          borderTop: "1px solid var(--divider-subtle)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.6rem",
          color: "var(--text-muted)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)" }} />
          <span>Supabase Edge Functions • Next.js • LLMs</span>
        </div>
        <div style={{ color: "var(--accent)" }}>
          {currentScenario.edgeExecutionTime}
        </div>
      </div>
    </div>
  );
}
