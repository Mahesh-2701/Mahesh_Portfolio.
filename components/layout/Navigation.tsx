"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileDown } from "lucide-react";
import GooeyNav from "../ui/GooeyNav";
import ShinyText from "../ui/ShinyText";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Honors", href: "#achievements" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCompactDesktop, setIsCompactDesktop] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsCompactDesktop(window.innerWidth < 1240);
    };
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* Track active section */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = navLinks.findIndex((link) => link.href === `#${entry.target.id}`);
            if (idx !== -1) {
              setActiveIndex(idx);
            }
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* Close on Escape */
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) setMobileOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [mobileOpen]);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = useCallback((href: string) => {
    setMobileOpen(false);
    if (href === "#hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const gooeyItems = navLinks.map((link) => ({
    label: link.label,
    href: link.href,
  }));

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: "clamp(0.75rem, 2vw, 1.25rem)",
          left: 0,
          right: 0,
          zIndex: 100,
          display: "flex",
          justifyContent: "center",
          padding: "0 clamp(0.75rem, 3vw, 1.5rem)",
          pointerEvents: "none",
        }}
      >
        <motion.header
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          role="banner"
          style={{
            pointerEvents: "auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: isCompactDesktop ? "0.75rem" : "1.25rem",
            padding: "0.5rem 0.6rem 0.5rem 1.25rem",
            borderRadius: "999px",
            maxWidth: "100%",
            width: "fit-content",
            background: "rgba(12, 10, 6, 0.52)",
            backdropFilter: "blur(18px) saturate(1.4)",
            WebkitBackdropFilter: "blur(18px) saturate(1.4)",
            border: "1px solid rgba(245, 184, 65, 0.22)",
            boxShadow:
              "0 14px 36px -14px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 224, 138, 0.1)",
          }}
        >
          {/* Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setActiveIndex(0);
              handleNavClick("#hero");
            }}
            style={{
              fontFamily: "var(--font-display), 'Sora', sans-serif",
              fontSize: isCompactDesktop ? "0.95rem" : "1.05rem",
              fontWeight: 700,
              color: "#FFFDF7",
              textDecoration: "none",
              letterSpacing: "-0.02em",
              display: "flex",
              alignItems: "center",
              flexShrink: 0,
              paddingRight: "0.25rem",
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

          {/* Subtle vertical divider on desktop */}
          <span
            className="nav-desktop"
            aria-hidden="true"
            style={{
              width: 1,
              height: 18,
              background: "rgba(245, 184, 65, 0.22)",
              flexShrink: 0,
            }}
          />

          {/* Desktop GooeyNav (liquid droplet animation, no hover background pill) */}
          <div
            className="nav-desktop"
            style={{
              alignItems: "center",
              justifyContent: "center",
              minWidth: 0,
            }}
          >
            <GooeyNav
              items={gooeyItems}
              activeIndex={activeIndex}
              onChange={(index, item) => {
                setActiveIndex(index);
                if (item?.href) {
                  handleNavClick(item.href);
                }
              }}
              theme="dark"
              color="#F5B841"
              activeTextColor="#090805"
              colors={["#F5B841", "#FFE08A", "#FFD166"]}
              size={isCompactDesktop ? "sm" : "md"}
              frame={false}
              particleCount={15}
              spread={48}
              animationTime={600}
              timeVariance={300}
              gooeyness={0.5}
              wobble={0.5}
              hoverEffect={false}
            />
          </div>

          {/* Right Actions: Glowing Resume Link + Mobile Toggle */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.55rem",
              flexShrink: 0,
            }}
          >
            <span
              className="nav-desktop"
              aria-hidden="true"
              style={{
                width: 1,
                height: 18,
                background: "rgba(245, 184, 65, 0.22)",
                flexShrink: 0,
                marginRight: "0.2rem",
              }}
            />
            <motion.a
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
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
              title="Click to preview & download Resume PDF"
              style={{
                fontFamily: "var(--font-display), 'Sora', sans-serif",
                fontSize: isCompactDesktop ? "0.78rem" : "0.84rem",
                fontWeight: 600,
                letterSpacing: "0.02em",
                color: "#F5B841",
                padding: "0.35rem 0.45rem",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.42rem",
                whiteSpace: "nowrap",
                transition: "color 0.2s ease",
              }}
            >
              <FileDown size={15} />
              <span>Resume</span>
            </motion.a>

            {/* Mobile Menu Toggle */}
            <button
              className="nav-mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              style={{
                display: "none",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-end",
                gap: 4.5,
                background: "rgba(255, 255, 255, 0.04)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                borderRadius: "999px",
                width: 38,
                height: 38,
                cursor: "pointer",
                padding: "0 9px",
                zIndex: 110,
              }}
            >
              <motion.span
                style={{
                  display: "block",
                  width: 18,
                  height: 1.5,
                  background: "var(--text-primary)",
                  transformOrigin: "center",
                }}
                animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                style={{
                  display: "block",
                  width: 18,
                  height: 1.5,
                  background: "var(--text-primary)",
                }}
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                style={{
                  display: "block",
                  width: 12,
                  height: 1.5,
                  background: "var(--accent)",
                  transformOrigin: "center",
                }}
                animate={
                  mobileOpen
                    ? { rotate: -45, y: -6, width: 18 }
                    : { rotate: 0, y: 0, width: 12 }
                }
                transition={{ duration: 0.3 }}
              />
            </button>
          </div>
        </motion.header>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(32px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.3 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 99,
              background: "rgba(9, 8, 5, 0.94)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              padding: "5.5rem clamp(1.5rem, 8vw, 4rem) 2rem",
              overflowY: "auto",
            }}
          >
            <nav
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                width: "100%",
              }}
              aria-label="Mobile navigation"
            >
              {navLinks.map((link, i) => {
                const isActive = activeIndex === i;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -28 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{
                      delay: 0.06 + i * 0.05,
                      duration: 0.45,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveIndex(i);
                      handleNavClick(link.href);
                    }}
                    style={{
                      fontFamily: "var(--font-display), 'Sora', sans-serif",
                      fontSize: "clamp(1.75rem, 7vw, 3rem)",
                      fontWeight: 700,
                      color: isActive ? "var(--accent)" : "var(--text-primary)",
                      textDecoration: "none",
                      letterSpacing: "-0.02em",
                      lineHeight: 1.2,
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                      padding: "0.35rem 0.75rem",
                      transition: "color 0.2s ease, transform 0.2s ease",
                      transform: isActive ? "scale(1.04)" : "scale(1)",
                      transformOrigin: "left center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.75rem",
                        color: isActive ? "var(--accent)" : "var(--text-muted)",
                        letterSpacing: "0.1em",
                      }}
                    >
                      0{i + 1}
                    </span>
                    {link.label}
                  </motion.a>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              style={{
                marginTop: "2.25rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                width: "100%",
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  window.dispatchEvent(new CustomEvent("open-resume-modal"));
                }}
                className="btn-primary"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  padding: "0.85rem 1.25rem",
                  fontSize: "0.8rem",
                  width: "100%",
                  maxWidth: 260,
                  cursor: "pointer",
                  borderRadius: "999px",
                }}
              >
                <FileDown size={16} />
                Preview & Download Resume
              </button>

              <a
                href="mailto:maheshmdu27@gmail.com"
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.8rem",
                  color: "var(--accent)",
                  textDecoration: "none",
                  letterSpacing: "0.05em",
                }}
              >
                maheshmdu27@gmail.com
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
