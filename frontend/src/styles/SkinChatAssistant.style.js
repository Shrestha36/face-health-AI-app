import styled, { keyframes } from "styled-components";

/* =========================================
   OVERLAY
========================================= */

export const ChatOverlay = styled.div`
  position: fixed;

  inset: 0;

  background: rgba(0, 0, 0, 0.3);

  z-index: 1000;

  display: flex;

  align-items: flex-end;

  justify-content: flex-end;

  padding: 20px;

  @media (max-width: 480px) {
    padding: 0;

    align-items: flex-end;
  }
`;

/* =========================================
   PANEL
========================================= */

export const ChatPanel = styled.div`

  width: 620px;

  height: 720px;

  max-height: 90vh;

  background: var(--bg-card);

  border: 1px solid var(--border-color);

  border-radius: 24px;

  display: flex;

  flex-direction: column;

  overflow: hidden;

  transition: 0.3s ease;

  box-shadow:
    0 10px 30px rgba(0,0,0,0.25);

  @media (max-width: 768px) {

    width: 100%;

    height: 90vh;

    max-height: 90vh;

    border-radius: 24px 24px 0 0;
  }
`;

/* =========================================
   HEADER
========================================= */

export const ChatHeader = styled.div`
  display: flex;

  align-items: center;

  justify-content: space-between;

  padding: 12px 14px;

  border-bottom: 1px solid var(--border-color);

  flex-shrink: 0;
`;

export const ChatHeaderLeft = styled.div`
  display: flex;

  align-items: center;

  gap: 10px;
`;

export const ChatAvatar = styled.div`
  width: 36px;

  height: 36px;

  border-radius: 50%;

  background: rgba(37, 99, 235, 0.12);

  display: flex;

  align-items: center;

  justify-content: center;

  flex-shrink: 0;
`;

export const ChatAvatarIcon = styled.span`
  font-size: 18px;
`;

export const ChatTitle = styled.div`
  font-size: 18px;

  font-weight: 600;

  color: var(--text-primary);
`;

export const ChatSubtitle = styled.div`
  font-size: 16px;

  color: var(--text-secondary);

  margin-top: 1px;
`;

export const ChatClose = styled.button`
  width: 28px;

  height: 28px;

  border-radius: 50%;

  border: 1px solid var(--border-color);

  background: transparent;

  font-size: 12px;

  cursor: pointer;

  color: var(--text-secondary);

  display: flex;

  align-items: center;

  justify-content: center;

  transition: 0.2s ease;

  &:hover {
    background: var(--bg-primary);
  }
`;

/* =========================================
   CONTEXT STRIP
========================================= */

export const ChatContextStrip = styled.div`
  display: flex;

  align-items: center;

  gap: 6px;

  padding: 8px 14px;

  background: var(--bg-primary);

  border-bottom: 1px solid var(--border-color);

  flex-wrap: wrap;
`;

export const ContextLabel = styled.span`
  font-size: 16px;

  color: var(--text-secondary);
`;

export const ContextPill = styled.span`
  font-size: 16px;

  padding: 3px 8px;

  border-radius: 999px;

  background: rgba(37, 99, 235, 0.12);

  color: var(--accent-blue);

  text-transform: capitalize;
`;

export const ChatMessages = styled.div`

  flex: 1;

  overflow-y: auto;

  padding: 20px;

  display: flex;

  flex-direction: column;

  gap: 18px;

  background: var(--bg-primary);
`;

export const ChatMessage = styled.div`
  display: flex;

  align-items: flex-start;

  gap: 8px;

  flex-direction: ${({ role }) =>
    role === "user" ? "row-reverse" : "row"};
`;

export const MessageAvatar = styled.div`
  width: 28px;

  height: 28px;

  border-radius: 50%;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 13px;

  flex-shrink: 0;

  background: ${({ role }) =>
    role === "user"
      ? "var(--bg-primary)"
      : "rgba(37,99,235,0.12)"};

  color: ${({ role }) =>
    role === "user"
      ? "var(--text-secondary)"
      : "var(--accent-blue)"};
`;

export const MessageBubble = styled.div`

  max-width: 85%;

  padding: 14px 16px;

  border-radius: 18px;

  font-size: 20px;

  line-height: 1.7;

  transition: 0.3s ease;

  background: ${({ role }) =>
    role === "user"
      ? "rgba(37,99,235,0.12)"
      : "var(--bg-card)"};

  color: ${({ role }) =>
    role === "user"
      ? "var(--accent-blue)"
      : "var(--text-primary)"};

  border: 1px solid var(--border-color);
`;

/* =========================================
   TYPING
========================================= */

const bounce = keyframes`
  0%, 60%, 100% {
    transform: translateY(0);
  }

  30% {
    transform: translateY(-5px);
  }
`;

export const TypingDots = styled.div`
  display: flex;

  gap: 4px;

  align-items: center;

  span {
    width: 6px;

    height: 6px;

    border-radius: 50%;

    background: var(--text-secondary);

    animation: ${bounce} 1.2s infinite;
  }

  span:nth-child(2) {
    animation-delay: 0.2s;
  }

  span:nth-child(3) {
    animation-delay: 0.4s;
  }
`;

/* =========================================
   SUGGESTIONS
========================================= */

export const ChatSuggestions = styled.div`
  display: flex;

  flex-wrap: wrap;

  gap: 6px;

  padding: 10px 12px;

  border-top: 1px solid var(--border-color);
`;

export const SuggestionChip = styled.button`
  padding: 6px 12px;

  border: 1px solid var(--border-color);

  border-radius: 999px;

  font-size: 16px;

  color: var(--text-secondary);

  cursor: pointer;

  background: transparent;

  transition: 0.2s ease;

  &:hover:not(:disabled) {
    background: rgba(37,99,235,0.12);

    color: var(--accent-blue);

    border-color: var(--accent-blue);
  }
`;

/* =========================================
   INPUT
========================================= */

export const ChatInputRow = styled.div`
  display: flex;

  align-items: center;

  gap: 8px;

  padding: 10px 12px;

  border-top: 1px solid var(--border-color);
`;

export const ChatInput = styled.textarea`

  flex: 1;

  padding: 14px 16px;

  min-height: 52px;

  border: 1px solid var(--border-color);

  border-radius: 14px;

  font-size: 16px;

  font-family: inherit;

  color: var(--text-primary);

  background: var(--bg-card);

  resize: none;

  line-height: 1.6;

  transition: 0.3s ease;

  &:focus {

    border-color: var(--accent-blue);
  }

  &::placeholder {

    color: var(--text-secondary);
  }
`;

export const ChatSend = styled.button`
  width: 36px;

  height: 36px;

  border-radius: 10px;

  background: var(--accent-blue);

  border: none;

  color: white;

  cursor: pointer;

  display: flex;

  align-items: center;

  justify-content: center;

  transition: 0.2s ease;

  &:hover:not(:disabled) {
    opacity: 0.85;
  }

  &:disabled {
    opacity: 0.4;

    cursor: not-allowed;
  }
`;