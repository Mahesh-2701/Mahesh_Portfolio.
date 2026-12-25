"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, ChevronRight } from "lucide-react";
import { profile, projects, experience, skillCategories, education } from "@/data/profile";

interface LogEntry {
  type: "input" | "output" | "error" | "system";
  text: string;
}

const welcomeLogs: LogEntry[] = [
  {
    type: "system",
    text: "Mahesh Interactive Developer CLI v2.4.0 [x86_64-node-runtime]",
  },
  {
    type: "system",
    text: "Type 'help' to inspect available developer commands, or 'clear' to reset.",
  },
];

export default function InteractiveConsole() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [logs, setLogs] = useState<LogEntry[]>(welcomeLogs);
  const inputRef = useRef<HTMLInputElement>(null);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  // Global hotkey: backquote (`) or Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    const newLogs: LogEntry[] = [...logs, { type: "input", text: cmdStr }];

    switch (trimmed) {
      case "help":
        newLogs.push({
          type: "output",
          text: `Available commands:
  • about       - Overview of Mahesh and current focus
  • skills      - Core tech stack & AI competencies
  • projects    - Selected production & AI projects
  • experience  - Dot Com Infoway role & accomplishments
  • education   - B.Sc. Computer Science & coursework
  • contact     - Email, phone, GitHub, LinkedIn
  • clear       - Clear terminal output
  • exit        - Close terminal interface`,
        });
        break;

      case "about":
        newLogs.push({
          type: "output",
          text: `${profile.name} - ${profile.title}\n${profile.location}\nCurrently: ${profile.role} at ${profile.company}.\n"${profile.heroTagline}"`,
        });
        break;

      case "skills":
        newLogs.push({
          type: "output",
          text: `Core Technical Stack:
  Frontend:  React.js, Next.js, TypeScript, Tailwind CSS
  Backend:   Node.js, NestJS, FastAPI, REST APIs, WebSockets
  AI:        LLMs, RAG, Agentic AI, LangChain, Vector Search, Tool Calling, MCP
  Databases: PostgreSQL, MongoDB, Redis, Supabase, Row-Level Security
  Cloud:     AWS EC2, Docker, CDN, Kafka, Supabase Edge Functions`,
        });
        break;

      case "projects":
        newLogs.push({
          type: "output",
          text: projects
            .map(
              (p) =>
                `[${p.index}] ${p.title} (${p.category}) - ${p.subtitle}\n    Stack: ${p.technologies.join(
                  ", "
                )}`
            )
            .join("\n\n"),
        });
        break;

      case "experience":
        newLogs.push({
          type: "output",
          text: `${experience[0].role} @ ${experience[0].company} (${experience[0].period})\nAchievement: ${experience[0].achievement}\nKey Areas: React, Next.js, Node.js, Supabase, PostgreSQL, LLM/Agentic AI workflows, AWS EC2.`,
        });
        break;

      case "education":
        newLogs.push({
          type: "output",
          text: `${education.degree} (${education.period})\n${education.institution}\nCoursework: ${education.coursework.join(
            ", "
          )}`,
        });
        break;

      case "contact":
        newLogs.push({
          type: "output",
          text: `Email:    ${profile.email}\nPhone:    ${profile.phone}\nGitHub:   ${profile.github}\nLinkedIn: ${profile.linkedin}\nLocation: ${profile.location}`,
        });
        break;

      case "clear":
        setLogs([]);
        setInputVal("");
        return;

      case "exit":
      case "quit":
        setIsOpen(false);
        setInputVal("");
        return;

      case "":
        break;

      default:
        newLogs.push({
          type: "error",
          text: `Command not recognized: '${cmdStr}'. Type 'help' for supported commands.`,
        });
        break;
    }

    setLogs(newLogs);
    setInputVal("");
  };

  return (
    <>
      {/* Floating CLI trigger button in bottom right */}
      <div
        style={{
          position: "fixed",
          bottom: "1.75rem",
          right: "1.75rem",
          zIndex: 90,
        }}
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle developer terminal"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.6rem",
            background: "rgba(16, 13, 8, 0.86)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid var(--divider)",
            borderRadius: "999px",
            padding: "0.65rem 1.15rem",
            color: "var(--text-primary)",
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.75rem",
            cursor: "pointer",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.55)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--accent)";
            e.currentTarget.style.color = "var(--accent)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--divider)";
            e.currentTarget.style.color = "var(--text-primary)";
          }}
        >
          <TerminalIcon size={14} color="var(--accent)" />
          <span>Dev CLI</span>
          <span
            style={{
              fontSize: "0.6rem",
              background: "var(--accent-dim)",
              border: "1px solid rgba(245, 184, 65, 0.25)",
              borderRadius: "999px",
              padding: "2px 7px",
              color: "var(--accent)",
              marginLeft: "0.2rem",
            }}
          >
            ⌘K
          </span>
        </button>
      </div>

      {/* Terminal Modal Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "fixed",
              bottom: "5rem",
              right: "clamp(1rem, 3vw, 2rem)",
              width: "min(620px, calc(100vw - 2rem))",
              height: isMinimized ? "46px" : "420px",
              background: "rgba(10, 8, 5, 0.92)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid var(--divider)",
              borderRadius: "20px",
              zIndex: 95,
              display: "flex",
              flexDirection: "column",
              boxShadow: "0 25px 60px rgba(0,0,0,0.8), 0 0 40px rgba(245, 184, 65, 0.05)",
              overflow: "hidden",
            }}
          >
            {/* Top Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0.6rem 1rem",
                background: "var(--bg-secondary)",
                borderBottom: "1px solid var(--divider)",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.7rem",
                color: "var(--text-secondary)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "var(--accent)",
                  }}
                />
                <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                  terminal@mahesh-portfolio: ~
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  aria-label="Toggle minimize"
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--text-muted)",
                    cursor: "pointer",
                    padding: 4,
                  }}
                >
                  {isMinimized ? <Maximize2 size={13} /> : <Minimize2 size={13} />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close terminal"
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--text-muted)",
                    cursor: "pointer",
                    padding: 4,
                  }}
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Terminal Body */}
            {!isMinimized && (
              <>
                <div
                  style={{
                    flex: 1,
                    overflowY: "auto",
                    padding: "1rem",
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.75rem",
                    lineHeight: 1.6,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                  }}
                  onClick={() => inputRef.current?.focus()}
                >
                  {logs.map((log, idx) => (
                    <div
                      key={idx}
                      style={{
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-word",
                        color:
                          log.type === "input"
                            ? "var(--accent)"
                            : log.type === "error"
                            ? "#FF6B6B"
                            : log.type === "system"
                            ? "var(--text-muted)"
                            : "var(--text-primary)",
                      }}
                    >
                      {log.type === "input" && (
                        <span style={{ color: "var(--text-muted)", marginRight: "0.5rem" }}>
                          $
                        </span>
                      )}
                      {log.text}
                    </div>
                  ))}
                  <div ref={logEndRef} />
                </div>

                {/* Input prompt line */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleCommand(inputVal);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.6rem 1rem",
                    background: "rgba(255,255,255,0.02)",
                    borderTop: "1px solid var(--divider-subtle)",
                    fontFamily: "var(--font-mono), monospace",
                  }}
                >
                  <span style={{ color: "var(--accent)", fontSize: "0.8rem" }}>$</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    placeholder="type 'help', 'skills', 'projects', 'contact'..."
                    style={{
                      flex: 1,
                      background: "transparent",
                      border: "none",
                      outline: "none",
                      color: "var(--text-primary)",
                      fontFamily: "inherit",
                      fontSize: "0.75rem",
                    }}
                  />
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
