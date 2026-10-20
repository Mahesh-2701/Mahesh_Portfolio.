"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  Play,
  Pause,
  Volume2,
  Maximize2,
  Tv,
  Film,
  Server,
  Layers,
  Database,
  Radio,
  Check,
} from "lucide-react";

interface MovieContent {
  id: string;
  title: string;
  genre: string;
  year: string;
  badge: string;
  duration: string;
  languages: string[];
  description: string;
  bgGradient: string;
}

const catalog: MovieContent[] = [
  {
    id: "vengai",
    title: "Vengai Marudhu",
    genre: "Action • Period Epic",
    year: "2024",
    badge: "4K UHD • DOLBY ATMOS",
    duration: "2h 45m",
    languages: ["Tamil (Original)", "Telugu", "Hindi", "Malayalam", "English"],
    description: "An epic historical saga chronicling regional freedom fighters across Tamil Nadu.",
    bgGradient: "linear-gradient(135deg, #1f120e 0%, #0d0b0a 60%, #150f1a 100%)",
  },
  {
    id: "signals",
    title: "Night Signals",
    genre: "Sci-Fi • Cyber Mystery",
    year: "2024",
    badge: "HDR10+ • 60 FPS",
    duration: "2h 12m",
    languages: ["English (Original)", "Tamil", "Hindi"],
    description: "Deep-space radio astronomers decode synthetic telemetry originating from a nearby cluster.",
    bgGradient: "linear-gradient(135deg, #0e1524 0%, #090c14 60%, #121c29 100%)",
  },
  {
    id: "kadal",
    title: "Kadal Payanam",
    genre: "Maritime Adventure",
    year: "2023",
    badge: "5.1 SURROUND",
    duration: "2h 30m",
    languages: ["Tamil (Original)", "Malayalam", "Telugu"],
    description: "Fishermen navigating deep Arabian waters confront an unprecedented nautical storm.",
    bgGradient: "linear-gradient(135deg, #091a1e 0%, #060e12 60%, #0c1c1f 100%)",
  },
];

