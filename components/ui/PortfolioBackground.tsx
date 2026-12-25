"use client";

import { useEffect, useState } from "react";
import ParticleRays from "./ParticleRays";
import { StarsBackground } from "../animate-ui/backgrounds/stars";

/**
 * Full-viewport fixed WebGL ParticleRays + Animate UI StarsBackground.
 * Adapts particle density and beam spread across mobile, tablet, and desktop
 * viewports so it stays smooth at 60fps while preserving legibility.
 */
export default function PortfolioBackground() {
  const [viewport, setViewport] = useState<"mobile" | "tablet" | "desktop">("desktop");

  useEffect(() => {
    const updateViewport = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setViewport("mobile");
      } else if (width < 1024) {
        setViewport("tablet");
      } else {
        setViewport("desktop");
      }
    };

    updateViewport();
    window.addEventListener("resize", updateViewport, { passive: true });
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const config =
    viewport === "mobile"
      ? { particleCount: 2800, spread: 1.15, length: 1.05, hoverRadius: 0.22, intensity: 0.85 }
      : viewport === "tablet"
      ? { particleCount: 4500, spread: 1.05, length: 1.02, hoverRadius: 0.18, intensity: 0.9 }
      : { particleCount: 6500, spread: 1, length: 1, hoverRadius: 0.16, intensity: 0.95 };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        height: "100dvh",
        width: "100vw",
        background: "radial-gradient(ellipse at bottom, #161209 0%, #090805 100%)",
      }}
    >
      {/* Parallax 3-layer Golden Starfield */}
      <StarsBackground
        starColor="#FFE08A"
        factor={0.04}
        speed={55}
        pointerEvents={false}
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.72,
        }}
      />

      {/* WebGL2 Golden ParticleRays layered with screen blend */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          mixBlendMode: "screen",
        }}
      >
        <ParticleRays
          color="#F5B841"
          particleColor="#FFE08A"
          angle={0}
          spread={config.spread}
          length={config.length}
          intensity={config.intensity}
          particleCount={config.particleCount}
          sparkle={1}
          hoverRadius={config.hoverRadius}
          rippleStrength={1}
          intro={true}
        />
      </div>

      {/* Subtle vignette so foreground typography and cards stay high-contrast */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 25%, rgba(9, 8, 5, 0.22) 0%, rgba(9, 8, 5, 0.72) 100%)",
        }}
      />
    </div>
  );
}
