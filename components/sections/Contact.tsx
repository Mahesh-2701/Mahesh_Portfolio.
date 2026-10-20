"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Copy,
  Check,
  ArrowUpRight,
  Send,
  Clock,
  MapPin,
  Sparkles,
  FileDown,
} from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal, Stagger, fadeUp, fadeIn } from "../motion";

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.979-.275-.1-.475-.15-.675.15-.2.301-.775.979-.95 1.18-.175.2-.35.226-.65.076-.3-.15-1.267-.467-2.414-1.49-1.205-1.074-2.019-2.4-2.257-2.812-.238-.412-.025-.635.125-.785.135-.135.301-.35.451-.526.15-.175.2-.3.301-.5.1-.2.05-.375-.025-.526-.075-.15-.675-1.628-.925-2.23-.243-.587-.49-.507-.674-.516l-.575-.01c-.2 0-.526.075-.801.375s-1.05 1.027-1.05 2.504c0 1.478 1.076 2.905 1.226 3.106.15.2 2.115 3.23 5.123 4.53 1.996.863 2.784.936 3.784.787.61-.09 1.78-.727 2.03-1.428.25-.702.25-1.303.175-1.428-.075-.126-.275-.201-.576-.351zM12.04 2C6.516 2 2.022 6.49 2.022 12.011c0 1.98.577 3.826 1.577 5.39L2 22l4.767-1.543c1.503.924 3.27 1.464 5.273 1.464 5.522 0 10.017-4.49 10.017-10.01S17.562 2 12.04 2zm0 18.274c-1.748 0-3.364-.528-4.717-1.433l-.338-.227-2.825.914.929-2.753-.25-.374c-1.026-1.536-1.567-3.327-1.567-5.385C3.272 7.18 7.202 3.25 12.04 3.25c4.839 0 8.769 3.93 8.769 8.761 0 4.83-3.93 8.263-8.769 8.263z"/>
    </svg>
  );
}

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [localTime, setLocalTime] = useState("");

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [preparedLinks, setPreparedLinks] = useState({
    mailtoUrl: "",
    whatsappUrl: "",
    gmailUrl: "",
    fullText: "",
  });

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const timeStr = now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        });
        setLocalTime(timeStr);
      } catch {
        setLocalTime("IST (UTC+5:30)");
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.email || !formState.message) return;

    setIsSubmitting(true);

    const subjectEncoded = encodeURIComponent(
      formState.subject || `Project Inquiry from ${formState.name || "Portfolio Visitor"}`
    );
    const bodyText = `Hi Mahesh,\n\n${formState.message}\n\nFrom: ${formState.name || "Portfolio Visitor"}\nReply-To: ${formState.email}`;
    const bodyEncoded = encodeURIComponent(bodyText);

    const mailtoUrl = `mailto:${profile.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;
    const whatsappText = encodeURIComponent(
      `Hi Mahesh, ${formState.name ? `I am ${formState.name}. ` : ""}${formState.message} (Email: ${formState.email})`
    );
    const whatsappUrl = `https://wa.me/916379854894?text=${whatsappText}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${subjectEncoded}&body=${bodyEncoded}`;

    setPreparedLinks({
      mailtoUrl,
      whatsappUrl,
      gmailUrl,
      fullText: bodyText,
    });

    // Directly trigger client mailto without setTimeout popup blocking
    window.location.href = mailtoUrl;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 300);
  };

  return (
    <section
      id="contact"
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
            07 — Contact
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
              gap: "2rem",
              marginBottom: "var(--space-xl)",
            }}
          >
            <div>
              <h2
                className="font-display"
                style={{
                  fontSize: "var(--fs-display)",
                  lineHeight: 1.08,
                  maxWidth: 700,
                }}
              >
                Let&apos;s build{" "}
                <span style={{ color: "var(--accent)" }}>exceptional</span> software.
              </h2>
            </div>

            {/* Local time & location status */}
            <div
              style={{
                background: "var(--bg-secondary)",
                border: "1px solid var(--divider)",
                padding: "0.85rem 1.25rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.4rem",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "var(--fs-small)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  color: "var(--accent)",
                }}
              >
                <Clock size={14} />
                <span>Madurai, IN: {localTime || "11:55 AM IST"}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  color: "var(--text-muted)",
                  fontSize: "0.75rem",
                }}
              >
                <MapPin size={13} />
                <span>09.94° N, 78.12° E • Available for discussions</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Main 2-column contact layout */}
        <div className="contact-grid">
          {/* Left Column: Direct channels & Quick Connect */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <Reveal variants={fadeUp} delay={0.2}>
              <div
                style={{
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--divider)",
                  padding: "clamp(1.5rem, 3vw, 2.25rem)",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.65rem",
                    color: "var(--text-muted)",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    marginBottom: "1.25rem",
                  }}
                >
                  Direct Communication Channels
                </div>

                {/* Email card */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "1rem 1.25rem",
                    background: "var(--bg-primary)",
                    border: "1px solid var(--divider)",
                    gap: "1rem",
                    marginBottom: "1rem",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        background: "var(--accent-dim)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Mail size={18} color="var(--accent)" />
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-mono), monospace",
                          fontSize: "0.65rem",
                          color: "var(--text-muted)",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                        }}
                      >
                        Email Address
                      </div>
                      <a
                        href={`mailto:${profile.email}`}
                        style={{
                          fontSize: "1rem",
                          fontWeight: 600,
                          color: "var(--text-primary)",
                          textDecoration: "none",
                          wordBreak: "break-all",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.color = "var(--accent)")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.color = "var(--text-primary)")
                        }
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button
                      onClick={() => copyToClipboard(profile.email, "email")}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.7rem",
                        color: copiedEmail ? "var(--accent)" : "var(--text-secondary)",
                        background: "var(--bg-secondary)",
                        border: "1px solid var(--divider)",
                        padding: "0.4rem 0.75rem",
                        cursor: "pointer",
                      }}
                    >
                      {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                      {copiedEmail ? "Copied" : "Copy"}
                    </button>
                    <a
                      href={`mailto:${profile.email}`}
                      className="btn-primary"
                      style={{
                        padding: "0.4rem 0.85rem",
                        fontSize: "0.75rem",
                      }}
                    >
                      Open Mail
                    </a>
                  </div>
                </div>

                {/* Phone card */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "1rem 1.25rem",
                    background: "var(--bg-primary)",
                    border: "1px solid var(--divider)",
                    gap: "1rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        background: "rgba(140, 169, 255, 0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Phone size={18} color="var(--accent-secondary)" />
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-mono), monospace",
                          fontSize: "0.65rem",
                          color: "var(--text-muted)",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                        }}
                      >
                        Direct Phone / WhatsApp
                      </div>
                      <a
                        href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                        style={{
                          fontSize: "1rem",
                          fontWeight: 600,
                          color: "var(--text-primary)",
                          textDecoration: "none",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.color = "var(--accent-secondary)")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.color = "var(--text-primary)")
                        }
                      >
                        {profile.phone}
                      </a>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    <button
                      onClick={() => copyToClipboard(profile.phone, "phone")}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.7rem",
                        color: copiedPhone ? "var(--accent)" : "var(--text-secondary)",
                        background: "var(--bg-secondary)",
                        border: "1px solid var(--divider)",
                        padding: "0.4rem 0.75rem",
                        cursor: "pointer",
                      }}
                    >
                      {copiedPhone ? <Check size={13} /> : <Copy size={13} />}
                      {copiedPhone ? "Copied" : "Copy"}
                    </button>
                    <a
                      href="https://wa.me/916379854894?text=Hi%20Mahesh%2C%20I%20came%20across%20your%20portfolio"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{
                        padding: "0.4rem 0.85rem",
                        fontSize: "0.75rem",
                        background: "#25D366",
                        color: "#000",
                      }}
                    >
                      <WhatsAppIcon size={14} />
                      WhatsApp
                    </a>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                      className="btn-secondary"
                      style={{
                        padding: "0.4rem 0.85rem",
                        fontSize: "0.75rem",
                      }}
                    >
                      Call
                    </a>
                  </div>
                </div>

                {/* Profiles & Links */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))",
                    gap: "0.75rem",
                  }}
                >
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{
                      justifyContent: "space-between",
                      padding: "0.75rem 1rem",
                      fontSize: "0.8rem",
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <LinkedinIcon size={16} />
                      LinkedIn Profile
                    </span>
                    <ArrowUpRight size={14} />
                  </a>

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{
                      justifyContent: "space-between",
                      padding: "0.75rem 1rem",
                      fontSize: "0.8rem",
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <GithubIcon size={16} />
                      GitHub Profile
                    </span>
                    <ArrowUpRight size={14} />
                  </a>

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
                    className="btn-secondary"
                    style={{
                      justifyContent: "space-between",
                      padding: "0.75rem 1rem",
                      fontSize: "0.8rem",
                      borderColor: "rgba(199, 255, 79, 0.4)",
                      color: "var(--accent)",
                      background: "rgba(199, 255, 79, 0.05)",
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <FileDown size={16} />
                      Download Resume (PDF)
                    </span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Availability & Hiring notes */}
            <Reveal variants={fadeUp} delay={0.3}>
              <div
                style={{
                  background: "rgba(199, 255, 79, 0.04)",
                  border: "1px solid rgba(199, 255, 79, 0.2)",
                  padding: "1.25rem 1.5rem",
                  display: "flex",
                  gap: "1rem",
                  alignItems: "flex-start",
                }}
              >
                <Sparkles
                  size={20}
                  color="var(--accent)"
                  style={{ flexShrink: 0, marginTop: "0.15rem" }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.7rem",
                      color: "var(--accent)",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginBottom: "0.25rem",
                    }}
                  >
                    Availability Status
                  </div>
                  <p
                    style={{
                      fontSize: "var(--fs-small)",
                      color: "var(--text-secondary)",
                      lineHeight: 1.6,
                    }}
                  >
                    Currently developing full-stack & AI products at Dot Com Infoway. Open to conversations regarding innovative Full Stack and AI Engineering challenges.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Direct Message Composer */}
          <Reveal variants={fadeUp} delay={0.25}>
            <div
              style={{
                background: "var(--bg-secondary)",
                border: "1px solid var(--divider)",
                padding: "clamp(1.5rem, 3vw, 2.25rem)",
                position: "relative",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.65rem",
                  color: "var(--text-muted)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginBottom: "0.5rem",
                }}
              >
                Quick Message Dispatch
              </div>
              <h3
                className="font-display"
                style={{
                  fontSize: "1.35rem",
                  color: "var(--text-primary)",
                  marginBottom: "1.5rem",
                }}
              >
                Send a direct note
              </h3>

              {submitted ? (
                <div
                  style={{
                    padding: "2rem 1.25rem",
                    textAlign: "center",
                    background: "var(--bg-primary)",
                    border: "1px solid var(--accent)",
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      background: "var(--accent-dim)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 1rem auto",
                    }}
                  >
                    <Check size={26} color="var(--accent)" />
                  </div>
                  <h4
                    className="font-display"
                    style={{
                      fontSize: "1.25rem",
                      color: "var(--text-primary)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    Message Ready to Send
                  </h4>
                  <p
                    style={{
                      fontSize: "var(--fs-small)",
                      color: "var(--text-secondary)",
                      lineHeight: 1.6,
                      maxWidth: 420,
                      margin: "0 auto 1.5rem auto",
                    }}
                  >
                    Your mail client was triggered. You can also send this note directly via WhatsApp or Web Gmail below:
                  </p>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.75rem",
                      maxWidth: 380,
                      margin: "0 auto 1.5rem auto",
                    }}
                  >
                    {/* WhatsApp 1-tap button */}
                    <a
                      href={preparedLinks.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{
                        background: "#25D366",
                        color: "#000",
                        justifyContent: "center",
                        padding: "0.75rem 1rem",
                        fontSize: "0.8rem",
                      }}
                    >
                      <WhatsAppIcon size={16} />
                      Send Instantly via WhatsApp
                    </a>

                    {/* Gmail Web 1-tap button */}
                    <a
                      href={preparedLinks.gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{
                        justifyContent: "center",
                        padding: "0.75rem 1rem",
                        fontSize: "0.8rem",
                      }}
                    >
                      <Mail size={16} color="var(--accent)" />
                      Open in Web Gmail
                    </a>

                    {/* Copy message button */}
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(preparedLinks.fullText);
                        setCopiedMessage(true);
                        setTimeout(() => setCopiedMessage(false), 2000);
                      }}
                      className="btn-secondary"
                      style={{
                        justifyContent: "center",
                        padding: "0.6rem 1rem",
                        fontSize: "0.75rem",
                      }}
                    >
                      {copiedMessage ? <Check size={14} color="var(--accent)" /> : <Copy size={14} />}
                      {copiedMessage ? "Message Copied to Clipboard!" : "Copy Full Message"}
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({ name: "", email: "", subject: "", message: "" });
                    }}
                    style={{
                      background: "none",
                      border: "none",
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.7rem",
                      color: "var(--text-muted)",
                      cursor: "pointer",
                      textDecoration: "underline",
                    }}
                  >
                    ← Write Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSendMessage}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.65rem",
                        color: "var(--text-muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        marginBottom: "0.35rem",
                      }}
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Sarah Chen"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      style={{
                        width: "100%",
                        padding: "0.75rem 1rem",
                        background: "var(--bg-primary)",
                        border: "1px solid var(--divider)",
                        color: "var(--text-primary)",
                        fontFamily: "inherit",
                        fontSize: "var(--fs-small)",
                        outline: "none",
                        transition: "border-color 0.2s ease",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--divider)")}
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.65rem",
                        color: "var(--text-muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        marginBottom: "0.35rem",
                      }}
                    >
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="sarah@company.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      style={{
                        width: "100%",
                        padding: "0.75rem 1rem",
                        background: "var(--bg-primary)",
                        border: "1px solid var(--divider)",
                        color: "var(--text-primary)",
                        fontFamily: "inherit",
                        fontSize: "var(--fs-small)",
                        outline: "none",
                        transition: "border-color 0.2s ease",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--divider)")}
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.65rem",
                        color: "var(--text-muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        marginBottom: "0.35rem",
                      }}
                    >
                      Subject / Topic
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Engineering Collaboration / Project"
                      value={formState.subject}
                      onChange={(e) =>
                        setFormState({ ...formState, subject: e.target.value })
                      }
                      style={{
                        width: "100%",
                        padding: "0.75rem 1rem",
                        background: "var(--bg-primary)",
                        border: "1px solid var(--divider)",
                        color: "var(--text-primary)",
                        fontFamily: "inherit",
                        fontSize: "var(--fs-small)",
                        outline: "none",
                        transition: "border-color 0.2s ease",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--divider)")}
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.65rem",
                        color: "var(--text-muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        marginBottom: "0.35rem",
                      }}
                    >
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell me about the engineering initiative, product challenge, or ideas..."
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      style={{
                        width: "100%",
                        padding: "0.75rem 1rem",
                        background: "var(--bg-primary)",
                        border: "1px solid var(--divider)",
                        color: "var(--text-primary)",
                        fontFamily: "inherit",
                        fontSize: "var(--fs-small)",
                        outline: "none",
                        resize: "vertical",
                        transition: "border-color 0.2s ease",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--divider)")}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary"
                    style={{
                      width: "100%",
                      justifyContent: "center",
                      marginTop: "0.5rem",
                    }}
                  >
                    {isSubmitting ? (
                      "Dispatching..."
                    ) : (
                      <>
                        <Send size={15} />
                        Send Note
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
