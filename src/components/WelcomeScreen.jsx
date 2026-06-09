import React from "react";

const EXAMPLES = [
  { icon: "📉", text: "Which branch is underperforming today and why?" },
  { icon: "💡", text: "Which products should we promote this week?" },
  { icon: "📦", text: "Which branches have critical inventory risks?" },
  { icon: "🏢", text: "Give me a full executive briefing." },
];

export default function WelcomeScreen({ onAsk }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flex: 1, padding: "40px 24px", textAlign: "center" }}>
      <div style={{ width: 64, height: 64, borderRadius: "50%", background: "linear-gradient(135deg, #1D9E75, #0F6E56)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, marginBottom: 20 }}>
        🤖
      </div>
      <h1 style={{ fontSize: 20, fontWeight: 600, color: "#111", marginBottom: 8 }}>
        Good morning. I'm your AI COO.
      </h1>
      <p style={{ fontSize: 13, color: "#666", maxWidth: 380, lineHeight: 1.7, marginBottom: 28 }}>
        I have full visibility across all 5 Al-Bayt branches — sales trends, inventory levels, staff schedules, and customer complaints. Ask me anything.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: "100%", maxWidth: 480 }}>
        {EXAMPLES.map((ex) => (
          <button
            key={ex.text}
            onClick={() => onAsk(ex.text)}
            style={{
              background: "#fff",
              border: "0.5px solid rgba(0,0,0,0.12)",
              borderRadius: 10,
              padding: "12px 14px",
              cursor: "pointer",
              textAlign: "left",
              fontSize: 12,
              color: "#444",
              lineHeight: 1.5,
              transition: "all 0.15s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#f0fdf8"; e.currentTarget.style.borderColor = "#5DCAA5"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.borderColor = "rgba(0,0,0,0.12)"; }}
          >
            <div style={{ fontSize: 18, marginBottom: 5 }}>{ex.icon}</div>
            {ex.text}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 24, flexWrap: "wrap", justifyContent: "center" }}>
        {["✓ Sales data loaded", "✓ Inventory synced", "✓ Staff schedules live", "⚠ 3 active alerts"].map((tag, i) => (
          <span key={tag} style={{
            fontSize: 11, padding: "3px 10px", borderRadius: 20,
            background: i < 3 ? "#E1F5EE" : "#FAEEDA",
            color: i < 3 ? "#0F6E56" : "#854F0B",
            border: `0.5px solid ${i < 3 ? "#9FE1CB" : "#FAC775"}`,
          }}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
