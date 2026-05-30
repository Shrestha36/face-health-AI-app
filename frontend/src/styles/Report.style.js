import styled from "styled-components";

export const ReportsContainer = styled.div`
  width: 100%;

  color: var(--text-primary);

  transition: 0.3s ease;
`;

export const ReportsHeader = styled.div`
  margin-bottom: 32px;
`;

export const ReportsTitle = styled.h1`
  color: var(--text-primary);

  font-size: 40px;

  font-weight: 700;

  transition: 0.3s ease;
`;

export const ReportsSubtitle = styled.p`
  color: var(--text-secondary);

  margin-top: 10px;

  font-size: 16px;

  transition: 0.3s ease;
`;

export const ReportsGrid = styled.div`
  display: grid;

  grid-template-columns: repeat(3, 1fr);

  gap: 24px;

  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
  }
`;

export const ReportCard = styled.div`
  background: var(--bg-card);

  border: 1px solid var(--border-color);

  border-radius: 24px;

  padding: 24px;

  transition: 0.3s ease;
`;

export const ReportCardTitle = styled.h3`
  color: var(--text-secondary);

  font-size: 18px;

  margin-bottom: 20px;

  transition: 0.3s ease;
`;

export const ReportCardValue = styled.div`
  color: var(--text-primary);

  font-size: 42px;

  font-weight: 700;

  transition: 0.3s ease;
`;

export const ReportCardSubtext = styled.p`
  color: var(--text-secondary);

  margin-top: 12px;

  font-size: 14px;

  transition: 0.3s ease;
`;

export const ActivityChartContainer = styled.div`
  height: 220px;

  display: flex;

  align-items: flex-end;

  justify-content: space-between;

  gap: 16px;

  margin-top: 30px;

  overflow: hidden;
`;

export const ActivityBar = styled.div`
  flex: 1;

  height: ${({ height }) => height || 20}%;

  min-height: 30px;

  background: linear-gradient(
    180deg,
    var(--accent-blue),
    #60a5fa
  );

  border-radius: 16px 16px 0 0;

  transition: 0.3s ease;

  &:hover {
    opacity: 0.85;

    transform: translateY(-4px);
  }
`;

export const ActivityLabelsRow = styled.div`
  display: flex;

  justify-content: space-between;

  margin-top: 16px;
`;

export const ActivityLabel = styled.span`
  color: var(--text-secondary);

  font-size: 14px;

  transition: 0.3s ease;
`;

export const ExportSection = styled.div`
  background: var(--bg-card);

  border: 1px solid var(--border-color);

  border-radius: 24px;

  padding: 32px;

  margin-top: 32px;

  transition: 0.3s ease;
`;

export const ExportTitle = styled.h2`
  color: var(--text-primary);

  font-size: 28px;

  transition: 0.3s ease;
`;

export const ExportDescription = styled.p`
  color: var(--text-secondary);

  margin-top: 12px;

  margin-bottom: 24px;

  transition: 0.3s ease;
`;

export const ExportButtonGroup = styled.div`
  display: flex;

  gap: 20px;

  @media (max-width: 700px) {
    flex-direction: column;
  }
`;

export const ExportButton = styled.button`
  background: var(--accent-blue);

  color: white;

  border: none;

  padding: 16px 24px;

  border-radius: 16px;

  font-size: 15px;

  font-weight: 600;

  cursor: pointer;

  transition: 0.3s ease;

  &:hover {
    background: var(--accent-blue-hover);

    transform: translateY(-2px);
  }
`;