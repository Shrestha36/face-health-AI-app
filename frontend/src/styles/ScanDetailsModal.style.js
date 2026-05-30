import styled from "styled-components";

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;

  background: rgba(0, 0, 0, 0.65);

  backdrop-filter: blur(6px);

  display: flex;
  align-items: center;
  justify-content: center;

  z-index: 999;
`;

export const ModalContent = styled.div`
  width: 900px;
  max-width: 95vw;
  max-height: 90vh;

  overflow-y: auto;

  background: var(--bg-card);

  border: 1px solid var(--border-color);

  border-radius: 24px;

  padding: 32px;

  position: relative;

  color: var(--text-primary);

  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

export const CloseButton = styled.button`
  position: absolute;

  top: 20px;
  right: 20px;

  width: 40px;
  height: 40px;

  border: none;

  border-radius: 50%;

  cursor: pointer;

  background: rgba(212, 13, 72, 0.1);

  color: #d40d48;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 18px;

  transition: 0.3s ease;

  &:hover {
    background: #d40d48;
    color: white;
  }
`;

export const SummaryHeader = styled.div`
  display: grid;

  grid-template-columns: 320px 1fr;

  gap: 32px;

  margin-bottom: 32px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }

  img {
    width: 100%;
    height: 320px;

    object-fit: cover;

    border-radius: 20px;
  }
`;

export const SummaryInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

export const ConditionBadge = styled.div`
  display: inline-flex;

  align-items: center;

  padding: 8px 16px;

  border-radius: 999px;

  font-size: 14px;
  font-weight: 600;

  width: fit-content;

  background: ${({ severity }) => {
    switch (severity) {
      case "high":
        return "#FEE2E2";

      case "moderate":
        return "#FEF3C7";

      default:
        return "#DCFCE7";
    }
  }};

  color: ${({ severity }) => {
    switch (severity) {
      case "high":
        return "#DC2626";

      case "moderate":
        return "#D97706";

      default:
        return "#15803D";
    }
  }};
`;

export const ConfidenceText = styled.h1`
  font-size: 56px;

  font-weight: 700;

  margin: 16px 0;

  color: var(--text-primary);
`;

export const MetaText = styled.p`
  color: var(--text-secondary);

  font-size: 15px;

  margin-top: 6px;
`;

export const SectionTitle = styled.h3`
  margin-bottom: 20px;

  color: var(--text-primary);

  font-size: 20px;

  font-weight: 600;
`;

export const BreakdownGrid = styled.div`
  display: flex;
  flex-direction: column;

  gap: 18px;

  margin-bottom: 32px;
`;

export const ProgressContainer = styled.div`
  display: flex;
  flex-direction: column;

  gap: 8px;
`;

export const ProgressHeader = styled.div`
  display: flex;

  justify-content: space-between;

  color: var(--text-primary);

  font-size: 15px;
`;

export const ProgressTrack = styled.div`
  width: 100%;

  height: 10px;

  background: rgba(148, 163, 184, 0.15);

  border-radius: 999px;

  overflow: hidden;
`;

export const ProgressFill = styled.div`
  height: 100%;

  width: ${({ width }) => width}%;

  border-radius: inherit;

  background: linear-gradient(
    90deg,
    #d40d48,
    #7c3aed
  );

  transition: width 0.5s ease;
`;

export const RecommendationGrid = styled.div`
  display: grid;

  gap: 12px;
`;

export const RecommendationCard = styled.div`
  padding: 16px;

  border-radius: 16px;

  background: rgba(212, 13, 72, 0.06);

  border: 1px solid rgba(212, 13, 72, 0.15);

  color: var(--text-primary);

  font-size: 15px;

  line-height: 1.6;
`;