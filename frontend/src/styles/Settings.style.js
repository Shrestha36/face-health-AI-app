import styled from "styled-components";

export const SettingsContainer = styled.div`
  width: 100%;

  color: var(--text-primary);

  transition: 0.3s ease;
`;

export const SettingsHeader = styled.div`
  margin-bottom: 32px;
`;

export const SettingsTitle = styled.h1`
  color: var(--text-primary);

  font-size: 40px;

  font-weight: 700;

  transition: 0.3s ease;
`;

export const SettingsSubtitle = styled.p`
  color: var(--text-secondary);

  margin-top: 10px;

  font-size: 16px;

  transition: 0.3s ease;
`;

export const SettingsGrid = styled.div`
  display: grid;

  grid-template-columns: repeat(2, 1fr);

  gap: 24px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const SettingsCard = styled.div`
  background: var(--bg-card);

  border: 1px solid var(--border-color);

  border-radius: 24px;

  padding: 24px;

  transition: 0.3s ease;
`;

export const SettingsCardTitle = styled.h2`
  color: var(--text-primary);

  font-size: 24px;

  margin-bottom: 24px;

  transition: 0.3s ease;
`;

export const SettingsRow = styled.div`
  display: flex;

  justify-content: space-between;

  align-items: center;

  padding: 16px 0;

  border-bottom: 1px solid var(--border-color);

  transition: 0.3s ease;

  &:last-child {
    border-bottom: none;
  }
`;

export const SettingsLabel = styled.div`
  color: var(--text-secondary);

  font-size: 16px;

  transition: 0.3s ease;
`;

export const SettingsValue = styled.div`
  color: var(--text-primary);

  font-weight: 600;

  transition: 0.3s ease;
`;

export const ToggleCircle = styled.div`
  width: 24px;

  height: 24px;

  border-radius: 50%;

  background: white;

  transition: 0.3s ease;

  transform: ${({ active }) =>
    active
      ? "translateX(28px)"
      : "translateX(0px)"};
`;

export const SaveButton = styled.button`
  background: var(--accent-blue);

  color: white;

  border: none;

  padding: 16px 24px;

  border-radius: 16px;

  margin-top: 32px;

  font-size: 16px;

  font-weight: 600;

  cursor: pointer;

  transition: 0.3s ease;

  &:hover {
    background: var(--accent-blue-hover);
  }
`;

export const DangerZone = styled.div`
  background: rgba(220, 38, 38, 0.12);

  border: 1px solid rgba(220, 38, 38, 0.4);

  border-radius: 24px;

  padding: 24px;

  margin-top: 40px;

  transition: 0.3s ease;
`;

export const DangerTitle = styled.h3`
  color: #f87171;

  font-size: 24px;

  margin-bottom: 12px;
`;

export const DangerText = styled.p`
  color: var(--text-secondary);

  margin-bottom: 24px;

  transition: 0.3s ease;
`;

export const DangerButton = styled.button`
  background: #dc2626;

  color: white;

  border: none;

  padding: 14px 22px;

  border-radius: 14px;

  font-size: 15px;

  font-weight: 600;

  cursor: pointer;

  transition: 0.3s ease;

  &:hover {
    background: #b91c1c;
  }
`;

export const ToggleSwitch = styled.div`
  width: 60px;

  height: 32px;

  border-radius: 999px;

  background: ${({ active }) =>
    active
      ? "var(--accent-blue)"
      : "#374151"};

  position: relative;

  cursor: pointer;

  transition: 0.3s ease;

  display: flex;

  align-items: center;

  padding: 4px;
`;