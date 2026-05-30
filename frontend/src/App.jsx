import { useState } from "react";

import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

import {
  AppContainer,
  Navbar,
  LogoText,
  NavigationGroup,
  NavigationButton,
  MainContent
} from "./App.styles";

function App() {

  const [page, setPage] = useState("dashboard");

  const scrollToHistory = () => {

    setPage("dashboard");

    setTimeout(() => {

      document
        .getElementById("history-section")
        ?.scrollIntoView({
          behavior: "smooth",
        });

    }, 100);
  };

  return (

    <AppContainer>

      <Navbar>

        <LogoText>
          FaceScan AI
        </LogoText>

        <NavigationGroup>

          <NavigationButton
            active={page === "dashboard"}
            onClick={() => setPage("dashboard")}
          >
            Dashboard
          </NavigationButton>

          <NavigationButton
            onClick={scrollToHistory}
          >
            History
          </NavigationButton>

          <NavigationButton
            active={page === "reports"}
            onClick={() => setPage("reports")}
          >
            Reports
          </NavigationButton>

          <NavigationButton
            active={page === "settings"}
            onClick={() => setPage("settings")}
          >
            Settings
          </NavigationButton>

        </NavigationGroup>

      </Navbar>

      <MainContent>

        {page === "dashboard" && <Dashboard />}

        {page === "reports" && <Reports />}

        {page === "settings" && <Settings />}

      </MainContent>

    </AppContainer>
  );
}

export default App;