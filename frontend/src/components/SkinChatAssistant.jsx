import { useState, useRef, useEffect } from "react";

import {
  ChatOverlay,
  ChatPanel,
  ChatHeader,
  ChatHeaderLeft,
  ChatAvatar,
  ChatAvatarIcon,
  ChatTitle,
  ChatSubtitle,
  ChatClose,
  ChatContextStrip,
  ContextLabel,
  ContextPill,
  ChatMessages,
  ChatMessage,
  MessageAvatar,
  MessageBubble,
  TypingDots,
  ChatSuggestions,
  SuggestionChip,
  ChatInputRow,
  ChatInput,
  ChatSend,
} from "../styles/SkinChatAssistant.style.js";

const FLASK_URL = "http://127.0.0.1:5000";

// ─────────────────────────────────────────────────────────
// Fetch suggestions via your Flask /suggestions endpoint
// (Groq generates them on the backend — no API key in frontend)
// ─────────────────────────────────────────────────────────
async function fetchDynamicSuggestions(scanResults) {
  if (!scanResults) {
    return [
      "What is this app for?",
      "How does face scanning work?",
      "What skin conditions can you detect?",
      "How do I get the best scan results?",
    ];
  }

  try {
    const response = await fetch(FLASK_URL + "/suggestions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ results: scanResults }),
    });
    const data = await response.json();
    return data.suggestions?.length >= 2
      ? data.suggestions
      : getFallbackSuggestions(scanResults?.top_condition?.condition);
  } catch {
    return getFallbackSuggestions(scanResults?.top_condition?.condition);
  }
}

function getFallbackSuggestions(condition) {
  const map = {
    dark_circles: [
      "Why do I have dark circles?",
      "Best eye creams to use?",
      "Does sleep really help?",
      "What foods reduce dark circles?",
    ],
    acne: [
      "What causes my acne?",
      "Best ingredients for acne?",
      "Does diet affect acne?",
      "How long to see improvement?",
    ],
    redness: [
      "Why is my skin red?",
      "Is redness permanent?",
      "Best products for redness?",
      "Does stress cause redness?",
    ],
    normal: [
      "How to maintain healthy skin?",
      "Best daily skincare routine?",
      "What SPF should I use?",
      "When should I rescan?",
    ],
  };
  return (
    map[condition] || [
      "What does my scan mean?",
      "How can I improve my skin?",
      "What products should I use?",
      "Should I see a dermatologist?",
    ]
  );
}

// ─────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────
function SkinChatAssistant({ results, isOpen, onClose }) {
  const [messages, setMessages] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const greeting = results
      ? `Hi! I've reviewed your Scan #${results.scan_id}. Your top condition is ${results.top_condition.condition.replace(/_/g, " ")} at ${results.top_condition.confidence.toFixed(0)}% confidence — severity is ${results.severity}. Ask me anything!`
      : "Hi! I'm your AI assistant. I can answer anything — skincare, health tips, or general questions. Run a scan first for personalised advice!";

    setMessages([{ role: "assistant", content: greeting }]);
    setShowSuggestions(true);
    setLoadingSuggestions(true);

    fetchDynamicSuggestions(results).then((qs) => {
      setSuggestions(qs);
      setLoadingSuggestions(false);
    });

    setTimeout(() => inputRef.current?.focus(), 100);
  }, [isOpen, results?.scan_id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text) => {
    const userText = (text || input).trim();
    if (!userText || loading) return;

    setInput("");
    setLoading(true);
    setShowSuggestions(false);

    const userMsg = { role: "user", content: userText };
    const updatedHistory = [...messages, userMsg];

    setMessages([
      ...updatedHistory,
      { role: "assistant", content: "", typing: true },
    ]);

    try {
      const response = await fetch(FLASK_URL + "/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          results,
        }),
      });

      const data = await response.json();
      const reply =
        data.reply || "Sorry, I couldn't get a response. Please try again.";

      setMessages((prev) =>
        prev.map((msg) =>
          msg.typing ? { role: "assistant", content: reply } : msg,
        ),
      );
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.typing
            ? {
                role: "assistant",
                content:
                  "Connection error. Make sure Flask is running on port 5000.",
              }
            : msg,
        ),
      );
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <ChatOverlay onClick={onClose}>
      <ChatPanel onClick={(event) => event.stopPropagation()}>
        <ChatHeader>
          <ChatHeaderLeft>
            <ChatAvatar>
              <ChatAvatarIcon>🤖</ChatAvatarIcon>
            </ChatAvatar>
            <div>
              <ChatTitle>Skin AI Assistant</ChatTitle>
              <ChatSubtitle>
                {results ? `Scan #${results.scan_id}` : "No analysis available"}
              </ChatSubtitle>
            </div>
          </ChatHeaderLeft>
          <ChatClose onClick={onClose}>✕</ChatClose>
        </ChatHeader>

        {results && (
          <ChatContextStrip>
            <ContextLabel>Latest Scan:</ContextLabel>
            {results.predictions.slice(0, 3).map((prediction) => (
              <ContextPill key={prediction.condition}>
                {prediction.condition.replace(/_/g, " ")}{" "}
                {prediction.confidence.toFixed(0)}%
              </ContextPill>
            ))}
          </ChatContextStrip>
        )}

        <ChatMessages>
          {messages.map((message, index) => (
            <ChatMessage key={index} role={message.role}>
              {message.role === "assistant" && (
                <MessageAvatar role="assistant">🤖</MessageAvatar>
              )}
              <MessageBubble role={message.role}>
                {message.typing ? (
                  <TypingDots>
                    <span />
                    <span />
                    <span />
                  </TypingDots>
                ) : (
                  message.content
                )}
              </MessageBubble>
              {message.role === "user" && (
                <MessageAvatar role="user">U</MessageAvatar>
              )}
            </ChatMessage>
          ))}
          <div ref={messagesEndRef} />
        </ChatMessages>

        {showSuggestions && (
          <ChatSuggestions>
            {loadingSuggestions ? (
              <p style={{ color: "#94a3b8", fontSize: "13px" }}>
                Generating suggestions...
              </p>
            ) : (
              suggestions.map((suggestion) => (
                <SuggestionChip
                  key={suggestion}
                  onClick={() => sendMessage(suggestion)}
                  disabled={loading}
                >
                  {suggestion}
                </SuggestionChip>
              ))
            )}
          </ChatSuggestions>
        )}

        <ChatInputRow>
          <ChatInput
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about your skin results..."
            rows={1}
            disabled={loading}
          />
          <ChatSend
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
          >
            ➤
          </ChatSend>
        </ChatInputRow>
      </ChatPanel>
    </ChatOverlay>
  );
}

export default SkinChatAssistant;
