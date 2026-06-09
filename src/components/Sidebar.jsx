import React from "react";
import { TOTAL_TODAY, TOTAL_YESTERDAY, TOTAL_COMPLAINTS, AVG_RATING, ALERTS, BRANCHES, RATINGS_DATA } from "../data/restaurantData";

const QUICK_QUESTIONS = [
  { icon: "📉", label: "Branch performance", q: "Which branch is underperforming today and why?" },
  { icon: "📊", label: "Sales drop analysis", q: "Why did sales drop yesterday and what caused it?" },
  { icon: "🎯", label: "Promotion strategy", q: "Which products should we promote to maximize revenue this week?" },
  { icon: "📦", label: "Inventory risks", q: "Which branches have critical inventory risks right now?" },
  { icon: "🏢", label: "Executive briefing", q: "Give me a full executive briefing across all branches today." },
  { icon: "👥", label: "Staff & scheduling", q: "Which staff scheduling issues are impacting service quality?" },
  { icon: "💬", label: "Complaint analysis", q: "Analyse customer complaints and identify top recurring issues." },
];

export default function Sidebar({ onAsk, activeQuestion }) {
  const revChange = Math.round(((TOTAL_TODAY - TOTAL_YESTERDAY) / TOTAL_YESTERDAY) * 100);

  return (
    <aside style={{
      width: 248,
      flexShrink: 0,
      background: "#fff",
      borderRight: "0.5px solid rgba(0,0,0,0.1)",
      display: "flex",
      flexDirection: "column",
      overflowY: "auto",
    }}>
      {/* KPI strip */}
      <div style={{ padding: "14px 14px 10px", borderBottom: "0.5px solid rgba(0,0,0,0.07)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <KpiTile label="Revenue today" value={`KD ${TOTAL_TODAY.toLocaleString()}`} delta={`${revChange > 0 ? "↑" : "↓"} ${Math.abs(revChange)}% vs yesterday`} positive={revChange >= 0} />
          <KpiTile label="Alerts" value={ALERTS.length} delta="Need attention" positive={false} valueColor="#D85A30" />
          <KpiTile label="Avg rating" value={AVG_RATING} delta="↓ 0.3 this week" positive={false} />
          <KpiTile label="Complaints" value={TOTAL_COMPLAINTS} delta="This week" positive={TOTAL_COMPLAINTS < 20} />
        </div>
      </div>

      {/* Alerts */}
      {ALERTS.length > 0 && (
        <div style={{ padding: "10px 14px", borderBottom: "0.5px solid rgba(0,0,0,0.07)" }}>
          <SectionLabel>Active alerts</SectionLabel>
          {ALERTS.map((a, i) => (
            <div key={i} style={{ display: "flex", gap: 6, marginBottom: 7, alignItems: "flex-start" }}>
              <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 4, background: a.type === "inventory" ? "#FAECE7" : a.type === "staff" ? "#FAEEDA" : "#FAECE7", color: a.type === "inventory" ? "#993C1D" : a.type === "staff" ? "#854F0B" : "#993C1D", flexShrink: 0, marginTop: 1 }}>
                {a.type.toUpperCase()}
              </span>
              <span style={{ fontSize: 11, color: "#555", lineHeight: 1.4 }}>
                <strong>{a.branch}:</strong> {a.message}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Quick questions */}
      <div style={{ padding: "10px 14px", flex: 1 }}>
        <SectionLabel>Quick analysis</SectionLabel>
        {QUICK_QUESTIONS.map((item) => (
          <button
            key={item.q}
            onClick={() => onAsk(item.q)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              width: "100%",
              padding: "9px 10px",
              marginBottom: 4,
              background: activeQuestion === item.q ? "#E1F5EE" : "transparent",
              border: activeQuestion === item.q ? "0.5px solid #5DCAA5" : "0.5px solid rgba(0,0,0,0.08)",
              borderRadius: 8,
              cursor: "pointer",
              textAlign: "left",
              fontSize: 12,
              color: activeQuestion === item.q ? "#0F6E56" : "#444",
              transition: "all 0.15s",
            }}
            onMouseEnter={(e) => { if (activeQuestion !== item.q) { e.currentTarget.style.background = "#f8f8f8"; } }}
            onMouseLeave={(e) => { if (activeQuestion !== item.q) { e.currentTarget.style.background = "transparent"; } }}
          >
            <span style={{ fontSize: 14 }}>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Branch ratings */}
      <div style={{ padding: "10px 14px", borderTop: "0.5px solid rgba(0,0,0,0.07)" }}>
        <SectionLabel>Branch ratings</SectionLabel>
        {BRANCHES.map((b) => (
          <div key={b} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 5 }}>
            <span style={{ fontSize: 11, color: "#444", flex: 1 }}>{b}</span>
            <Stars rating={RATINGS_DATA[b]} />
            <span style={{ fontSize: 11, color: "#888", width: 22, textAlign: "right" }}>{RATINGS_DATA[b]}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}

function KpiTile({ label, value, delta, positive, valueColor }) {
  return (
    <div style={{ background: "#f7f7f5", borderRadius: 8, padding: "9px 10px" }}>
      <div style={{ fontSize: 10, color: "#999", marginBottom: 3 }}>{label}</div>
      <div style={{ fontSize: 17, fontWeight: 600, color: valueColor || "#111", lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 10, color: positive ? "#1D9E75" : "#D85A30", marginTop: 3 }}>{delta}</div>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ fontSize: 10, fontWeight: 700, color: "#bbb", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
      {children}
    </div>
  );
}

function Stars({ rating }) {
  return (
    <div style={{ display: "flex", gap: 1 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} style={{ fontSize: 9, color: s <= Math.round(rating) ? "#EF9F27" : "#ddd" }}>★</span>
      ))}
    </div>
  );
}