export default function ThiraiFlixMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const [selectedMovieId, setSelectedMovieId] = useState<string>("vengai");
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(38);
  const [selectedLang, setSelectedLang] = useState<string>("Tamil (Original)");
  const [selectedFormat, setSelectedFormat] = useState<string>("4K UHD");
  const [viewMode, setViewMode] = useState<"player" | "backend-metadata">("player");

  const movie = catalog.find((m) => m.id === selectedMovieId) || catalog[0];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 98 ? 10 : prev + 0.4));
      }, 400);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div
      ref={ref}
      style={{
        background: "#08090C",
        color: "var(--text-primary)",
        minHeight: 460,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Top OTT Browser Chrome */}
      <div
        style={{
          background: "#0D0F13",
          borderBottom: "1px solid var(--divider-subtle)",
          padding: "0.6rem 0.85rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: "5px" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#FF5F56", display: "inline-block" }} />
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#FFBD2E", display: "inline-block" }} />
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#27C93F", display: "inline-block" }} />
          </div>
          <span
            style={{
              fontFamily: "var(--font-display), sans-serif",
              fontSize: "0.85rem",
              fontWeight: 700,
              color: "var(--text-primary)",
              marginLeft: "0.25rem",
            }}
          >
            THIRAI<span style={{ color: "var(--accent)" }}>FLIX</span>
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.55rem",
              color: "var(--accent-secondary)",
              background: "rgba(140, 169, 255, 0.1)",
              padding: "1px 6px",
              border: "1px solid rgba(140, 169, 255, 0.2)",
            }}
          >
            HLS VOD PIPELINE
          </span>
        </div>

        {/* Mode selector */}
        <div style={{ display: "flex", gap: "0.4rem" }}>
          <button
            onClick={() => setViewMode("player")}
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.6rem",
              padding: "2px 8px",
              border: "1px solid",
              borderColor: viewMode === "player" ? "var(--accent)" : "var(--divider)",
              background: viewMode === "player" ? "var(--accent-dim)" : "transparent",
              color: viewMode === "player" ? "var(--accent)" : "var(--text-muted)",
              cursor: "pointer",
            }}
          >
            Player UI
          </button>
          <button
            onClick={() => setViewMode("backend-metadata")}
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.6rem",
              padding: "2px 8px",
              border: "1px solid",
              borderColor: viewMode === "backend-metadata" ? "var(--accent)" : "var(--divider)",
              background: viewMode === "backend-metadata" ? "var(--accent-dim)" : "transparent",
              color: viewMode === "backend-metadata" ? "var(--accent)" : "var(--text-muted)",
              cursor: "pointer",
            }}
          >
            NestJS Manifest API
          </button>
        </div>
      </div>

      {/* Main View Area */}
      <AnimatePresence mode="wait">
        {viewMode === "player" ? (
          <motion.div
            key="player"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ display: "flex", flexDirection: "column", flex: 1 }}
          >
            {/* Cinematic Hero Player Screen */}
            <div
              style={{
                position: "relative",
                background: movie.bgGradient,
                padding: "1.5rem 1.25rem 1.25rem 1.25rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: 200,
                borderBottom: "1px solid var(--divider-subtle)",
              }}
            >
              {/* Top player badges */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.6rem",
                    background: "rgba(0,0,0,0.6)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "var(--accent)",
                    padding: "2px 8px",
                  }}
                >
                  {movie.badge}
                </span>

                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.6rem",
                      color: "var(--text-secondary)",
                      background: "rgba(0,0,0,0.5)",
                      padding: "2px 6px",
                    }}
                  >
                    Audio: {selectedLang}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.6rem",
                      color: "var(--accent)",
                      background: "rgba(0,0,0,0.5)",
                      padding: "2px 6px",
                      border: "1px solid var(--accent)",
                    }}
                  >
                    {selectedFormat}
                  </span>
                </div>
              </div>

              {/* Title & info overlay */}
              <div style={{ zIndex: 2, marginTop: "1rem" }}>
                <div
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.65rem",
                    color: "var(--accent)",
                    marginBottom: "0.2rem",
                  }}
                >
                  {movie.genre} • {movie.year} • {movie.duration}
                </div>
                <h4
                  className="font-display"
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    color: "#fff",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {movie.title}
                </h4>
              </div>

              {/* Player scrub bar & controls */}
              <div style={{ marginTop: "1rem", zIndex: 2 }}>
                <div
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const clickX = e.clientX - rect.left;
                    const newProgress = Math.max(5, Math.min(95, (clickX / rect.width) * 100));
                    setProgress(newProgress);
                  }}
                  style={{
                    width: "100%",
                    height: 4,
                    background: "rgba(255,255,255,0.2)",
                    borderRadius: 2,
                    cursor: "pointer",
                    position: "relative",
                    marginBottom: "0.6rem",
                  }}
                >
                  <motion.div
                    style={{
                      height: "100%",
                      background: "var(--accent)",
                      width: `${progress}%`,
                      borderRadius: 2,
                    }}
                  />
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      aria-label={isPlaying ? "Pause" : "Play"}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        background: "var(--accent)",
                        border: "none",
                        color: "var(--bg-primary)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                      }}
                    >
                      {isPlaying ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}
                    </button>
                    <span
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.65rem",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {isPlaying ? "Streaming Live HLS" : "Paused"}
                    </span>
                  </div>

                  <span
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.6rem",
                      color: "var(--text-muted)",
                    }}
                  >
                    01:04:22 / {movie.duration}
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Audio Track & Format Controller */}
            <div style={{ padding: "1rem 1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem", flex: 1 }}>
              {/* Language switcher */}
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.6rem",
                    color: "var(--text-muted)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: "0.4rem",
                  }}
                >
                  Synchronized Multilingual Audio Tracks (Interactive):
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {movie.languages.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setSelectedLang(lang)}
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.65rem",
                        padding: "0.25rem 0.6rem",
                        border: "1px solid",
                        borderColor: selectedLang === lang ? "var(--accent)" : "var(--divider)",
                        background: selectedLang === lang ? "var(--accent-dim)" : "var(--bg-primary)",
                        color: selectedLang === lang ? "var(--accent)" : "var(--text-secondary)",
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.3rem",
                      }}
                    >
                      {selectedLang === lang && <Check size={11} />}
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* Format switcher */}
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.6rem",
                    color: "var(--text-muted)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: "0.4rem",
                  }}
                >
                  Adaptive Transcode Profiles:
                </div>
                <div style={{ display: "flex", gap: "0.4rem" }}>
                  {["4K UHD", "1080p FHD", "720p HD", "480p Mobile"].map((fmt) => (
                    <button
                      key={fmt}
                      onClick={() => setSelectedFormat(fmt)}
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.65rem",
                        padding: "0.2rem 0.55rem",
                        border: "1px solid",
                        borderColor: selectedFormat === fmt ? "var(--accent-secondary)" : "var(--divider)",
                        background: selectedFormat === fmt ? "rgba(140, 169, 255, 0.1)" : "var(--bg-primary)",
                        color: selectedFormat === fmt ? "var(--accent-secondary)" : "var(--text-muted)",
                        cursor: "pointer",
                      }}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Title Catalog Picker */}
              <div style={{ marginTop: "auto", paddingTop: "0.5rem" }}>
                <div
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.6rem",
                    color: "var(--text-muted)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: "0.4rem",
                  }}
                >
                  Select Title:
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  {catalog.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        setSelectedMovieId(c.id);
                        setSelectedLang(c.languages[0]);
                      }}
                      style={{
                        flex: 1,
                        background: selectedMovieId === c.id ? "var(--bg-tertiary)" : "var(--bg-primary)",
                        border: `1px solid ${selectedMovieId === c.id ? "var(--accent)" : "var(--divider-subtle)"}`,
                        padding: "0.4rem",
                        textAlign: "left",
                        cursor: "pointer",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "0.7rem",
                          fontWeight: 600,
                          color: selectedMovieId === c.id ? "var(--accent)" : "var(--text-primary)",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {c.title}
                      </div>
                      <div style={{ fontSize: "0.55rem", color: "var(--text-muted)", fontFamily: "var(--font-mono), monospace" }}>
                        {c.year}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="backend-metadata"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              padding: "1.25rem",
              background: "#08090C",
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.7rem",
              color: "var(--text-secondary)",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
              flex: 1,
            }}
          >
            <div style={{ color: "var(--accent)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Server size={14} />
              <span>NestJS Streaming Metadata Service Response</span>
            </div>
            <div style={{ color: "var(--text-muted)", fontSize: "0.65rem" }}>
              GET /api/v1/content/{selectedMovieId}/manifest.json • HTTP 200 OK (8ms)
            </div>

            <pre
              style={{
                background: "var(--bg-primary)",
                border: "1px solid var(--divider)",
                padding: "0.75rem",
                overflowX: "auto",
                fontSize: "0.65rem",
                color: "#F2F0E9",
                lineHeight: 1.5,
              }}
            >
{`{
  "title": "${movie.title}",
  "content_id": "${movie.id}",
  "catalog_query_latency": "7.8ms",
  "database": "PostgreSQL 16 (Composite Catalog Index)",
  "hls_master_playlist": "/streams/${movie.id}/master.m3u8",
  "active_audio_track": "${selectedLang}",
  "audio_tracks_available": ${JSON.stringify(movie.languages)},
  "video_renditions": [
    { "resolution": "3840x2160", "profile": "4K_HEVC_HDR10", "bitrate_kbps": 22000 },
    { "resolution": "1920x1080", "profile": "1080p_FHD_60FPS", "bitrate_kbps": 7500 },
    { "resolution": "1280x720",  "profile": "720p_HD_Adaptive", "bitrate_kbps": 3200 }
  ],
  "cdn_edge": "EdgeCache-CloudFront-BOM",
  "status": "READY_FOR_STREAM"
}`}
            </pre>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
              <div style={{ background: "var(--bg-secondary)", padding: "0.5rem", border: "1px solid var(--divider-subtle)" }}>
                <div style={{ color: "var(--text-muted)", fontSize: "0.55rem" }}>POSTGRES INDEXING</div>
                <div style={{ color: "var(--accent)" }}>Sub-10ms Metadata Retrieval</div>
              </div>
              <div style={{ background: "var(--bg-secondary)", padding: "0.5rem", border: "1px solid var(--divider-subtle)" }}>
                <div style={{ color: "var(--text-muted)", fontSize: "0.55rem" }}>CONCURRENT STREAMING</div>
                <div style={{ color: "var(--accent-secondary)" }}>NestJS Fastify Adapter</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Status Bar */}
      <div
        style={{
          padding: "0.5rem 1rem",
          background: "#0A0B0E",
          borderTop: "1px solid var(--divider-subtle)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.6rem",
          color: "var(--text-muted)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#27C93F" }} />
          <span>NestJS • PostgreSQL • Multilingual Video Streaming</span>
        </div>
        <div style={{ color: "var(--accent)" }}>
          {selectedLang} • {selectedFormat}
        </div>
      </div>
    </div>
  );
}
