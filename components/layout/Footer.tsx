"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      style={{
        borderTop: "1px solid var(--divider)",
        background: "var(--bg-secondary)",
        padding: "var(--space-xl) 0 var(--space-lg) 0",
        position: "relative",
      }}
    >
      <div className="section-container">
        {/* Top footer grid */}
        <div
          className="footer-grid"
          style={{
            marginBottom: "var(--space-xl)",
            paddingBottom: "var(--space-lg)",
            borderBottom: "1px solid var(--divider-subtle)",
          }}
        >
          {/* Brand & bio */}
          <div style={{ maxWidth: 440 }}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              style={{
                fontFamily: "var(--font-display), sans-serif",
                fontSize: "1.25rem",
                fontWeight: 700,
                color: "var(--text-primary)",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                marginBottom: "0.75rem",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  background: "var(--accent)",
                  display: "inline-block",
                }}
              />
              MAHESH<span style={{ color: "var(--accent)" }}>.DEV</span>
            </a>

            <p
              style={{
                fontSize: "var(--fs-small)",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
                marginBottom: "1.25rem",
              }}
            >
              Full Stack Developer & AI Engineering specialist based in Madurai, India. Crafting robust backend APIs, dynamic web frontends, and intelligent workflow systems.
            </p>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.65rem",
                color: "var(--accent)",
                padding: "0.3rem 0.6rem",
                background: "var(--accent-dim)",
                border: "1px solid rgba(199, 255, 79, 0.2)",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "var(--accent)",
                }}
              />
              System Status: All Services Operational
            </div>
          </div>

          {/* Quick navigation */}
          <div>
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
              Navigation
            </div>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "0.6rem",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "var(--fs-small)",
              }}
            >
              {[
                { label: "Overview", href: "#hero" },
                { label: "Technical Skills", href: "#skills" },
                { label: "Selected Work", href: "#work" },
                { label: "About", href: "#about" },
                { label: "Experience", href: "#experience" },
                { label: "Principles", href: "#principles" },
                { label: "Contact", href: "#contact" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    style={{
                      color: "var(--text-secondary)",
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--accent)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--text-secondary)")
                    }
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Channels & Coordinates */}
          <div>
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
              Coordinates
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "var(--fs-small)",
                color: "var(--text-secondary)",
              }}
            >
              <div>Madurai, TN, India</div>
              <div>09.94° N, 78.12° E</div>
              <div>UTC +05:30 (IST)</div>
              <div style={{ marginTop: "0.5rem" }}>
                <a
                  href={`mailto:${profile.email}`}
                  style={{
                    color: "var(--accent)",
                    textDecoration: "none",
                    wordBreak: "break-all",
                  }}
                >
                  {profile.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.7rem",
            color: "var(--text-muted)",
          }}
        >
          <div>
            © {year} {profile.name}. All rights reserved.
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
            <a
              href="/Mahesh_Resume.pdf"
              download="Mahesh_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (e.button === 0 && !e.metaKey && !e.ctrlKey) {
                  e.preventDefault();
                  window.dispatchEvent(new CustomEvent("open-resume-modal"));
                }
              }}
              style={{
                color: "var(--accent)",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.3rem",
              }}
            >
              Resume (PDF) ↗
            </a>
            <span>•</span>
            <span>Built with Next.js 16, TypeScript & Framer Motion</span>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              background: "var(--bg-primary)",
              border: "1px solid var(--divider)",
              color: "var(--text-secondary)",
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.7rem",
              padding: "0.4rem 0.75rem",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.color = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--divider)";
              e.currentTarget.style.color = "var(--text-secondary)";
            }}
          >
            <span>Top</span>
            <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
}
