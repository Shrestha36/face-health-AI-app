import styled, { keyframes } from "styled-components";


const pulse = keyframes`

  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }

  50% {
    opacity: 0.6;
    transform: scale(0.85);
  }
`;

export const ChatFab = styled.button`

  position: fixed;

  bottom: 24px;

  right: 24px;

  z-index: 999;

  display: flex;

  align-items: center;

  gap: 12px;

  padding: 18px 24px;

  background: var(--accent-blue);

  color: white;

  border: none;

  border-radius: 999px;

  font-size: 18px;

  font-weight: 600;

  cursor: pointer;

  transition:
    transform 0.2s ease,
    opacity 0.2s ease;

  box-shadow:
    0 10px 25px rgba(37, 99, 235, 0.35);

  &:hover {

    transform: translateY(-3px);

    opacity: 0.92;
  }

  &:active {

    transform: scale(0.96);
  }

  @media (max-width: 600px) {

    bottom: 18px;

    right: 18px;

    padding: 16px 20px;
  }
`;

export const FabIcon = styled.span`
  font-size: 24px;

  line-height: 1;
`;

export const FabLabel = styled.span`
  font-size: 16px;

  font-weight: 600;

  @media (max-width: 600px) {

    display: none;
  }
`;

export const FabDot = styled.div`

  width: 12px;

  height: 12px;

  border-radius: 50%;

  background: #5dcaa5;

  flex-shrink: 0;

  animation: ${pulse} 2s infinite;
`;