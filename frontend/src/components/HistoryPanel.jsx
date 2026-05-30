import { useState } from "react";
import jsPDF from "jspdf";

import ScanHistoryCard from "./ScanHistoryCard";
import ScanDetailsModal from "./ScanDetailsModal";

import {
  HistoryContainer,
  HistoryHeader,
  HistoryTitle,
  HistoryScrollContainer,
  EmptyState,
  FilterBar,
} from "../styles/HistoryPanel.style";

function HistoryPanel({ history = [], onDelete }) {
  const [selectedScan, setSelectedScan] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [sortBy, setSortBy] = useState("latest");

  const generatePdf = (scan) => {
    const pdf = new jsPDF();

    pdf.setFontSize(20);
    pdf.text("FaceScan AI Report", 20, 20);

    pdf.setFontSize(12);

    pdf.text(`Scan ID: ${scan.id}`, 20, 40);

    pdf.text(`Date: ${new Date(scan.scanned_at).toLocaleString()}`, 20, 50);

    if (scan.top_condition) {
      pdf.text(`Condition: ${scan.top_condition.condition}`, 20, 65);

      pdf.text(`Confidence: ${scan.top_condition.confidence}%`, 20, 75);
    }

    pdf.text(`Severity: ${scan.severity || "N/A"}`, 20, 90);

    let y = 110;

    if (scan.recommendations?.length) {
      pdf.text("Recommendations:", 20, y);

      y += 10;

      scan.recommendations.forEach((item) => {
        pdf.text(`• ${item}`, 25, y);
        y += 10;
      });
    }

    pdf.save(`scan-${scan.id}.pdf`);
  };

  const shareScan = async (scan) => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `FaceScan Report #${scan.id}`,
          text: `View my FaceScan AI report`,
        });
      } else {
        await navigator.clipboard.writeText(`FaceScan Report #${scan.id}`);

        alert("Copied to clipboard");
      }
    } catch (error) {
      console.error(error);
    }
  };
  const filteredHistory = history.filter((scan) => {
    const matchesSearch =
      !search ||
      scan?.top_condition?.condition
        ?.toLowerCase()
        .includes(search.toLowerCase());

    const matchesDate =
      !selectedDate ||
      new Date(scan.scanned_at).toISOString().split("T")[0] === selectedDate;

    return matchesSearch && matchesDate;
  });

  const sortedHistory = [...filteredHistory].sort((a, b) => {
    if (sortBy === "latest") {
      return new Date(b.scanned_at) - new Date(a.scanned_at);
    }

    if (sortBy === "oldest") {
      return new Date(a.scanned_at) - new Date(b.scanned_at);
    }

    if (sortBy === "confidence") {
      return (
        (b?.top_condition?.confidence || 0) -
        (a?.top_condition?.confidence || 0)
      );
    }

    return 0;
  });

  return (
    <HistoryContainer id="history-section">
      <HistoryHeader>
        <HistoryTitle>Scan History</HistoryTitle>
      </HistoryHeader>
      <FilterBar>
        <input
          type="text"
          placeholder="Search condition..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="latest">Latest First</option>

          <option value="oldest">Oldest First</option>

          <option value="confidence">Highest Confidence</option>
        </select>
      </FilterBar>

      <HistoryScrollContainer>
        {history.length > 0 ? (
          sortedHistory.map((scan) => (
            <ScanHistoryCard
              key={scan.id}
              scan={scan}
              onView={setSelectedScan}
              onDelete={onDelete}
              onShare={shareScan}
              onGeneratePdf={generatePdf}
            />
          ))
        ) : (
          <EmptyState>No scan history available</EmptyState>
        )}
      </HistoryScrollContainer>

      <ScanDetailsModal
        scan={selectedScan}
        onClose={() => setSelectedScan(null)}
      />
    </HistoryContainer>
  );
}

export default HistoryPanel;
