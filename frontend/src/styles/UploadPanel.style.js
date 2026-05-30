import styled from "styled-components";

export const UploadContainer = styled.div`
  background: var(--bg-card);

  border: 1px solid var(--border-color);

  border-radius: 24px;

  padding: 24px;

  transition: 0.3s ease;
`;

export const PanelHeading = styled.h2`
  color: var(--text-primary);

  font-size: 24px;

  margin-bottom: 24px;

  transition: 0.3s ease;
`;

export const DropZone = styled.div`
  border: 2px dashed
    ${({ dragging }) =>
      dragging
        ? "var(--accent-blue)"
        : "var(--border-color)"};

  background: ${({ dragging }) =>
    dragging
      ? "rgba(37, 99, 235, 0.1)"
      : "var(--bg-primary)"};

  border-radius: 20px;

  min-height: 260px;

  display: flex;

  justify-content: center;

  align-items: center;

  cursor: pointer;

  transition: 0.3s ease;
`;

export const DropZoneContent = styled.div`
  text-align: center;
`;

export const DropZoneIcon = styled.div`
  font-size: 54px;

  margin-bottom: 14px;
`;

export const DropZoneText = styled.div`
  color: var(--text-primary);

  font-size: 18px;

  font-weight: 600;

  transition: 0.3s ease;
`;

export const DropZoneSubText = styled.div`
  color: var(--text-secondary);

  margin-top: 10px;

  font-size: 14px;

  transition: 0.3s ease;
`;

export const PreviewContainer = styled.div`
  width: 100%;

  padding: 20px;
`;

export const PreviewImage = styled.img`
  width: 100%;

  height: 300px;

  object-fit: cover;

  border-radius: 16px;

  border: 1px solid var(--border-color);
`;

export const PreviewFileName = styled.div`
  color: var(--text-secondary);

  margin-top: 12px;

  text-align: center;

  transition: 0.3s ease;
`;

export const HiddenInput = styled.input`
  display: none;
`;

export const ErrorMessage = styled.div`
  color: #ef4444;

  margin-top: 16px;

  font-size: 14px;
`;

export const AnalyzeButton = styled.button`
  width: 100%;

  margin-top: 24px;

  background: ${({ disabled }) =>
    disabled
      ? "#6b7280"
      : "var(--accent-blue)"};

  color: white;

  border: none;

  border-radius: 16px;

  padding: 16px;

  font-size: 16px;

  font-weight: 600;

  cursor: ${({ disabled }) =>
    disabled
      ? "not-allowed"
      : "pointer"};

  transition: 0.3s ease;

  &:hover {
    background: ${({ disabled }) =>
      disabled
        ? "#6b7280"
        : "var(--accent-blue-hover)"};
  }
`;

export const ModeSelectorRow = styled.div`
  display: flex;

  gap: 16px;

  margin-top: 24px;
`;

export const ModeButton = styled.button`
  flex: 1;

  background: ${({ active }) =>
    active
      ? "var(--accent-blue)"
      : "var(--bg-primary)"};

  color: ${({ active }) =>
    active
      ? "#ffffff"
      : "var(--text-primary)"};

  border: 1px solid var(--border-color);

  border-radius: 16px;

  padding: 14px;

  display: flex;

  align-items: center;

  justify-content: center;

  gap: 10px;

  cursor: pointer;

  transition: 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

export const ModeIcon = styled.span`
  font-size: 18px;
`;