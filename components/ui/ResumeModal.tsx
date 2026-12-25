"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileDown, ExternalLink, X, FileText, ShieldCheck, Eye, Check } from "lucide-react";

interface ResumeModalProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function ResumeModal({
  isOpen: controlledIsOpen,
  onClose: controlledOnClose,
}: ResumeModalProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [downloadState, setDownloadState] = useState<"idle" | "downloading" | "done">("idle");

  const triggerAnimatedDownload = useCallback(() => {
    setDownloadState("downloading");
    const link = document.createElement("a");
    link.href = "/Mahesh_Resume.pdf";
    link.download = "Mahesh's Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      setDownloadState("done");
      setTimeout(() => setDownloadState("idle"), 1800);
    }, 550);
  }, []);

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
            initial={{ scale: 0.94, opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={{ scale: 1, opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ scale: 0.95, opacity: 0, y: 12, filter: "blur(6px)" }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 980,
              height: "min(94vh, 900px)",
              background: "rgba(14, 11, 7, 0.92)",
              backdropFilter: "blur(24px) saturate(1.4)",
              WebkitBackdropFilter: "blur(24px) saturate(1.4)",
              border: "1px solid var(--border-accent)",
              borderRadius: "24px",
              boxShadow: "0 28px 64px -12px rgba(0, 0, 0, 0.88), 0 0 48px rgba(245, 184, 65, 0.1)",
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
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", minWidth: 0, flex: "1 1 auto" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }} className="hidden-on-tiny">
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }} />
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ffbd2e" }} />
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c941" }} />
                </div>
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "10px",
                    background: "var(--accent-dim)",
                    border: "1px solid rgba(245, 184, 65, 0.3)",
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
                    Mahesh&apos;s Resume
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
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }}>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={triggerAnimatedDownload}
                  className="btn-primary"
                  style={{
                    padding: "0.5rem clamp(0.75rem, 1.5vw, 1.05rem)",
                    fontSize: "0.75rem",
                    gap: "0.4rem",
                  }}
                  title="Download PDF"
                >
                  <motion.span
                    animate={
                      downloadState === "downloading"
                        ? { y: [0, 3, 0] }
                        : { y: 0 }
                    }
                    transition={{ repeat: downloadState === "downloading" ? Infinity : 0, duration: 0.45 }}
                    style={{ display: "inline-flex", alignItems: "center" }}
                  >
                    {downloadState === "done" ? <Check size={14} /> : <FileDown size={14} />}
                  </motion.span>
                  <span>
                    {downloadState === "downloading"
                      ? "Downloading..."
                      : downloadState === "done"
                      ? "Downloaded"
                      : "Download"}
                  </span>
                </motion.button>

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
                    width: 34,
                    height: 34,
                    borderRadius: "999px",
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
                title="Mahesh's Resume"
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
                    Mahesh • Full Stack & AI Engineering • India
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
                    download="Mahesh's Resume.pdf"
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
