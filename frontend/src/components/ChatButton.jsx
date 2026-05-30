import { useState } from "react";

import SkinChatAssistant from "./SkinChatAssistant";
import { ChatFab, FabIcon, FabLabel, FabDot } from "../styles/ChatButton.style";

function ChatButton({ results }) {

  const [isOpen, setIsOpen] = useState(false);

  const hasResults = !!results;

  // =========================================
  // UI
  // =========================================

  return (
    <>
      {/* ===================================== */}
      {/* FLOATING CHAT BUTTON */}
      {/* ===================================== */}

      <ChatFab
        onClick={() => setIsOpen(true)}
        aria-label="Open skin AI assistant"
      >
        <FabIcon>🤖</FabIcon>

        <FabLabel>{hasResults ? "Ask AI" : "Skin AI"}</FabLabel>

        {hasResults && <FabDot aria-hidden="true" />}
      </ChatFab>
      <SkinChatAssistant
        results={results}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}

export default ChatButton;
