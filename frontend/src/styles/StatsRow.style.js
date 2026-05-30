import styled from "styled-components";

export const StatsContainer = styled.div`
  display: grid;

  grid-template-columns: repeat(4, 1fr);

  gap: 24px;

  margin-bottom: 32px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  background: ${({ bgColor }) => bgColor || "var(--bg-card)"};

  border: 1px solid var(--border-color);

  border-radius: 24px;

  padding: 24px;

  display: flex;

  flex-direction: column;

  transition:
    background 0.3s ease,
    border 0.3s ease;
`;

export const StatValue = styled.h2`
  color: var(--text-primary);

  font-size: 36px;

  font-weight: 700;

  margin-bottom: 12px;

  text-transform: capitalize;

  transition: color 0.3s ease;
`;

export const StatLabel = styled.p`
  color: var(--text-primary);

  font-size: 16px;

  margin-bottom: 8px;

  transition: color 0.3s ease;
`;

export const StatSubText = styled.span`
  color: var(--text-secondary);

  font-size: 14px;

  transition: color 0.3s ease;
`;