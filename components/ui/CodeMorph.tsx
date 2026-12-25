"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo } from "react";

export interface CodeLine {
  lineNum: number;
  content: string;
  highlight?: boolean;
}

type TokenKind =
  | "comment"
  | "keyword"
  | "string"
  | "number"
  | "type"
  | "function"
  | "operator"
  | "text"
  | "space";

interface Token {
  value: string;
  kind: TokenKind;
}

const KEYWORDS = new Set([
  "import",
  "from",
  "export",
  "async",
  "function",
  "const",
  "let",
  "await",
  "return",
  "class",
  "CREATE",
  "TABLE",
  "PRIMARY",
  "KEY",
  "DEFAULT",
  "REFERENCES",
  "POLICY",
  "ON",
  "FOR",
  "ALL",
  "USING",
]);

const TYPES = new Set([
  "Context",
  "string",
  "UUID",
  "TIMESTAMPTZ",
  "vector",
  "RAG",
  "AgentLoop",
  "StreamingController",
]);

const TOKEN_COLORS: Record<TokenKind, string> = {
  comment: "#94866B",
  keyword: "#F5B841",
  string: "#FFF0C2",
  number: "#FFE08A",
  type: "#FFE8A3",
  function: "#FFC857",
  operator: "#D4C8AE",
  text: "#FFFBF0",
  space: "transparent",
};

function tokenizeLine(line: string): Token[] {
  const trimmed = line.trimStart();
  if (trimmed.startsWith("//") || trimmed.startsWith("--")) {
    return [{ value: line, kind: "comment" }];
  }

  const tokens: Token[] = [];
  const regex =
    /(\s+|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/.*$|--.*$|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b|[{}()[\].,:;@=<>+-/*]+)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ value: line.slice(lastIndex, match.index), kind: "text" });
    }
    const val = match[0];
    let kind: TokenKind = "text";

    if (/^\s+$/.test(val)) {
      kind = "space";
    } else if (val.startsWith("//") || val.startsWith("--")) {
      kind = "comment";
    } else if (val.startsWith('"') || val.startsWith("'")) {
      kind = "string";
    } else if (/^\d/.test(val)) {
      kind = "number";
    } else if (KEYWORDS.has(val)) {
      kind = "keyword";
    } else if (TYPES.has(val)) {
      kind = "type";
    } else if (/^[{}()[\].,:;@=<>+-/*]+$/.test(val)) {
      kind = "operator";
    } else {
      const nextChar = line[regex.lastIndex];
      if (nextChar === "(") {
        kind = "function";
      }
    }

    tokens.push({ value: val, kind });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({ value: line.slice(lastIndex), kind: "text" });
  }

  return tokens;
}

interface CodeMorphProps {
  snippetId: string;
  lines: CodeLine[];
}

export default function CodeMorph({ snippetId, lines }: CodeMorphProps) {
  const tokenizedLines = useMemo(
    () =>
      lines.map((line) => ({
        ...line,
        tokens: tokenizeLine(line.content),
      })),
    [lines]
  );

  let runningTokenIdx = 0;

  return (
    <div
      style={{
        padding: "clamp(0.75rem, 2.5vw, 1.25rem)",
        background: "rgba(9, 8, 5, 0.72)",
        fontFamily: "var(--font-mono), monospace",
        fontSize: "clamp(0.7rem, 1.05vw, 0.82rem)",
        lineHeight: 1.65,
        minHeight: 220,
        overflowX: "auto",
        WebkitOverflowScrolling: "touch",
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={snippetId}
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.14 } }}
        >
          {tokenizedLines.map((line) => (
            <div
              key={`${snippetId}-line-${line.lineNum}`}
              style={{
                display: "flex",
                gap: "clamp(0.75rem, 2vw, 1.25rem)",
                background: line.highlight ? "rgba(245, 184, 65, 0.08)" : "transparent",
                borderLeft: line.highlight
                  ? "2px solid var(--accent)"
                  : "2px solid transparent",
                padding: "0 0.35rem",
                borderRadius: "2px",
              }}
            >
              <span
                style={{
                  color: "rgba(212, 200, 174, 0.35)",
                  userSelect: "none",
                  width: 18,
                  textAlign: "right",
                  flexShrink: 0,
                }}
              >
                {line.lineNum}
              </span>
              <span style={{ whiteSpace: "pre" }}>
                {line.tokens.length === 0 ? (
                  " "
                ) : (
                  line.tokens.map((token, idx) => {
                    const tokenDelay = Math.min(runningTokenIdx * 0.006, 0.32);
                    runningTokenIdx += 1;

                    if (token.kind === "space") {
                      return <span key={idx}>{token.value}</span>;
                    }

                    return (
                      <motion.span
                        key={`${snippetId}-${line.lineNum}-${idx}-${token.value}`}
                        initial={{ opacity: 0, y: 5, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{
                          duration: 0.28,
                          delay: tokenDelay,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{
                          display: "inline-block",
                          color: TOKEN_COLORS[token.kind],
                        }}
                      >
                        {token.value}
                      </motion.span>
                    );
                  })
                )}
              </span>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
