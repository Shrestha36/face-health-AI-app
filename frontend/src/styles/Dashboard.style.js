import styled from "styled-components";

export const DashboardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;

  background: var(--bg-primary);

  min-height: 100vh;

  transition: 0.3s ease;
`;

export const TopGrid = styled.div`
  display: grid;

  grid-template-columns: 1.1fr 1fr 0.8fr;

  gap: 24px;

  align-items: stretch;

  transition: 0.3s ease;

  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;

export const LeftSection = styled.div`
  height: 100%;

  background: var(--bg-card);

  border-radius: 24px;

  border: 1px solid var(--border-color);

  transition: 0.3s ease;
`;

export const MiddleSection = styled.div`
  height: 100%;

  background: var(--bg-card);

  border-radius: 24px;

  border: 1px solid var(--border-color);

  transition: 0.3s ease;
`;

export const RightSection = styled.div`
  height: 100%;

  background: var(--bg-card);

  border-radius: 24px;

  border: 1px solid var(--border-color);

  transition: 0.3s ease;
`;