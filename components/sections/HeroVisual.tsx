"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Terminal,
  Play,
  RotateCcw,
  Sparkles,
  CheckCircle,
  FileCode,
  Layers,
  Database,
  Cpu,
  Wifi,
} from "lucide-react";

interface CodeTab {
  id: string;
  filename: string;
  icon: typeof FileCode;
  language: string;
  badge: string;
  codeLines: { lineNum: number; content: string; highlight?: boolean }[];
  output: string[];
}

const tabs: CodeTab[] = [
  {
    id: "ai",
    filename: "ai-workflow.ts",
    icon: Sparkles,
    language: "TypeScript • LLM",
    badge: "AI Engineering",
    codeLines: [
      { lineNum: 1, content: '// Contextual AI Workflow Engine • Mahesh' },
      { lineNum: 2, content: 'import { RAG, AgentLoop } from "@ai/engine";' },
      { lineNum: 3, content: 'import { supabase } from "@core/database";' },
      { lineNum: 4, content: '' },
      { lineNum: 5, content: 'export async function runReasoning(input: Context) {', highlight: true },
      { lineNum: 6, content: '  // 1. Vector similarity search in PostgreSQL' },
      { lineNum: 7, content: '  const vectors = await supabase.rpc("match_embeddings", {' },
      { lineNum: 8, content: '    embedding: await embed(input.situation),' },
      { lineNum: 9, content: '    threshold: 0.88,' },
      { lineNum: 10, content: '  });' },
      { lineNum: 11, content: '' },
      { lineNum: 12, content: '  // 2. Synthesize actionable coaching step with LLM' },
      { lineNum: 13, content: '  return await agent.run({ context: vectors, tools });', highlight: true },
      { lineNum: 14, content: '}' },
    ],
    output: [
      "[09:44:01] ⚡ Supabase Edge Function initialized",
      "[09:44:02] 🔍 Vector query returned 4 relevant matches (12ms)",
      "[09:44:03] 🧠 LLM synthesis complete (Claude 3.5 Sonnet)",
      "[09:44:03] ✓ Actionable steps generated in 24ms",
    ],
  },
  {
    id: "backend",
    filename: "streaming-api.ts",
    icon: Layers,
    language: "NestJS • Node.js",
    badge: "Full Stack API",
    codeLines: [
      { lineNum: 1, content: '// High-Throughput OTT Stream Controller' },
      { lineNum: 2, content: '@Controller("api/v1/streams")' },
      { lineNum: 3, content: 'export class StreamingController {' },
      { lineNum: 4, content: '  @Get(":contentId/manifest")' },
      { lineNum: 5, content: '  async getHlsManifest(@Param("contentId") id: string) {', highlight: true },
      { lineNum: 6, content: '    const manifest = await this.catalog.fetchTracks(id);' },
      { lineNum: 7, content: '    // Multi-track audio: Tamil, Hindi, Telugu, English' },
      { lineNum: 8, content: '    return this.streamService.composeAdaptiveHls(manifest);' },
      { lineNum: 9, content: '  }' },
      { lineNum: 10, content: '}' },
    ],
    output: [
      "[09:44:01] 🚀 NestJS Fastify adapter serving HTTP 200",
      "[09:44:02] 🎵 Audio tracks synced: 5 regional streams",
      "[09:44:02] ⚡ 4K UHD adaptive HLS playlist delivered (8ms)",
    ],
  },
  {
    id: "database",
    filename: "schema.sql",
    icon: Database,
    language: "PostgreSQL • RLS",
    badge: "Database",
    codeLines: [
      { lineNum: 1, content: '-- PostgreSQL Schema with Row-Level Security' },
      { lineNum: 2, content: 'CREATE TABLE reflection_sessions (' },
      { lineNum: 3, content: '  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),' },
      { lineNum: 4, content: '  user_id UUID REFERENCES auth.users(id),' },
      { lineNum: 5, content: '  embedding vector(1536),' },
      { lineNum: 6, content: '  created_at TIMESTAMPTZ DEFAULT now()' },
      { lineNum: 7, content: ');' },
      { lineNum: 8, content: 'CREATE POLICY user_privacy ON reflection_sessions' },
      { lineNum: 9, content: '  FOR ALL USING (auth.uid() = user_id);', highlight: true },
    ],
    output: [
      "[09:44:01] 🔒 Row-Level Security active & enforced",
      "[09:44:02] 📊 HNSW index built on vector(1536)",
      "[09:44:02] ✓ Sub-10ms composite query latency verified",
    ],
  },
];

