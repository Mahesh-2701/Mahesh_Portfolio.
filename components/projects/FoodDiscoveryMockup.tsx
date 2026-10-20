"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import {
  MapPin,
  MessageSquare,
  Sparkles,
  Search,
  Navigation,
  Clock,
  Send,
  Radio,
  Star,
  CheckCircle2,
} from "lucide-react";

interface RestaurantSpot {
  id: string;
  name: string;
  area: string;
  distance: string;
  rating: string;
  dish: string;
  price: string;
  budget: "low" | "mid" | "high";
  specialty: string;
  deliveryMins: string;
}

const spots: RestaurantSpot[] = [
  {
    id: "murugan",
    name: "Murugan Idli Shop",
    area: "West Masi St, Madurai",
    distance: "0.4 km",
    rating: "4.9",
    dish: "Special Jigarthanda & Podi Idli",
    price: "₹80",
    budget: "low",
    specialty: "Iconic Madurai Dessert & Tiffin",
    deliveryMins: "12 min",
  },
  {
    id: "meenakshi",
    name: "Meenakshi Mess",
    area: "KK Nagar, Madurai",
    distance: "1.2 km",
    rating: "4.8",
    dish: "Chettinad Chicken Sukka & Parotta",
    price: "₹280",
    budget: "mid",
    specialty: "Authentic Chettinad Spiced Curry",
    deliveryMins: "20 min",
  },
  {
    id: "arya",
    name: "New Arya Bhavan",
    area: "Town Hall Rd, Madurai",
    distance: "0.8 km",
    rating: "4.7",
    dish: "Crispy Ghee Roast Dosa",
    price: "₹95",
    budget: "low",
    specialty: "Pure Vegetarian Traditional Breakfast",
    deliveryMins: "15 min",
  },
  {
    id: "simmakkal",
    name: "Simmakkal Konar Mess",
    area: "Simmakkal, Madurai",
    distance: "2.1 km",
    rating: "4.8",
    dish: "Kari Dosa & Mutton Chukka",
    price: "₹340",
    budget: "high",
    specialty: "Legendary Madurai Meat Delicacies",
    deliveryMins: "25 min",
  },
];

interface ChatMsg {
  sender: "user" | "ai";
  text: string;
  badge?: string;
}

