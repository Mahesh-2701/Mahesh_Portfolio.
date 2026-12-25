"use client";

import {
  Bot,
  Brain,
  Cpu,
  Database,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Webhook,
  Workflow,
  Zap,
} from "lucide-react";

interface SkillIconProps {
  name: string;
  size?: number;
}

export default function SkillIcon({ name, size = 14 }: SkillIconProps) {
  const key = name.toLowerCase().trim();

  if (key.includes("javascript")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#F7DF1E" />
        <path
          d="M10.8 17.6c0 1.4-.8 2.2-2.1 2.2-.9 0-1.6-.4-2-1.1l1.1-.7c.2.4.5.6.9.6.4 0 .7-.2.7-.8v-4.4h1.4v4.2zm3.9 2.2c-1.3 0-2.2-.6-2.7-1.4l1.1-.7c.3.5.8.9 1.6.9.7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.2-1.1l-.4-.2c-1.1-.5-1.9-1.1-1.9-2.3 0-1.1.9-2 2.3-2 1 0 1.7.3 2.2 1.2l-1.1.7c-.3-.4-.6-.6-1.1-.6-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.4.2c1.3.6 2 1.1 2 2.4 0 1.4-1.1 2.2-2.6 2.2z"
          fill="#090805"
        />
      </svg>
    );
  }

  if (key.includes("typescript")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#3178C6" />
        <path
          d="M13.5 12.2H11v6.6H9.3v-6.6H6.8v-1.4h6.7v1.4zm5.6 4.7c0 1.3-1 2.1-2.6 2.1-1 0-2-.4-2.5-1l.9-1.1c.5.5 1 .7 1.6.7.6 0 1-.3 1-.7s-.3-.6-1.2-.9c-1.3-.4-2.1-.9-2.1-2.1 0-1.2 1-2 2.4-2 .9 0 1.7.3 2.3.8l-.8 1.1c-.4-.3-.9-.5-1.4-.5-.6 0-.9.2-.9.6s.3.6 1.2.9c1.3.4 2.1 1 2.1 2.1z"
          fill="#fff"
        />
      </svg>
    );
  }

  if (key.includes("python")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S4 6 4 10s2.2 3.9 2.2 3.9h1.3v-1.9s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.1S15.9 2 11.9 2zm-2.1 1.2c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z"
          fill="#3776AB"
        />
        <path
          d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5S20 18 20 14s-2.2-3.9-2.2-3.9h-1.3V12s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.7S8.1 22 12.1 22zm2.1-1.2c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z"
          fill="#FFD43B"
        />
      </svg>
    );
  }

  if (key.includes("react")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.5" />
      </svg>
    );
  }

  if (key.includes("next.js")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#090805" stroke="#FFFDF7" strokeWidth="1.4" />
        <path d="M8.5 16V8l7.8 9.8M15.5 8v5" stroke="#FFFDF7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes("tailwind")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.2-4.6-2.2z"
          fill="#38BDF8"
        />
      </svg>
    );
  }

  if (key.includes("vue")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M2 4h4.5L12 13.5 17.5 4H22L12 21 2 4z" fill="#41B883" />
        <path d="M6.5 4H10l2 3.5L14 4h3.5L12 13.5 6.5 4z" fill="#35495E" />
      </svg>
    );
  }

  if (key.includes("node.js") || key.includes("express")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" fill="#539E43" />
        <path d="M9.5 15.2V8.8l5 6.4V8.8" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes("nestjs")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3c-4.5 0-8 3.2-8 7.5 0 3.6 2.8 6.4 6 8.3.9.5 2 1.2 2 2.2 0-1 1.1-1.7 2-2.2 3.2-1.9 6-4.7 6-8.3C20 6.2 16.5 3 12 3z"
          fill="#E0234E"
        />
      </svg>
    );
  }

  if (key.includes("fastapi")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#05998B" />
        <path d="M13 6l-5 7h4l-1 5 5-7h-4l1-5z" fill="#fff" />
      </svg>
    );
  }

  if (key.includes("html")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#E34F26" />
        <path d="M16 7H8l.4 4h7.2l-.4 4.5-3.2.9-3.2-.9-.2-2.2" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes("css")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#1572B6" />
        <path d="M8 7.5h8l-.5 4H9.5l.2 2.5 2.3.7 2.3-.7.2-1.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes("postgres")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="7" rx="7" ry="3" stroke="#336791" strokeWidth="1.8" fill="rgba(51,103,145,0.25)" />
        <path d="M5 7v10c0 1.7 3.1 3 7 3s7-1.3 7-3V7" stroke="#336791" strokeWidth="1.8" />
        <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" stroke="#336791" strokeWidth="1.5" />
      </svg>
    );
  }

  if (key.includes("mongodb")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2.5C9.2 6.5 7 9.8 7 13.5c0 3 2.1 5.5 5 6.5 2.9-1 5-3.5 5-6.5 0-3.7-2.2-7-5-11z" fill="#47A248" />
        <path d="M12 6v15.5" stroke="#FFFDF7" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes("supabase")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13.5 21c-.5.6-1.5.2-1.5-.6V13h7.2c.9 0 1.4 1.1.8 1.8L13.5 21z" fill="#3ECF8E" />
        <path d="M10.5 3c.5-.6 1.5-.2 1.5.6V11H4.8c-.9 0-1.4-1.1-.8-1.8L10.5 3z" fill="#3ECF8E" opacity="0.75" />
      </svg>
    );
  }

  if (key.includes("redis")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="8" rx="8" ry="3.2" fill="#DC382D" />
        <path d="M4 12.5c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2M4 16.5c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2" stroke="#DC382D" strokeWidth="1.8" />
      </svg>
    );
  }

  if (key.includes("docker")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="9" width="3.5" height="3" rx="0.6" fill="#2496ED" />
        <rect x="8.2" y="9" width="3.5" height="3" rx="0.6" fill="#2496ED" />
        <rect x="12.4" y="9" width="3.5" height="3" rx="0.6" fill="#2496ED" />
        <rect x="8.2" y="5.3" width="3.5" height="3" rx="0.6" fill="#2496ED" />
        <path d="M2 13.5h17c1.5 0 2.7-.8 3-2 .3 3.5-2.5 7.5-9.5 7.5-6.5 0-10-3-10.5-5.5z" fill="#2496ED" />
      </svg>
    );
  }

  if (key.includes("aws") || key.includes("s3")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 16c4 2.5 8 2.5 12 0" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
        <path d="M16.5 15l2 .8-.6 2" stroke="#FF9900" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 11l3-6 3 6M13 11l2-6 2 6" stroke="#FFFDF7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes("github") || key === "git") {
    return <GitBranch size={size} color="#F5B841" />;
  }
  if (key.includes("sql") || key.includes("mysql") || key.includes("database")) {
    return <Database size={size} color="#FFE08A" />;
  }
  if (key.includes("websocket")) {
    return <Webhook size={size} color="#F5B841" />;
  }
  if (key.includes("rest") || key.includes("cdn") || key.includes("edge") || key.includes("kafka")) {
    return <Globe size={size} color="#FFE08A" />;
  }
  if (key.includes("llm") || key.includes("rag") || key.includes("langchain") || key.includes("generative")) {
    return <Sparkles size={size} color="#F5B841" />;
  }
  if (key.includes("agent") || key.includes("hermes") || key.includes("openclaw")) {
    return <Bot size={size} color="#F5B841" />;
  }
  if (key.includes("embedding") || key.includes("vector")) {
    return <Brain size={size} color="#FFE08A" />;
  }
  if (key.includes("mcp") || key.includes("tool") || key.includes("n8n")) {
    return <Workflow size={size} color="#F5B841" />;
  }
  if (key.includes("auth") || key.includes("rls")) {
    return <ShieldCheck size={size} color="#F5B841" />;
  }
  if (key.includes("system") || key.includes("microservice")) {
    return <Network size={size} color="#FFE08A" />;
  }
  if (key.includes("cursor") || key.includes("ffmpeg")) {
    return <Terminal size={size} color="#F5B841" />;
  }
  if (key.includes("key")) {
    return <KeyRound size={size} color="#F5B841" />;
  }
  if (key.includes("server")) {
    return <Server size={size} color="#FFE08A" />;
  }
  if (key.includes("optimization")) {
    return <Zap size={size} color="#F5B841" />;
  }
  if (key.includes("stack") || key.includes("architecture")) {
    return <Layers size={size} color="#FFE08A" />;
  }

  return <Cpu size={size} color="#F5B841" />;
}
