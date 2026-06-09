import { useState, useCallback, useRef } from "react";
import { getAIResponse, FOLLOWUPS } from "../utils/aiEngine";

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const historyRef = useRef([]);

  const sendMessage = useCallback((text) => {
    if (!text.trim() || isTyping) return;

    const userMsg = { id: Date.now(), role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    historyRef.current = [...historyRef.current, { role: "user", text }];
    setIsTyping(true);

    // Simulate realistic AI "thinking" delay (600–1200ms)
    const thinkTime = 600 + Math.random() * 600;

    setTimeout(() => {
      const data = getAIResponse(text, historyRef.current);
      const followups = FOLLOWUPS[data.intent] || FOLLOWUPS.general;

      const aiMsg = {
        id: Date.now() + 1,
        role: "assistant",
        data,
        followups,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMsg]);
      historyRef.current = [...historyRef.current, { role: "assistant", data }];
      setIsTyping(false);
    }, thinkTime);
  }, [isTyping]);

  const clearChat = useCallback(() => {
    setMessages([]);
    historyRef.current = [];
  }, []);

  return { messages, isTyping, sendMessage, clearChat };
}
