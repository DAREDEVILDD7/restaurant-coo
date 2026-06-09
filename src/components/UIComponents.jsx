import React from "react";

export function Badge({ type = "neutral", children }) {
  const styles = {
    danger:  { background: "#FAECE7", color: "#993C1D", border: "1px solid #F0997B" },
    warning: { background: "#FAEEDA", color: "#854F0B", border: "1px solid #EF9F27" },
    success: { background: "#E1F5EE", color: "#0F6E56", border: "1px solid #5DCAA5" },
    info:    { background: "#E6F1FB", color: "#185FA5", border: "1px solid #85B7EB" },
    neutral: { background: "#F1EFE8", color: "#5F5E5A", border: "1px solid #B4B2A9" },
  };
  return (
    <span style={{
      ...styles[type],
      fontSize: 11,
      fontWeight: 500,
      padding: "2px 8px",
      borderRadius: 20,
      whiteSpace: "nowrap",
    }}>
      {children}
    </span>
  );
}

export function StatCard({ label, value, delta, positive }) {
  return (
    <div style={{
      background: "#fff",
      border: "0.5px solid rgba(0,0,0,0.1)",
      borderRadius: 10,
      padding: "12px 14px",
    }}>
      <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 600, color: "#111", lineHeight: 1.1 }}>{value}</div>
      {delta && (
        <div style={{ fontSize: 11, marginTop: 4, color: positive ? "#1D9E75" : "#D85A30" }}>
          {positive ? "↑" : "↓"} {delta}
        </div>
      )}
    </div>
  );
}

export function MiniBar({ label, value, max = 100, color = "#1D9E75" }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const barColor = value < 30 ? "#D85A30" : value < 50 ? "#EF9F27" : color;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
      <span style={{ width: 72, fontSize: 11, color: "#666", flexShrink: 0 }}>{label}</span>
      <div style={{ flex: 1, height: 6, background: "#f0f0f0", borderRadius: 3, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: barColor, borderRadius: 3, transition: "width 0.8s ease" }} />
      </div>
      <span style={{ width: 32, fontSize: 11, color: "#888", textAlign: "right" }}>{value}%</span>
    </div>
  );
}

export function AlertBadge({ type }) {
  const map = { high: { color: "#D85A30", bg: "#FAECE7", label: "HIGH" }, medium: { color: "#EF9F27", bg: "#FAEEDA", label: "MED" } };
  const s = map[type] || map.medium;
  return (
    <span style={{ fontSize: 10, fontWeight: 700, color: s.color, background: s.bg, padding: "2px 6px", borderRadius: 4 }}>
      {s.label}
    </span>
  );
}

export function SectionHead({ icon, children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 600, fontSize: 12, color: "#1D9E75", marginBottom: 8, marginTop: 12 }}>
      <span style={{ fontSize: 14 }}>{icon}</span>
      <span style={{ textTransform: "uppercase", letterSpacing: "0.05em" }}>{children}</span>
    </div>
  );
}
