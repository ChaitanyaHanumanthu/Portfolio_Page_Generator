"use client";

import { useState } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";

interface Message {
  id: number;
  from: "bot" | "user";
  text: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 0,
    from: "bot",
    text: "👋 Hi! I'm Chaitanya's AI assistant. Ask me anything about his work, skills, or experience!",
  },
];

const AUTO_RESPONSES: Record<string, string> = {
  default: "Thanks for your message! Chaitanya will be in touch soon. You can also reach him directly at hello@chaitanya.dev.",
  skills: "Chaitanya specialises in React, Next.js, TypeScript, Node.js and PostgreSQL. Check out the Skills section for the full list!",
  experience: "He has worked at Vercel as a Frontend Engineer and interned at Razorpay. Head to the Experience section for more details.",
  education: "Chaitanya holds a B.Tech in CS&E from IIT Delhi with a GPA of 9.1/10.",
  contact: "You can reach Chaitanya at hello@chaitanya.dev or use the Contact form on this page.",
  resume: "You can view and download his resume at /resume.",
  hire: "Chaitanya is open to full-time & freelance opportunities! Drop him a message via the Contact section.",
};

function getAutoResponse(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes("skill") || lower.includes("technolog")) return AUTO_RESPONSES.skills;
  if (lower.includes("experience") || lower.includes("work") || lower.includes("job")) return AUTO_RESPONSES.experience;
  if (lower.includes("education") || lower.includes("degree") || lower.includes("college")) return AUTO_RESPONSES.education;
  if (lower.includes("contact") || lower.includes("email") || lower.includes("reach")) return AUTO_RESPONSES.contact;
  if (lower.includes("resume") || lower.includes("cv")) return AUTO_RESPONSES.resume;
  if (lower.includes("hire") || lower.includes("freelance") || lower.includes("available")) return AUTO_RESPONSES.hire;
  return AUTO_RESPONSES.default;
}

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now(), from: "user", text: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const botReply: Message = {
        id: Date.now() + 1,
        from: "bot",
        text: getAutoResponse(userMsg.text),
      };
      setMessages((prev) => [...prev, botReply]);
    }, 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div
      id="chatbot-widget"
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
    >
      {/* Chat window */}
      {isOpen && (
        <div
          className="flex flex-col overflow-hidden rounded-2xl"
          style={{
            width: 340,
            height: 460,
            background: "var(--bg-card)",
            border: "1px solid var(--border-glow)",
            boxShadow: "var(--shadow-elevated), var(--glow-primary)",
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-4 py-3 flex-shrink-0"
            style={{ background: "var(--gradient-hero)" }}
          >
            <div className="flex items-center gap-2">
              <Bot size={18} className="text-white" />
              <span className="text-white font-semibold text-sm">Portfolio Assistant</span>
            </div>
            <button
              id="chatbot-close"
              onClick={() => setIsOpen(false)}
              className="text-white opacity-80 hover:opacity-100 bg-transparent border-0 cursor-pointer"
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[80%] px-3 py-2.5 rounded-2xl text-sm leading-relaxed ${
                  msg.from === "user" ? "self-end" : "self-start"
                }`}
                style={{
                  background:
                    msg.from === "user"
                      ? "var(--gradient-hero)"
                      : "var(--bg-surface)",
                  color:
                    msg.from === "user" ? "#fff" : "var(--text-secondary)",
                  borderBottomRightRadius: msg.from === "user" ? 4 : undefined,
                  borderBottomLeftRadius: msg.from === "bot" ? 4 : undefined,
                  border: msg.from === "bot" ? "1px solid var(--border-default)" : "none",
                }}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input */}
          <div
            className="flex items-center gap-2 px-3 py-3 flex-shrink-0"
            style={{ borderTop: "1px solid var(--border-default)" }}
          >
            <input
              id="chatbot-input"
              type="text"
              placeholder="Ask me anything…"
              className="form-input flex-1"
              style={{ padding: "0.55rem 0.85rem", fontSize: "0.875rem" }}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              id="chatbot-send"
              onClick={sendMessage}
              className="btn-primary flex items-center justify-center p-2.5"
              style={{ borderRadius: "50%", padding: "0.6rem" }}
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}

      {/* FAB toggle */}
      <button
        id="chatbot-toggle"
        onClick={() => setIsOpen((v) => !v)}
        className="btn-primary flex items-center justify-center"
        style={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          padding: 0,
          boxShadow: "var(--glow-primary), var(--shadow-elevated)",
        }}
        aria-label="Open chat assistant"
      >
        {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
}
