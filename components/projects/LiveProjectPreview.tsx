"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Globe, Lock, Sparkles } from "lucide-react";
import type { Project } from "@/data/profile";

export default function LiveProjectPreview({ project }: { project: Project }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [shouldLoadIframe, setShouldLoadIframe] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeScale, setIframeScale] = useState(0.5);
  const [hovered, setHovered] = useState(false);
  const targetUrl = project.websiteUrl || "#";
  const canEmbedLive = Boolean(project.websiteUrl && project.allowLiveEmbed !== false);

  /* Keep the live iframe locked to a 1024px desktop viewport scaled cleanly to fit the preview box */
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;

    const updateScale = () => {
      const width = vp.clientWidth;
      if (width > 0) {
        setIframeScale(width / 1024);
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(vp);
    return () => ro.disconnect();
  }, []);

  /* Only mount the external iframe when this card approaches the viewport and embedding is allowed */
  useEffect(() => {
    if (!canEmbedLive || shouldLoadIframe) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadIframe(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [canEmbedLive, shouldLoadIframe]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        background: "rgba(9, 8, 5, 0.9)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Sleek Browser Chrome */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.75rem",
          padding: "0.65rem 0.9rem",
          background: "rgba(18, 15, 10, 0.94)",
          borderBottom: "1px solid var(--divider-subtle)",
          position: "relative",
          zIndex: 5,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }} />
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ffbd2e" }} />
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c941" }} />
        </div>

        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.4rem",
            padding: "0.28rem 0.75rem",
            borderRadius: "999px",
            background: "rgba(9, 8, 5, 0.75)",
            border: "1px solid var(--divider-subtle)",
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.66rem",
            color: "var(--text-secondary)",
          }}
        >
          <Lock size={10} color="var(--accent)" style={{ flexShrink: 0 }} />
          <span
            style={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {project.websiteLabel || project.websiteUrl}
          </span>
        </div>

        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.25rem",
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.62rem",
            color: "var(--accent)",
            flexShrink: 0,
          }}
        >
          <span>LIVE</span>
          <ArrowUpRight size={12} />
        </span>
      </div>

      {/* Viewport Area (1024 / 450 matches the exact full-size screenshot aspect ratio with zero stretch) */}
      <div
        ref={viewportRef}
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "1024 / 450",
          overflow: "hidden",
          background:
            "radial-gradient(circle at 50% 30%, rgba(245, 184, 65, 0.14) 0%, rgba(9, 8, 5, 0.96) 75%)",
        }}
      >
        {/* Instant Screenshot / Fallback Layer while iframe loads or if blocked */}
        {project.previewImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.previewImage}
            alt={`${project.title} preview`}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "center center",
              opacity: iframeLoaded ? 0 : 1,
              transition: "opacity 0.45s ease",
              pointerEvents: "none",
            }}
          />
        ) : (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "1.5rem",
              textAlign: "center",
              gap: "0.65rem",
              opacity: iframeLoaded ? 0.08 : 1,
              transition: "opacity 0.4s ease",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: "14px",
                background: "var(--accent-dim)",
                border: "1px solid rgba(245, 184, 65, 0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--accent)",
              }}
            >
              <Globe size={21} />
            </div>
            <div
              className="font-display"
              style={{
                fontSize: "1.15rem",
                fontWeight: 700,
                color: "var(--text-primary)",
              }}
            >
              {project.title}
            </div>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.3rem",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.68rem",
                color: "var(--accent-secondary)",
              }}
            >
              <Sparkles size={11} />
              {shouldLoadIframe ? "Loading live preview..." : project.websiteLabel}
            </span>
          </div>
        )}

        {/* Viewport-Gated 1024px Scaled Live Iframe (for embed-compatible sites) */}
        {canEmbedLive && shouldLoadIframe && (
          <iframe
            src={project.websiteUrl}
            title={`${project.title} live preview`}
            loading="lazy"
            onLoad={() => setIframeLoaded(true)}
            sandbox="allow-scripts allow-same-origin allow-popups"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "1024px",
              height: "450px",
              transform: `scale(${iframeScale})`,
              transformOrigin: "top left",
              border: "none",
              pointerEvents: "none",
              opacity: iframeLoaded ? 1 : 0,
              transition: "opacity 0.45s ease",
              background: "#090805",
            }}
          />
        )}
      </div>

      {/* Dedicated Full-Card Clickable Link Overlay (Guaranteed New-Tab Navigation) */}
      {project.websiteUrl && (
        <a
          href={targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} in new tab`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            window.open(targetUrl, "_blank", "noopener,noreferrer");
          }}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 20,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            padding: "1.15rem",
            textDecoration: "none",
            cursor: "pointer",
            pointerEvents: "auto",
            background: hovered
              ? "rgba(9, 8, 5, 0.35)"
              : "linear-gradient(to top, rgba(9, 8, 5, 0.52) 0%, transparent 40%)",
            transition: "background 0.25s ease",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              padding: "0.5rem 1.05rem",
              borderRadius: "999px",
              background: hovered ? "var(--accent)" : "rgba(18, 15, 10, 0.88)",
              color: hovered ? "#090805" : "var(--text-primary)",
              border: "1px solid rgba(245, 184, 65, 0.45)",
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              backdropFilter: "blur(12px)",
              boxShadow: hovered
                ? "0 8px 24px rgba(245, 184, 65, 0.35)"
                : "0 4px 16px rgba(0, 0, 0, 0.45)",
              transform: hovered ? "translateY(-3px)" : "translateY(0)",
              transition: "all 0.25s ease",
            }}
          >
            <span>Open {project.websiteLabel || project.title}</span>
            <ArrowUpRight size={14} />
          </span>
        </a>
      )}
    </div>
  );
}
