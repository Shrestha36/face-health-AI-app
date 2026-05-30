import styled from "styled-components";

export const SidebarContainer = styled.div`
  display: flex;

  flex-direction: column;

  gap: 24px;
`;

export const PanelCard = styled.div`
  background: var(--bg-card);

  border: 1px solid var(--border-color);

  border-radius: 24px;

  padding: 24px;

  transition: 0.3s ease;
`;

export const PanelTitle = styled.h3`
  color: var(--text-primary);

  font-size: 20px;

  font-weight: 600;

  margin-bottom: 20px;

  transition: 0.3s ease;
`;

export const RecommendationList = styled.div`
  display: flex;

  flex-direction: column;

  gap: 16px;
`;

export const RecommendationItem = styled.div`
  color: var(--text-secondary);

  font-size: 15px;

  line-height: 1.5;

  padding-bottom: 16px;

  border-bottom: 1px solid var(--border-color);

  transition: 0.3s ease;

  &:last-child {
    border-bottom: none;

    padding-bottom: 0;
  }
`;

export const TrendChartContainer = styled.div`
  height: 160px;

  display: flex;

  align-items: flex-end;

  gap: 12px;

  margin-bottom: 16px;
`;

export const TrendBar = styled.div`
  flex: 1;

  border-radius: 12px 12px 0 0;

  background: var(--accent-blue);

  height: ${({ height }) => height}px;

  transition: 0.3s ease;
`;

export const TrendLabelRow = styled.div`
  display: flex;

  justify-content: space-between;
`;

export const TrendLabel = styled.span`
  color: var(--text-secondary);

  font-size: 13px;

  transition: 0.3s ease;
`;

export const ExportButtonGroup = styled.div`
  display: flex;

  flex-direction: column;

  gap: 16px;
`;

export const ExportButton = styled.button`
  background: transparent;

  border: 1px solid var(--border-color);

  color: var(--text-primary);

  padding: 14px;

  border-radius: 14px;

  font-size: 15px;

  cursor: pointer;

  transition: 0.3s ease;

  &:hover {
    background: var(--accent-blue);

    border-color: var(--accent-blue);

    color: white;
  }
`;

export const SeverityBadge = styled.div`
  width: fit-content;

  padding: 6px 12px;

  border-radius: 999px;

  margin-bottom: 20px;

  font-size: 12px;

  font-weight: 600;

  background: ${({ severity }) =>
    severity === "high"
      ? "#ef4444"
      : severity === "moderate"
      ? "#f59e0b"
      : "#22c55e"};

  color: white;
`;

export const EmptyText = styled.p`
  color: var(--text-secondary);

  font-size: 14px;

  line-height: 1.6;

  transition: 0.3s ease;
`;
