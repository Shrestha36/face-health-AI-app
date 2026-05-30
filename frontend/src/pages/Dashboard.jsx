import { useState, useEffect, useCallback } from "react";

import UploadPanel from "../components/UploadPanel";
import ResultsPanel from "../components/ResultsPanel";
import SidebarPanel from "../components/SidebarPanel";
import StatsRow from "../components/StatsRow";
import HistoryPanel from "../components/HistoryPanel";
import ChatButton from "../components/ChatButton";

import { getHistory, deleteScan } from "../api";

import {
  DashboardContainer,
  TopGrid,
  LeftSection,
  MiddleSection,
  RightSection,
} from "../styles/Dashboard.style";

function Dashboard() {
  const [results, setResults] = useState(null);
  const [history, setHistory] = useState([]);
  const [deleteError, setDeleteError] = useState(null);

  useEffect(() => {
    loadHistory();
  }, [results]); // ✅ keep this

  // Move loadHistory outside OR wrap in useCallback
  const loadHistory = useCallback(async () => {
    try {
      const response = await getHistory(1);
      setHistory(response || []);
    } catch (err) {
      console.log("History loading failed:", err);
    }
  }, []); // no dependencies — it never needs to change

  const handleDelete = async (scanId) => {
    try {
      setDeleteError(null);
      await deleteScan(scanId);
      await loadHistory();
    } catch (err) {
      setDeleteError("Failed to delete scan. Please try again.");
    }
  };

  return (
    <DashboardContainer>
      {/* Stats */}
      <StatsRow scanCount={history.length} results={results} />

      {/* Main Dashboard Grid */}
      <TopGrid>
        {/* Upload */}
        <LeftSection>
          <UploadPanel onResults={setResults} />
        </LeftSection>

        {/* AI Results */}
        <MiddleSection>
          <ResultsPanel results={results} />
        </MiddleSection>

        {/* Sidebar */}
        <RightSection>
          <SidebarPanel results={results} history={history} />
        </RightSection>
      </TopGrid>

      {/* History Section */}
      <HistoryPanel history={history} onDelete={handleDelete} />

      <ChatButton results={results} />
    </DashboardContainer>
  );
}

export default Dashboard;
