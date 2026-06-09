import React from "react";
import {
  PerformanceResponse, SalesDropResponse, PromotionResponse,
  InventoryResponse, ExecutiveResponse, StaffResponse,
  ComplaintsResponse, GeneralResponse,
} from "./ResponseRenderers";

const RENDERERS = {
  performance: PerformanceResponse,
  sales_drop: SalesDropResponse,
  promotion: PromotionResponse,
  inventory: InventoryResponse,
  executive: ExecutiveResponse,
  staff: StaffResponse,
  complaints: ComplaintsResponse,
  general: GeneralResponse,
};

export function TypingBubble() {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "4px 0" }}>
      <AiAvatar />
      <div style={{ background: "#fff", border: "0.5px solid rgba(0,0,0,0.1)", borderRadius: "4px 12px 12px 12px", padding: "12px 16px" }}>
        <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
          {[0, 0.2, 0.4].map((delay, i) => (
            <span key={i} style={{
              width: 7, height: 7, borderRadius: "50%", background: "#5DCAA5",
              display: "inline-block",
              animation: `bounce 1.2s ${delay}s infinite`,
            }} />
          ))}
        </div>
        <style>{`@keyframes bounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-5px)}}`}</style>
      </div>
    </div>
  );
}

export default function ChatMessage({ message, onFollowup }) {
  if (message.role === "user") {
    return (
      <div style={{ display: "flex", justifyContent: "flex-end", padding: "4px 0" }}>
        <div style={{
          background: "linear-gradient(135deg, #534AB7, #7F77DD)",
          color: "#fff",
          borderRadius: "12px 4px 12px 12px",
          padding: "10px 14px",
          maxWidth: "75%",
          fontSize: 13,
          lineHeight: 1.55,
        }}>
          {message.text}
        </div>
        <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#534AB7", display: "flex", alignItems: "center", justifyContent: "center", marginLeft: 8, flexShrink: 0, marginTop: 2, fontSize: 13, color: "#fff", fontWeight: 600 }}>
          M
        </div>
      </div>
    );
  }

  // AI message
  const { data, followups, timestamp } = message;
  const Renderer = RENDERERS[data.intent] || GeneralResponse;

  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "4px 0" }}>
      <AiAvatar />
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Headline */}
        <div style={{
          background: "#fff",
          border: "0.5px solid rgba(0,0,0,0.1)",
          borderRadius: "4px 12px 12px 12px",
          padding: "14px 16px",
          marginBottom: followups?.length ? 8 : 0,
        }}>
          <div style={{
            fontSize: 14,
            fontWeight: 600,
            color: "#111",
            marginBottom: 10,
            paddingBottom: 8,
            borderBottom: "0.5px solid rgba(0,0,0,0.06)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 8,
          }}>
            <span>{data.headline}</span>
            {timestamp && (
              <span style={{ fontSize: 10, color: "#bbb", fontWeight: 400, flexShrink: 0, marginTop: 2 }}>
                {timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            )}
          </div>
          <Renderer data={data} />
        </div>

        {/* Follow-up chips */}
        {followups?.length > 0 && (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {followups.map((q) => (
              <button
                key={q}
                onClick={() => onFollowup(q)}
                style={{
                  fontSize: 11,
                  padding: "5px 10px",
                  borderRadius: 20,
                  border: "0.5px solid rgba(0,0,0,0.15)",
                  background: "#fff",
                  color: "#555",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#E1F5EE"; e.currentTarget.style.color = "#0F6E56"; e.currentTarget.style.borderColor = "#5DCAA5"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "#555"; e.currentTarget.style.borderColor = "rgba(0,0,0,0.15)"; }}
              >
                {q} ↗
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function AiAvatar() {
  return (
    <div style={{
      width: 30, height: 30, borderRadius: "50%",
      background: "linear-gradient(135deg, #1D9E75, #0F6E56)",
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0, marginTop: 2, fontSize: 14,
    }}>
      🤖
    </div>
  );
}
