import styled from "styled-components";

export const HistoryContainer = styled.section`
  margin-top: 40px;
`;

export const HistoryHeader = styled.div`
  display: flex;

  justify-content: space-between;

  align-items: center;

  margin-bottom: 24px;
`;

export const HistoryTitle = styled.h2`
  color: var(--text-primary);

  font-size: 28px;

  font-weight: 700;
`;

export const HistoryScrollContainer = styled.div`
  display: flex;

  gap: 20px;

  overflow-x: auto;

  overflow-y: hidden;

  padding-bottom: 12px;

  scroll-behavior: smooth;

  &::-webkit-scrollbar {
    height: 10px;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--border-color);
    border-radius: 999px;
  }
`;

export const EmptyState = styled.div`
  padding: 60px;

  text-align: center;

  border-radius: 24px;

  background: var(--bg-card);

  border: 1px solid var(--border-color);

  color: var(--text-secondary);
`;
export const FilterBar = styled.div`
  display: flex;

  gap: 12px;

  margin-bottom: 24px;

  flex-wrap: wrap;

  input,
  select {
    padding: 10px 14px;

    border-radius: 12px;

    border: 1px solid
      var(--border-color);

    background: var(--bg-card);

    color: var(--text-primary);
  }
`;