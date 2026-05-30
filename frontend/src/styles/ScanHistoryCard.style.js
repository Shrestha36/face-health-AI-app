import styled from "styled-components";

export const Card = styled.div`
  background: var(--bg-card);

  border: 1px solid var(--border-color);

  border-radius: 24px;

  overflow: hidden;
  flex: 0 0 320px;

  transition: all 0.3s ease;

  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-6px);

    box-shadow:
      0 20px 40px rgba(0, 0, 0, 0.12);
  }
`;

export const ImageWrapper = styled.div`
  position: relative;

  height: 220px;
`;

export const ScanImage = styled.img`
  width: 100%;
  height: 100%;

  object-fit: cover;
`;

export const ScanOverlay = styled.div`
  position: absolute;

  inset: 0;

  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.5),
    transparent
  );
`;

export const ConfidenceBadge = styled.div`
  position: absolute;

  top: 16px;
  right: 16px;

  background: rgba(255, 255, 255, 0.95);

  color: #111827;

  padding: 8px 14px;

  border-radius: 999px;

  font-size: 14px;
  font-weight: 700;
`;

export const CardBody = styled.div`
  padding: 20px;
`;

export const ScanTitle = styled.h3`
  color: var(--text-primary);

  text-transform: capitalize;

  margin-bottom: 12px;

  font-size: 20px;

  font-weight: 700;
`;

export const ScanDate = styled.div`
  display: flex;

  align-items: center;

  gap: 8px;

  color: var(--text-secondary);

  font-size: 14px;

  margin-bottom: 16px;
`;

export const ConditionTag = styled.div`
  display: inline-flex;

  padding: 8px 14px;

  border-radius: 999px;

  background: rgba(212, 13, 72, 0.1);

  color: #d40d48;

  font-size: 13px;

  font-weight: 600;

  margin-right: 10px;

  text-transform: capitalize;
`;

export const SeverityTag = styled.div`
  display: inline-flex;

  padding: 8px 14px;

  border-radius: 999px;

  font-size: 13px;

  font-weight: 600;

  text-transform: capitalize;

  background: ${({ severity }) => {
    switch (severity) {
      case "high":
        return "#fee2e2";
      case "moderate":
        return "#fef3c7";
      default:
        return "#dcfce7";
    }
  }};

  color: ${({ severity }) => {
    switch (severity) {
      case "high":
        return "#dc2626";
      case "moderate":
        return "#d97706";
      default:
        return "#15803d";
    }
  }};
`;

export const CardFooter = styled.div`
  display: flex;

  align-items: center;

  gap: 10px;

  padding: 20px;

  border-top: 1px solid var(--border-color);

  margin-top: auto;
`;

export const ViewButton = styled.button`
  flex: 1;

  border: none;

  border-radius: 12px;

  padding: 12px;

  background: #d40d48;

  color: white;

  cursor: pointer;

  display: flex;

  align-items: center;

  justify-content: center;

  gap: 8px;

  font-weight: 600;

  transition: 0.3s;

  &:hover {
    transform: translateY(-2px);
  }
`;

export const ActionButton = styled.button`
  width: 44px;
  height: 44px;

  border: none;

  border-radius: 12px;

  cursor: pointer;

  display: flex;

  align-items: center;

  justify-content: center;

  background: ${({ danger }) =>
    danger
      ? "rgba(220,38,38,0.1)"
      : "rgba(148,163,184,0.12)"};

  color: ${({ danger }) =>
    danger
      ? "#dc2626"
      : "var(--text-primary)"};

  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;