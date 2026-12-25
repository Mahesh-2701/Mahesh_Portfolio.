"use client";

import { motion } from "framer-motion";
import { principles } from "@/data/profile";
import { Reveal, Stagger, fadeUp, fadeIn } from "../motion";
import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt";
import { Compass } from "lucide-react";

export default function Principles() {
  return (
    <section
      id="principles"
      className="section-padding"
      style={{
        borderTop: "1px solid var(--divider-subtle)",
        position: "relative",
      }}
    >
      <div className="section-container">
        {/* Section index */}
        <Reveal variants={fadeIn}>
          <div className="section-index" style={{ marginBottom: "var(--space-md)" }}>
            05 — Engineering Philosophy
          </div>
        </Reveal>

        {/* Section Header */}
        <Reveal variants={fadeUp} delay={0.1}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "1.5rem",
              marginBottom: "var(--space-xl)",
            }}
          >
            <div>
              <h2
                className="font-display"
                style={{
                  fontSize: "var(--fs-display)",
                  lineHeight: 1.1,
                  maxWidth: 650,
                }}
              >
                Code principles &{" "}
                <span style={{ color: "var(--accent)" }}>decision making</span>.
              </h2>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "var(--fs-mono)",
                color: "var(--text-muted)",
              }}
            >
              <Compass size={16} color="var(--accent)" />
              <span>GUIDELINES FOR PRODUCTION SYSTEMS</span>
            </div>
          </div>
        </Reveal>

        {/* Principles Grid */}
        <div
          className="principles-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "1.5rem",
          }}
        >
          {principles.map((item, i) => (
            <Reveal key={item.index} variants={fadeUp} delay={0.15 + i * 0.08}>
              <Tilt maxTilt={7} perspective={950} style={{ height: "100%" }}>
                <TiltContent
                  style={{
                    background: "var(--bg-secondary)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: "1px solid var(--divider)",
                    borderRadius: "24px",
                    padding: "clamp(1.5rem, 3vw, 2.25rem)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    position: "relative",
                    boxShadow: "0 18px 48px -18px rgba(0, 0, 0, 0.65)",
                    transition: "border-color 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--accent)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--divider)";
                  }}
                >
                {/* Top numeral */}
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.85rem",
                      color: "var(--accent)",
                      letterSpacing: "0.2em",
                      marginBottom: "1.25rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span>{item.index}</span>
                    <span
                      style={{
                        width: 24,
                        height: 1,
                        background: "var(--divider)",
                        display: "inline-block",
                      }}
                    />
                  </div>

                  <h3
                    className="font-display"
                    style={{
                      fontSize: "1.35rem",
                      lineHeight: 1.25,
                      color: "var(--text-primary)",
                      marginBottom: "1rem",
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      fontSize: "var(--fs-body)",
                      color: "var(--text-secondary)",
                      lineHeight: 1.7,
                    }}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Bottom accent indicator */}
                <div
                  style={{
                    marginTop: "2rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <span
                    style={{
                      width: 4,
                      height: 4,
                      background: "var(--accent)",
                      display: "inline-block",
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.6rem",
                      color: "var(--text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    Rule 0{i + 1}
                  </span>
                </div>
                </TiltContent>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
