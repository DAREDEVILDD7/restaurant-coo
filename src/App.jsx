import React, { useRef, useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatMessage, { TypingBubble } from "./components/ChatMessage";
import WelcomeScreen from "./components/WelcomeScreen";
import { useChat } from "./hooks/useChat";

export default function App() {
  const { messages, isTyping, sendMessage } = useChat();
  const [inputValue, setInputValue] = useState("");
  const [activeQuestion, setActiveQuestion] = useState(null);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (text) => {
    const q = text || inputValue.trim();
    if (!q || isTyping) return;
    setActiveQuestion(q);
    sendMessage(q);
    setInputValue("");
    inputRef.current?.focus();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: "#f5f5f3", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      {/* Top bar */}
      <header style={{
        background: "#fff",
        borderBottom: "0.5px solid rgba(0,0,0,0.1)",
        padding: "0 20px",
        height: 56,
        display: "flex",
        alignItems: "center",
        gap: 12,
        flexShrink: 0,
        zIndex: 10,
      }}>
        <div style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg, #1D9E75, #0F6E56)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
          🍽
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#111", lineHeight: 1.2 }}>RestaurantOS · AI COO</div>
          <div style={{ fontSize: 11, color: "#888" }}>Al-Bayt Group · 5 Branches · Kuwait</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: "#1D9E75" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#1D9E75", display: "inline-block", animation: "pulse 2s infinite" }} />
            All systems live
          </div>
          <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}`}</style>
          <div style={{ width: 1, height: 20, background: "rgba(0,0,0,0.1)", margin: "0 4px" }} />
          <span style={{ fontSize: 11, color: "#888" }}>{new Date().toLocaleDateString("en-KW", { weekday: "short", month: "short", day: "numeric" })}</span>
        </div>
      </header>

      {/* Body */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <Sidebar onAsk={handleSend} activeQuestion={activeQuestion} />

        {/* Chat panel */}
        <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px" }}>
            {messages.length === 0 ? (
              <WelcomeScreen onAsk={handleSend} />
            ) : (
              <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", flexDirection: "column", gap: 12 }}>
                {messages.map((msg) => (
                  <ChatMessage key={msg.id} message={msg} onFollowup={handleSend} />
                ))}
                {isTyping && <TypingBubble />}
                <div ref={chatEndRef} />
              </div>
            )}
          </div>

          {/* Input */}
          <div style={{
            borderTop: "0.5px solid rgba(0,0,0,0.1)",
            padding: "12px 24px",
            background: "#fff",
            display: "flex",
            gap: 10,
            alignItems: "center",
          }}>
            <input
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              placeholder="Ask your COO anything about your restaurants..."
              disabled={isTyping}
              style={{
                flex: 1,
                border: "0.5px solid rgba(0,0,0,0.15)",
                borderRadius: 10,
                padding: "10px 14px",
                fontSize: 13,
                background: "#f8f8f6",
                color: "#111",
                outline: "none",
                fontFamily: "inherit",
                transition: "border-color 0.15s",
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = "#1D9E75"; e.currentTarget.style.background = "#fff"; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(0,0,0,0.15)"; e.currentTarget.style.background = "#f8f8f6"; }}
            />
            <button
              onClick={() => handleSend()}
              disabled={!inputValue.trim() || isTyping}
              style={{
                width: 40, height: 40,
                borderRadius: 10,
                background: !inputValue.trim() || isTyping ? "#ccc" : "linear-gradient(135deg, #1D9E75, #0F6E56)",
                border: "none",
                cursor: !inputValue.trim() || isTyping ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16,
                transition: "all 0.15s",
                flexShrink: 0,
              }}
            >
              ➤
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
