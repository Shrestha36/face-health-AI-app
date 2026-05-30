import styled from "styled-components";

export const ResultsContainer = styled.div`
  background: var(--bg-card);

  border: 1px solid var(--border-color);

  border-radius: 24px;

  padding: 24px;

  transition: 0.3s ease;
`;

export const EmptyStateContainer = styled.div`
  background: var(--bg-card);

  border: 1px solid var(--border-color);

  border-radius: 24px;

  padding: 40px;

  display: flex;

  justify-content: center;

  align-items: center;

  color: var(--text-secondary);

  transition: 0.3s ease;
`;

export const TopResultCard = styled.div`
  background: linear-gradient(
    135deg,
    var(--accent-blue),
    #1d4ed8
  );

  border-radius: 20px;

  padding: 24px;

  display: flex;

  justify-content: space-between;

  align-items: center;

  margin-bottom: 32px;

  transition: 0.3s ease;
`;

export const TopResultContent = styled.div``;

export const TopResultLabel = styled.div`
  font-size: 14px;

  color: #dbeafe;
`;

export const TopConditionName = styled.h2`
  font-size: 36px;

  margin-top: 8px;

  color: white;
`;

export const ConfidencePercentage = styled.div`
  font-size: 52px;

  font-weight: 700;

  color: white;
`;

export const SectionTitle = styled.h3`
  margin-bottom: 20px;

  font-size: 24px;

  color: var(--text-primary);

  transition: 0.3s ease;
`;

export const ConditionRow = styled.div`
  margin-bottom: 24px;
`;

export const ConditionHeader = styled.div`
  display: flex;

  justify-content: space-between;

  margin-bottom: 8px;
`;

export const ConditionName = styled.div`
  font-size: 18px;

  color: var(--text-primary);

  transition: 0.3s ease;
`;

export const ConditionScore = styled.div`
  color: var(--accent-blue);

  font-weight: 600;
`;

export const ProgressTrack = styled.div`
  height: 10px;

  background: var(--border-color);

  border-radius: 999px;

  overflow: hidden;

  transition: 0.3s ease;
`;

export const ProgressFill = styled.div`
  height: 100%;

  width: ${({ width }) => width}%;

  background: linear-gradient(
    90deg,
    var(--accent-blue),
    #60a5fa
  );

  border-radius: 999px;

  transition: width 0.5s ease;
`;