export default function HeroVisual() {
  const [activeTabId, setActiveTabId] = useState<string>("ai");
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [activeLogIndex, setActiveLogIndex] = useState<number>(3);
  const [uptimeSeconds, setUptimeSeconds] = useState<number>(412);

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  useEffect(() => {
    const timer = setInterval(() => {
      setUptimeSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const triggerExecution = () => {
    setIsRunning(true);
    setActiveLogIndex(0);
    const interval = setInterval(() => {
      setActiveLogIndex((prev) => {
        if (prev >= activeTab.output.length - 1) {
          clearInterval(interval);
          setIsRunning(false);
          return activeTab.output.length - 1;
        }
        return prev + 1;
      });
    }, 350);
  };

  return (
    <div
      style={{
        width: "100%",
        background: "rgba(12, 14, 18, 0.95)",
        border: "1px solid var(--divider)",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.7), 0 0 35px rgba(199, 255, 79, 0.04)",
        overflow: "hidden",
      }}
    >
      {/* Corner Technical Accents */}
      <span style={{ position: "absolute", top: -1, left: -1, width: 14, height: 14, borderTop: "2px solid var(--accent)", borderLeft: "2px solid var(--accent)", zIndex: 10 }} />
      <span style={{ position: "absolute", top: -1, right: -1, width: 14, height: 14, borderTop: "2px solid var(--accent)", borderRight: "2px solid var(--accent)", zIndex: 10 }} />
      <span style={{ position: "absolute", bottom: -1, left: -1, width: 14, height: 14, borderBottom: "2px solid var(--accent)", borderLeft: "2px solid var(--accent)", zIndex: 10 }} />
      <span style={{ position: "absolute", bottom: -1, right: -1, width: 14, height: 14, borderBottom: "2px solid var(--accent)", borderRight: "2px solid var(--accent)", zIndex: 10 }} />

      {/* Top Window Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.5rem",
          padding: "0.6rem 0.85rem",
          background: "#08090C",
          borderBottom: "1px solid var(--divider-subtle)",
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.65rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <div style={{ display: "flex", gap: "5px" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#FF5F56", display: "inline-block" }} />
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#FFBD2E", display: "inline-block" }} />
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#27C93F", display: "inline-block" }} />
          </div>
          <span style={{ color: "var(--text-muted)" }}>mahesh-studio/core</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.3rem",
              color: "var(--accent)",
              background: "var(--accent-dim)",
              padding: "1px 6px",
              borderRadius: 2,
            }}
          >
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--accent)", animation: "pulse 1.8s infinite" }} />
            LIVE RUNTIME
          </span>
          <span style={{ color: "var(--text-muted)" }}>
            UPTIME {Math.floor(uptimeSeconds / 60)}m {uptimeSeconds % 60}s
          </span>
        </div>
      </div>

      {/* Editor Tabs */}
      <div
        style={{
          display: "flex",
          background: "#0E1014",
          borderBottom: "1px solid var(--divider)",
          overflowX: "auto",
        }}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTabId === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTabId(tab.id);
                setActiveLogIndex(tab.output.length - 1);
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.5rem 1rem",
                background: isActive ? "rgba(18, 20, 24, 0.95)" : "transparent",
                border: "none",
                borderRight: "1px solid var(--divider-subtle)",
                borderTop: isActive ? "2px solid var(--accent)" : "2px solid transparent",
                color: isActive ? "var(--text-primary)" : "var(--text-muted)",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.7rem",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.2s ease",
              }}
            >
              <Icon size={12} color={isActive ? "var(--accent)" : "var(--text-muted)"} />
              <span>{tab.filename}</span>
              <span
                style={{
                  fontSize: "0.55rem",
                  padding: "1px 4px",
                  background: isActive ? "var(--accent-dim)" : "rgba(255,255,255,0.03)",
                  color: isActive ? "var(--accent)" : "var(--text-muted)",
                  borderRadius: 2,
                }}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Code Editor Body */}
      <div
        style={{
          padding: "clamp(0.75rem, 2.5vw, 1.25rem)",
          background: "#0A0B0E",
          fontFamily: "var(--font-mono), monospace",
          fontSize: "clamp(0.72rem, 1.1vw, 0.82rem)",
          lineHeight: 1.65,
          minHeight: 200,
          overflowX: "auto",
          WebkitOverflowScrolling: "touch",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            {activeTab.codeLines.map((line) => (
              <div
                key={line.lineNum}
                style={{
                  display: "flex",
                  gap: "1.25rem",
                  background: line.highlight ? "rgba(199, 255, 79, 0.05)" : "transparent",
                  borderLeft: line.highlight ? "2px solid var(--accent)" : "2px solid transparent",
                  padding: "0 0.25rem",
                }}
              >
                <span style={{ color: "#3E4451", userSelect: "none", width: 18, textAlign: "right", flexShrink: 0 }}>
                  {line.lineNum}
                </span>
                <span
                  style={{
                    color: line.content.startsWith("//") || line.content.startsWith("--")
                      ? "#5C6370"
                      : line.content.includes("export") || line.content.includes("CREATE") || line.content.includes("import")
                      ? "#C678DD"
                      : line.content.includes("async") || line.content.includes("await") || line.content.includes("return")
                      ? "#61AFEF"
                      : line.content.includes('"')
                      ? "#98C379"
                      : line.content.includes(":")
                      ? "#E5C07B"
                      : "var(--text-primary)",
                    whiteSpace: "pre",
                  }}
                >
                  {line.content}
                </span>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive Execution Trigger Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0.5rem 1rem",
          background: "#08090C",
          borderTop: "1px solid var(--divider-subtle)",
          borderBottom: "1px solid var(--divider-subtle)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontFamily: "var(--font-mono), monospace", fontSize: "0.65rem", color: "var(--text-muted)" }}>
          <Terminal size={12} color="var(--accent)" />
          <span>TERMINAL • STDOUT</span>
        </div>

        <button
          onClick={triggerExecution}
          disabled={isRunning}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            background: isRunning ? "var(--bg-tertiary)" : "var(--accent-dim)",
            border: "1px solid var(--accent)",
            color: "var(--accent)",
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.65rem",
            padding: "0.25rem 0.65rem",
            cursor: isRunning ? "not-allowed" : "pointer",
            borderRadius: 2,
            transition: "all 0.2s ease",
          }}
        >
          {isRunning ? (
            <RotateCcw size={11} className="animate-spin" />
          ) : (
            <Play size={11} fill="currentColor" />
          )}
          <span>{isRunning ? "Executing..." : "Run Pipeline"}</span>
        </button>
      </div>

      {/* Live Terminal Output Console */}
      <div
        style={{
          padding: "0.75rem 1rem",
          background: "#050608",
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.74rem",
          minHeight: 88,
          display: "flex",
          flexDirection: "column",
          gap: "0.3rem",
        }}
      >
        {activeTab.output.slice(0, activeLogIndex + 1).map((log, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            style={{
              color: idx === activeLogIndex ? "var(--accent)" : "var(--text-secondary)",
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
            }}
          >
            <span>{log}</span>
          </motion.div>
        ))}
      </div>

      {/* Footer Specs Indicator */}
      <div
        style={{
          padding: "0.45rem 0.85rem",
          background: "#08090C",
          borderTop: "1px solid var(--divider-subtle)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.4rem",
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.6rem",
          color: "var(--text-muted)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", flexWrap: "wrap" }}>
          <span style={{ color: "var(--accent)" }}>● Next.js 15</span>
          <span>•</span>
          <span>Supabase Edge</span>
          <span>•</span>
          <span>Claude 3.5 & GPT-4o</span>
        </div>
        <div style={{ color: "var(--accent)" }}>24ms Latency</div>
      </div>
    </div>
  );
}
