"use client";

import * as React from "react";
import * as CodeBlockPrimitive from "@animate-ui/react/primitives/code-block";
import {
  CopyButton,
  CopyButtonIcon,
} from "@animate-ui/react/primitives/buttons/copy";
import { Check, Copy } from "lucide-react";

const CodeBlock = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className = "", style, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="code-block"
    className={className}
    style={{
      position: "relative",
      display: "flex",
      flexDirection: "column",
      width: "100%",
      overflow: "hidden",
      background: "rgba(9, 8, 5, 0.72)",
      fontFamily: "var(--font-mono), monospace",
      ...style,
    }}
    {...props}
  />
));
CodeBlock.displayName = "CodeBlock";

function CodeBlockHeader({
  className = "",
  style,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-header"
      className={className}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "0.5rem",
        padding: "0.5rem 0.85rem",
        background: "rgba(14, 11, 7, 0.78)",
        borderBottom: "1px solid var(--divider-subtle)",
        ...style,
      }}
      {...props}
    />
  );
}

function CodeBlockTitle({
  className = "",
  style,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-title"
      className={className}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.45rem",
        fontSize: "0.7rem",
        color: "var(--text-secondary)",
        ...style,
      }}
      {...props}
    />
  );
}

function CodeBlockActions({
  className = "",
  style,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-actions"
      className={className}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.35rem",
        ...style,
      }}
      {...props}
    />
  );
}

function CodeBlockCopyButton({
  value,
  className = "",
  style,
  ...props
}: Omit<React.ComponentProps<"button">, "value"> & { value: string }) {
  const [copied, setCopied] = React.useState(false);

  return (
    <>
      <CopyButton
        asChild
        data-slot="code-block-copy-button"
        content={value}
        delay={2000}
        onCopiedChange={setCopied}
      >
        <button
          type="button"
          data-copied={copied || undefined}
          aria-label={copied ? "Copied" : "Copy"}
          className={className}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.3rem",
            padding: "0.25rem 0.55rem",
            borderRadius: "999px",
            border: copied
              ? "1px solid rgba(245, 184, 65, 0.55)"
              : "1px solid var(--divider)",
            background: copied
              ? "var(--accent-dim)"
              : "rgba(255, 255, 255, 0.03)",
            color: copied ? "var(--accent)" : "var(--text-secondary)",
            cursor: "pointer",
            fontSize: "0.65rem",
            fontFamily: "var(--font-mono), monospace",
            transition: "all 0.2s ease",
            ...style,
          }}
          {...props}
        >
          <CopyButtonIcon
            icon={<Copy size={12} />}
            copiedIcon={<Check size={12} />}
          />
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </CopyButton>
      <span aria-live="polite" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </>
  );
}

function CodeBlockContent({
  writing = false,
  cursor = true,
  lineNumbers = true,
  className = "",
  style,
  children,
  ...props
}: React.ComponentProps<typeof CodeBlockPrimitive.Content> & {
  lineNumbers?: boolean;
}) {
  return (
    <CodeBlockPrimitive.Content
      data-slot="code-block-content"
      data-line-numbers={lineNumbers ? "true" : undefined}
      writing={writing}
      cursor={cursor}
      className={className}
      style={{
        margin: 0,
        padding: "clamp(0.75rem, 2.2vw, 1.15rem)",
        fontFamily: "var(--font-mono), monospace",
        fontSize: "clamp(0.7rem, 1.05vw, 0.82rem)",
        lineHeight: 1.65,
        minHeight: 220,
        maxHeight: 300,
        overflowX: "auto",
        overflowY: "auto",
        WebkitOverflowScrolling: "touch",
        color: "var(--text-primary)",
        ...style,
      }}
      {...props}
    >
      {children}
    </CodeBlockPrimitive.Content>
  );
}

function CodeBlockLine({
  lineNumber,
  highlight = false,
  className = "",
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  lineNumber?: number;
  highlight?: boolean;
}) {
  return (
    <div
      data-slot="code-block-line"
      className={className}
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: "clamp(0.75rem, 2vw, 1.2rem)",
        background: highlight ? "rgba(245, 184, 65, 0.08)" : "transparent",
        borderLeft: highlight
          ? "2px solid var(--accent)"
          : "2px solid transparent",
        padding: "0 0.35rem",
        borderRadius: "2px",
        whiteSpace: "pre",
        ...style,
      }}
      {...props}
    >
      {lineNumber !== undefined && (
        <span
          aria-hidden="true"
          style={{
            color: "rgba(212, 200, 174, 0.35)",
            userSelect: "none",
            width: 18,
            textAlign: "right",
            flexShrink: 0,
          }}
        >
          {lineNumber}
        </span>
      )}
      <span>{children}</span>
    </div>
  );
}

export {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
};
