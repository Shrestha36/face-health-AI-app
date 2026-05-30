import styled from "styled-components";

export const AppContainer = styled.div`
  min-height: 100vh;

  padding: 24px;

  background: var(--bg-primary);

  color: var(--text-primary);

  transition: 0.3s ease;
`;

export const Navbar = styled.nav`
  background: var(--bg-card);

  border: 1px solid var(--border-color);

  border-radius: 24px;

  padding: 20px 28px;

  display: flex;

  justify-content: space-between;

  align-items: center;

  margin-bottom: 28px;

  transition: 0.3s ease;

  @media (max-width: 900px) {
    flex-direction: column;

    gap: 20px;
  }
`;

export const LogoText = styled.h1`
  color: var(--text-primary);

  font-size: 30px;

  font-weight: 700;

  transition: 0.3s ease;
`;

export const NavigationGroup = styled.div`
  display: flex;

  gap: 16px;

  flex-wrap: wrap;
`;

export const NavigationButton = styled.button`
  background: ${({ active }) =>
    active
      ? "var(--accent-blue)"
      : "var(--bg-primary)"};

  color: ${({ active }) =>
    active
      ? "#ffffff"
      : "var(--text-primary)"};

  border: 1px solid
    ${({ active }) =>
      active
        ? "var(--accent-blue)"
        : "var(--border-color)"};

  padding: 12px 20px;

  border-radius: 14px;

  font-size: 15px;

  font-weight: 600;

  cursor: pointer;

  transition: 0.3s ease;

  &:hover {
    background: var(--accent-blue);

    color: white;

    transform: translateY(-2px);
  }
`;

export const MainContent = styled.main`
  width: 100%;

  transition: 0.3s ease;
`;