export default function FoodDiscoveryMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const [selectedBudget, setSelectedBudget] = useState<string>("All");
  const [activeSpotId, setActiveSpotId] = useState<string>("murugan");
  const [activeMode, setActiveMode] = useState<"map-feed" | "rag-chat">("map-feed");
  const [chatInput, setChatInput] = useState<string>("");
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>([
    {
      sender: "user",
      text: "What's the best authentic budget food within 1 km?",
    },
    {
      sender: "ai",
      text: "Queried live MongoDB geo-index for Madurai (09.94°N, 78.12°E):\n• Murugan Idli Shop (0.4 km) — Famous Jigarthanda (₹80), rated 4.9 ⭐\n• New Arya Bhavan (0.8 km) — Ghee Roast Dosa (₹95), rated 4.7 ⭐\nBoth fit well within your budget under ₹100.",
      badge: "RAG Vector Lookup • 140ms",
    },
  ]);

  const activeSpot = spots.find((s) => s.id === activeSpotId) || spots[0];

  const filteredSpots = spots.filter((s) => {
    if (selectedBudget === "All") return true;
    if (selectedBudget === "Under ₹100") return s.budget === "low";
    if (selectedBudget === "₹100–250") return s.budget === "mid" || s.budget === "low";
    if (selectedBudget === "₹250+") return s.budget === "high";
    return true;
  });

  const handleSendPrompt = (promptText: string) => {
    if (!promptText.trim()) return;
    const newMsgs: ChatMsg[] = [...chatMessages, { sender: "user", text: promptText }];
    setChatMessages(newMsgs);
    setChatInput("");

    setTimeout(() => {
      let reply = "";
      let badge = "RAG MongoDB Query • 160ms";

      if (promptText.toLowerCase().includes("order") || promptText.toLowerCase().includes("status")) {
        reply = "Active Order #2847 verified via WebSocket:\n• Chettinad Chicken Sukka × 1\n• Parotta × 2\nStatus: Chef preparing (Est. 14 mins). Rider assigned at KK Nagar hub.";
        badge = "WebSocket Real-time Event";
      } else if (promptText.toLowerCase().includes("budget") || promptText.toLowerCase().includes("200")) {
        reply = "Found optimal combo under ₹200 for 2:\n• New Arya Bhavan: 2 × Masala Dosa + Filter Coffee = ₹190 total.\nDistance: 0.8 km with 15 min delivery.";
      } else {
        reply = `Retrieved matching food entries for '${promptText}'. Recommending ${activeSpot.name} (${activeSpot.dish} for ${activeSpot.price}). Delivery in ~${activeSpot.deliveryMins}.`;
      }

      setChatMessages((prev) => [...prev, { sender: "ai", text: reply, badge }]);
    }, 600);
  };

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
      {/* Top Browser Chrome Bar */}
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
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <div style={{ display: "flex", gap: "5px" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#FF5F56", display: "inline-block" }} />
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#FFBD2E", display: "inline-block" }} />
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#27C93F", display: "inline-block" }} />
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.04)",
              borderRadius: "4px",
              padding: "2px 8px",
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.65rem",
              color: "var(--text-muted)",
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              maxWidth: "clamp(130px, 40vw, 240px)",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            <Navigation size={11} color="var(--accent)" style={{ flexShrink: 0 }} />
            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>fooddiscovery.app/madurai</span>
          </div>
        </div>

        {/* View toggles */}
        <div style={{ display: "flex", gap: "0.4rem" }}>
          <button
            onClick={() => setActiveMode("map-feed")}
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.6rem",
              padding: "2px 8px",
              border: "1px solid",
              borderColor: activeMode === "map-feed" ? "var(--accent)" : "var(--divider)",
              background: activeMode === "map-feed" ? "var(--accent-dim)" : "transparent",
              color: activeMode === "map-feed" ? "var(--accent)" : "var(--text-muted)",
              cursor: "pointer",
            }}
          >
            Geo Discovery
          </button>
          <button
            onClick={() => setActiveMode("rag-chat")}
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.6rem",
              padding: "2px 8px",
              border: "1px solid",
              borderColor: activeMode === "rag-chat" ? "var(--accent)" : "var(--divider)",
              background: activeMode === "rag-chat" ? "var(--accent-dim)" : "transparent",
              color: activeMode === "rag-chat" ? "var(--accent)" : "var(--text-muted)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.3rem",
            }}
          >
            <Sparkles size={10} />
            RAG Assistant
          </button>
        </div>
      </div>

      {/* Main Container */}
      <AnimatePresence mode="wait">
        {activeMode === "map-feed" ? (
          <motion.div
            key="map-feed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ display: "flex", flexDirection: "column", flex: 1 }}
          >
            {/* Geo Radar & Active Spot Banner */}
            <div
              style={{
                background: "linear-gradient(135deg, rgba(199, 255, 79, 0.05) 0%, #090B0E 100%)",
                padding: "1rem 1.25rem",
                borderBottom: "1px solid var(--divider-subtle)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "0.75rem",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.65rem",
                    color: "var(--accent)",
                    marginBottom: "0.25rem",
                  }}
                >
                  <MapPin size={13} />
                  <span>MADURAI RADIUS RADAR (09.94° N, 78.12° E)</span>
                </div>
                <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#fff" }}>
                  {activeSpot.name}
                </h4>
                <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                  {activeSpot.dish} • <span style={{ color: "var(--accent)", fontWeight: 600 }}>{activeSpot.price}</span>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "0.6rem",
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.65rem",
                }}
              >
                <div style={{ background: "var(--bg-secondary)", padding: "0.35rem 0.6rem", border: "1px solid var(--divider)" }}>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.55rem" }}>DISTANCE</div>
                  <div style={{ color: "var(--accent)" }}>{activeSpot.distance}</div>
                </div>
                <div style={{ background: "var(--bg-secondary)", padding: "0.35rem 0.6rem", border: "1px solid var(--divider)" }}>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.55rem" }}>RATING</div>
                  <div style={{ color: "#FFD700" }}>{activeSpot.rating} ★</div>
                </div>
                <div style={{ background: "var(--bg-secondary)", padding: "0.35rem 0.6rem", border: "1px solid var(--divider)" }}>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.55rem" }}>DELIVERY</div>
                  <div style={{ color: "var(--text-primary)" }}>{activeSpot.deliveryMins}</div>
                </div>
              </div>
            </div>

            {/* Budget Filter Buttons */}
            <div
              style={{
                padding: "0.5rem 1.25rem",
                background: "#0A0B0E",
                borderBottom: "1px solid var(--divider-subtle)",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                overflowX: "auto",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.6rem",
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                Budget Filter:
              </span>
              {["All", "Under ₹100", "₹100–250", "₹250+"].map((b) => (
                <button
                  key={b}
                  onClick={() => setSelectedBudget(b)}
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.65rem",
                    padding: "0.2rem 0.6rem",
                    border: "1px solid",
                    borderColor: selectedBudget === b ? "var(--accent)" : "var(--divider)",
                    background: selectedBudget === b ? "var(--accent-dim)" : "var(--bg-primary)",
                    color: selectedBudget === b ? "var(--accent)" : "var(--text-secondary)",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                  }}
                >
                  {b}
                </button>
              ))}
            </div>

            {/* Restaurant Pins List */}
            <div
              style={{
                padding: "0.75rem 1.25rem",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.6rem",
                flex: 1,
              }}
            >
              {filteredSpots.map((spot) => (
                <div
                  key={spot.id}
                  onClick={() => setActiveSpotId(spot.id)}
                  style={{
                    padding: "0.65rem 0.85rem",
                    background: activeSpotId === spot.id ? "var(--bg-tertiary)" : "var(--bg-primary)",
                    border: `1px solid ${
                      activeSpotId === spot.id ? "var(--accent)" : "var(--divider-subtle)"
                    }`,
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    transition: "all 0.2s ease",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.3rem" }}>
                    <div style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-primary)" }}>
                      {spot.name}
                    </div>
                    <span
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.6rem",
                        color: "var(--accent)",
                        background: "var(--accent-dim)",
                        padding: "1px 5px",
                      }}
                    >
                      {spot.price}
                    </span>
                  </div>

                  <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", marginBottom: "0.4rem" }}>
                    {spot.dish}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.6rem",
                      color: "var(--text-muted)",
                    }}
                  >
                    <span>{spot.distance}</span>
                    <span>{spot.rating} ★</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="rag-chat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              padding: "1rem 1.25rem",
            }}
          >
            {/* Quick Prompt Chips */}
            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
              {[
                "Find dinner under ₹200 for 2",
                "Track live order #2847 status",
                "Where is the closest Jigarthanda?",
              ].map((chip) => (
                <button
                  key={chip}
                  onClick={() => handleSendPrompt(chip)}
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.65rem",
                    padding: "0.25rem 0.6rem",
                    background: "rgba(140, 169, 255, 0.08)",
                    border: "1px solid rgba(140, 169, 255, 0.2)",
                    color: "var(--accent-secondary)",
                    cursor: "pointer",
                  }}
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Chat Messages Log */}
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                gap: "0.6rem",
                maxHeight: 240,
                paddingRight: "0.25rem",
              }}
            >
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  style={{
                    alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                    maxWidth: "85%",
                    background: msg.sender === "user" ? "var(--bg-tertiary)" : "var(--bg-primary)",
                    border: `1px solid ${
                      msg.sender === "user" ? "var(--divider)" : "rgba(199, 255, 79, 0.25)"
                    }`,
                    padding: "0.6rem 0.85rem",
                    fontSize: "0.75rem",
                    lineHeight: 1.5,
                  }}
                >
                  {msg.badge && (
                    <div
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.55rem",
                        color: "var(--accent)",
                        marginBottom: "0.3rem",
                        textTransform: "uppercase",
                      }}
                    >
                      {msg.badge}
                    </div>
                  )}
                  <div style={{ whiteSpace: "pre-line", color: msg.sender === "user" ? "var(--text-primary)" : "#E2E8F0" }}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Line */}
            <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}>
              <input
                type="text"
                placeholder="Ask RAG assistant about nearby foods, prices, order..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendPrompt(chatInput)}
                style={{
                  flex: 1,
                  padding: "0.5rem 0.75rem",
                  background: "var(--bg-primary)",
                  border: "1px solid var(--divider)",
                  color: "var(--text-primary)",
                  fontFamily: "inherit",
                  fontSize: "0.75rem",
                  outline: "none",
                }}
              />
              <button
                onClick={() => handleSendPrompt(chatInput)}
                style={{
                  padding: "0.5rem 0.85rem",
                  background: "var(--accent)",
                  border: "none",
                  color: "var(--bg-primary)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Send size={13} />
              </button>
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
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)" }} />
          <span>MongoDB Geo-Spatial 2dsphere • WebSockets • RAG</span>
        </div>
        <div style={{ color: "var(--accent)" }}>
          Active Spot: {activeSpot.name}
        </div>
      </div>
    </div>
  );
}
