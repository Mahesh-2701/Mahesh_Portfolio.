"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileDown, ExternalLink, X, FileText, ShieldCheck, Eye } from "lucide-react";

interface ResumeModalProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function ResumeModal({
  isOpen: controlledIsOpen,
  onClose: controlledOnClose,
}: ResumeModalProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);

  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

  const handleClose = useCallback(() => {
    if (isControlled && controlledOnClose) {
      controlledOnClose();
    } else {
      setInternalIsOpen(false);
    }
  }, [isControlled, controlledOnClose]);

  // Listen for global custom event 'open-resume-modal'
  useEffect(() => {
    const handleGlobalOpen = () => {
      setInternalIsOpen(true);
    };
    window.addEventListener("open-resume-modal", handleGlobalOpen);
    return () => window.removeEventListener("open-resume-modal", handleGlobalOpen);
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "clamp(0.5rem, 2.5vw, 2rem)",
            background: "rgba(5, 6, 8, 0.88)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
          }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF Preview Modal"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 10 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 980,
              height: "min(94vh, 900px)",
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-accent)",
              borderRadius: "4px",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.85), 0 0 40px rgba(199, 255, 79, 0.08)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            {/* Header Toolbar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "0.65rem",
                padding: "0.75rem clamp(0.75rem, 2vw, 1.25rem)",
                background: "var(--bg-elevated)",
                borderBottom: "1px solid var(--divider)",
                minHeight: 56,
              }}
            >
              {/* File Title & Info */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", minWidth: 0, flex: "1 1 auto" }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "3px",
                    background: "var(--accent-dim)",
                    border: "1px solid rgba(199, 255, 79, 0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent)",
                    flexShrink: 0,
                  }}
                >
                  <FileText size={16} />
                </div>
                <div style={{ minWidth: 0, overflow: "hidden" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "clamp(0.75rem, 1.5vw, 0.85rem)",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      letterSpacing: "0.02em",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    Mahesh_Resume.pdf
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.68rem",
                      color: "var(--text-muted)",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    <span>Dot Com Infoway</span>
                    <span>•</span>
                    <span style={{ color: "var(--accent)" }}>Updated 2026</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", flexShrink: 0 }}>
                <a
                  href="/Mahesh_Resume.pdf"
                  download="Mahesh_Resume.pdf"
                  className="btn-primary"
                  style={{
                    padding: "0.45rem clamp(0.6rem, 1.5vw, 0.9rem)",
                    fontSize: "0.75rem",
                    gap: "0.35rem",
                  }}
                  title="Direct Download PDF"
                >
                  <FileDown size={14} />
                  <span>Download</span>
                </a>

                <a
                  href="/Mahesh_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{
                    padding: "0.45rem clamp(0.5rem, 1.5vw, 0.85rem)",
                    fontSize: "0.75rem",
                    gap: "0.35rem",
                  }}
                  title="Open in new browser tab"
                >
                  <ExternalLink size={14} />
                  <span className="hidden-on-tiny">Open Tab</span>
                </a>

                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close resume preview"
                  style={{
                    background: "transparent",
                    border: "1px solid var(--border-subtle)",
                    color: "var(--text-secondary)",
                    width: 32,
                    height: 32,
                    borderRadius: "3px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.2s ease",
                    flexShrink: 0,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--text-primary)";
                    e.currentTarget.style.borderColor = "var(--border-accent)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text-secondary)";
                    e.currentTarget.style.borderColor = "var(--border-subtle)";
                  }}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Viewer Body */}
            <div
              style={{
                flex: 1,
                position: "relative",
                background: "#18191c",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                minHeight: 0,
              }}
            >
              {/* PDF Viewer Iframe */}
              <iframe
                src="/Mahesh_Resume.pdf#toolbar=1&navpanes=0&scrollbar=1"
                title="Mahesh's Resume Document"
                style={{
                  width: "100%",
                  height: "100%",
                  border: "none",
                  display: "block",
                  background: "#1a1b1e",
                  flex: 1,
                }}
              />

              {/* Mobile Fallback Overlay Helper (in case mobile browser blocks inline PDF) */}
              <div
                style={{
                  padding: "0.55rem clamp(0.75rem, 2vw, 1.25rem)",
                  background: "var(--bg-primary)",
                  borderTop: "1px solid var(--divider)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.72rem",
                    color: "var(--text-muted)",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    minWidth: 0,
                  }}
                >
                  <ShieldCheck size={14} style={{ color: "var(--accent)", flexShrink: 0 }} />
                  <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    Mahesh • Full Stack & AI Engineering • Madurai, TN
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                  <a
                    href="/Mahesh_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.7rem",
                      color: "var(--text-secondary)",
                      textDecoration: "underline",
                      textUnderlineOffset: 3,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.25rem",
                    }}
                  >
                    <Eye size={12} />
                    Full Screen
                  </a>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.7rem" }}>•</span>
                  <a
                    href="/Mahesh_Resume.pdf"
                    download="Mahesh_Resume.pdf"
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.7rem",
                      color: "var(--accent)",
                      textDecoration: "underline",
                      textUnderlineOffset: 3,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.25rem",
                    }}
                  >
                    <FileDown size={12} />
                    Download PDF
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
