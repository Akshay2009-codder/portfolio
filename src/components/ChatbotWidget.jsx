import React, { useState } from "react";
import { Bot, MessageSquare, Send, X } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const SUGGESTIONS = [
  "Education & SPI?",
  "Key projects?",
  "SSIP 1st Rank?",
  "Contact details?",
];

function getBotReply(query) {
  const q = query.toLowerCase();
  if (q.includes("spi") || q.includes("cgpa") || q.includes("edu") || q.includes("college") || q.includes("student")) {
    return `Akshay Dhumda is a Diploma IT Engineering student at ${PROFILE.college}, with a Current Semester SPI of ${PROFILE.spi} and CGPA of ${PROFILE.cgpa}.`;
  }
  if (q.includes("project") || q.includes("threat") || q.includes("circuit") || q.includes("face") || q.includes("blackvault") || q.includes("expense")) {
    return "Akshay's key projects include ThreatWatch, Virtual Circuit Builder, BlackVault, Living Plant, FaceIQ, Whisper Flow, Movie Recommender, and Smart Expense Tracker (a group Android project with Sahal)—with live demos on Vercel.";
  }
  if (q.includes("rank") || q.includes("award") || q.includes("cert") || q.includes("ssip")) {
    return "Akshay won 1st Rank in the IT Category at SSIP 'New Palanpur for New India 3.0' (April 2025), participated in SSIP 4.0 (March 2026), and completed the GTU–IBM SkillsBuild AI Program.";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("github")) {
    return `You can email Akshay at ${PROFILE.email} or view his repositories at github.com/${PROFILE.githubHandle}.`;
  }
  return "Hi! Ask me about Akshay's education, projects, awards, or contact details.";
}

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! Ask me about Akshay's projects, education, awards, or contact details.",
    },
  ]);

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = getBotReply(clean);
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: clean },
      { sender: "bot", text: reply },
    ]);
    setInput("");
  };

  return (
    <div className="chat-widget-container">
      <div className={`chat-box ${open ? "open" : ""}`}>
        <div className="chat-header">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                background: "rgba(52, 163, 163, 0.2)",
                border: "1.5px solid var(--mainColor)",
                color: "var(--secondColor)",
              }}
            >
              <Bot size={18} />
            </div>
            <div>
              <h4 style={{ fontSize: 14.5, margin: 0 }}>Akshay Assistant</h4>
              <span style={{ fontSize: 11, color: "var(--green-alt)" }}>Online</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            style={{ background: "none", border: "none", color: "var(--whiteLight)", cursor: "pointer" }}
            aria-label="Close chat"
          >
            <X size={18} />
          </button>
        </div>

        <div className="chat-messages">
          {messages.map((m, i) => (
            <div key={i} className={`message ${m.sender === "user" ? "message-user" : "message-bot"}`}>
              {m.text}
            </div>
          ))}
        </div>

        <div className="chat-suggestions">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              className="suggestion-chip"
              onClick={() => sendMessage(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <form
          className="chat-input-container"
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
        >
          <input
            type="text"
            className="chat-input"
            placeholder="Ask a question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="chat-send-btn" aria-label="Send message">
            <Send size={15} />
          </button>
        </form>
      </div>

      <button
        type="button"
        className="chat-launcher"
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle Assistant"
      >
        {open ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
}
