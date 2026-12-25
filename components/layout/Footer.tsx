"use client";

import { ArrowUp, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import SocialIconButton, {
  GithubBrandIcon,
  LinkedinBrandIcon,
} from "../ui/SocialIconButton";
import ShinyText from "../ui/ShinyText";

export default function Footer() {
  const year = 2026;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      style={{
        borderTop: "1px solid rgba(245, 184, 65, 0.16)",
        background:
          "linear-gradient(to bottom, rgba(9, 8, 5, 0.45) 0%, rgba(9, 8, 5, 0.85) 100%)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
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
              <ShinyText
                text="Mahesh.dev"
                color="#F5B841"
                shineColor="#FFFDF7"
                speed={2.2}
                delay={1}
                shineWidth={45}
                softness={0.85}
                glow={0.35}
                trigger="loop"
              />
            </a>

            <p
              style={{
                fontSize: "var(--fs-small)",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
                marginBottom: "0.5rem",
              }}
            >
              Full Stack Developer & AI Engineering specialist based in India. Crafting robust backend APIs, dynamic web frontends, and intelligent workflow systems.
            </p>
          </div>

          {/* Quick navigation */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.68rem",
                color: "var(--accent)",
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

          {/* Channels & Location */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.68rem",
                color: "var(--accent)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "1rem",
              }}
            >
              Location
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
              <div>India</div>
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
              download="Mahesh's Resume.pdf"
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
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <SocialIconButton
              href="https://github.com/Mahesh-2701"
              label="GitHub"
              icon={<GithubBrandIcon size={16} />}
            />
            <SocialIconButton
              href="https://linkedin.com/in/mahesh-v27"
              label="LinkedIn"
              icon={<LinkedinBrandIcon size={16} />}
            />
            <SocialIconButton
              href={`mailto:${profile.email}`}
              external={false}
              label="Email"
              icon={<Mail size={16} />}
            />
            <SocialIconButton
              onClick={scrollToTop}
              label="Scroll back to top"
              icon={<ArrowUp size={16} />}
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
