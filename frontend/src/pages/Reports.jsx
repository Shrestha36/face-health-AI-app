import { useState, useEffect } from "react";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import { getHistory } from "../api";

import {
  ReportsContainer,
  ReportsHeader,
  ReportsTitle,
  ReportsSubtitle,
  ReportsGrid,
  ReportCard,
  ReportCardTitle,
  ReportCardValue,
  ReportCardSubtext,
  ExportSection,
  ExportTitle,
  ExportDescription,
  ExportButtonGroup,
  ExportButton,
  ActivityChartContainer,
  ActivityBar,
  ActivityLabelsRow,
  ActivityLabel
} from "../styles/Report.style.js";

function Reports() {

  // ======================================================
  // STATE
  // ======================================================

  const [history, setHistory] = useState([]);

  const [startDate, setStartDate] = useState("");

  const [endDate, setEndDate] = useState("");

  // ======================================================
  // LOAD HISTORY
  // ======================================================

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {

    try {

      const response = await getHistory(1);

      setHistory(response || []);

    } catch (err) {

      console.log(err);

    }
  };

  // ======================================================
  // FILTERED HISTORY
  // ======================================================

  const filteredHistory = history.filter((scan) => {

    if (!startDate || !endDate) {
      return true;
    }

    const scanDate = new Date(scan.scanned_at);

    return (
      scanDate >= new Date(startDate) &&
      scanDate <= new Date(endDate)
    );
  });

  // ======================================================
  // DYNAMIC STATS
  // ======================================================

  const totalScans = filteredHistory.length;

  // Fake calculation for now
  const averageConfidence = "87%";

  // Fake most detected
  const mostDetected = "Acne";

  // ======================================================
  // DYNAMIC WEEKLY CHART
  // ======================================================

  const activityMap = {};

  filteredHistory.forEach((scan) => {

    const day = new Date(
      scan.scanned_at
    ).toLocaleDateString("en-US", {
      weekday: "short"
    });

    activityMap[day] =
      (activityMap[day] || 0) + 1;
  });

  const weeklyData = Object.keys(activityMap).map(
    (day) => ({
      day,
      value: activityMap[day] * 20
    })
  );

  // ======================================================
  // DOWNLOAD PDF
  // ======================================================

  const downloadPDF = () => {

    const doc = new jsPDF();

    doc.setFontSize(20);

    doc.text(
      "FaceScan AI Health Report",
      20,
      20
    );

    doc.setFontSize(12);

    doc.text(
      "Generated Report Summary",
      20,
      35
    );

    autoTable(doc, {
      startY: 50,

      head: [["Metric", "Value"]],

      body: [
        ["Total Scans", totalScans],
        ["Most Detected", mostDetected],
        ["Average Confidence", averageConfidence],
      ],
    });

    // Scan history table
    autoTable(doc, {

      startY: 100,

      head: [[
        "Scan ID",
        "Date"
      ]],

      body: filteredHistory.map((scan) => ([
        scan.id,
        new Date(
          scan.scanned_at
        ).toLocaleString()
      ]))
    });

    doc.save("facescan-report.pdf");
  };

  // ======================================================
  // EXPORT CSV
  // ======================================================

  const exportCSV = () => {

    const csvRows = [

      ["Scan ID", "Date"],

      ...filteredHistory.map((scan) => ([
        scan.id,
        new Date(
          scan.scanned_at
        ).toLocaleString()
      ]))
    ];

    const csvContent = csvRows
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob(
      [csvContent],
      {
        type: "text/csv;charset=utf-8;"
      }
    );

    const link = document.createElement("a");

    const url = URL.createObjectURL(blob);

    link.setAttribute("href", url);

    link.setAttribute(
      "download",
      "facescan-history.csv"
    );

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
  };

  // ======================================================
  // UI
  // ======================================================

  return (

    <ReportsContainer>

      {/* ====================================== */}
      {/* HEADER */}
      {/* ====================================== */}

      <ReportsHeader>

        <ReportsTitle>
          Health Reports
        </ReportsTitle>

        <ReportsSubtitle>
          Monitor your skin health trends and export reports.
        </ReportsSubtitle>

      </ReportsHeader>

      {/* ====================================== */}
      {/* DATE FILTER */}
      {/* ====================================== */}

      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "24px"
        }}
      >

        <input
          type="date"
          value={startDate}
          onChange={(e) =>
            setStartDate(e.target.value)
          }
        />

        <input
          type="date"
          value={endDate}
          onChange={(e) =>
            setEndDate(e.target.value)
          }
        />

      </div>

      {/* ====================================== */}
      {/* STATS */}
      {/* ====================================== */}

      <ReportsGrid>

        {/* Total Scans */}
        <ReportCard>

          <ReportCardTitle>
            Total Scans
          </ReportCardTitle>

          <ReportCardValue>
            {totalScans}
          </ReportCardValue>

          <ReportCardSubtext>
            Completed AI analyses
          </ReportCardSubtext>

        </ReportCard>

        {/* Most Detected */}
        <ReportCard>

          <ReportCardTitle>
            Most Detected
          </ReportCardTitle>

          <ReportCardValue>
            {mostDetected}
          </ReportCardValue>

          <ReportCardSubtext>
            Based on previous scans
          </ReportCardSubtext>

        </ReportCard>

        {/* Average Confidence */}
        <ReportCard>

          <ReportCardTitle>
            Average Confidence
          </ReportCardTitle>

          <ReportCardValue>
            {averageConfidence}
          </ReportCardValue>

          <ReportCardSubtext>
            AI prediction certainty
          </ReportCardSubtext>

        </ReportCard>

      </ReportsGrid>

      {/* ====================================== */}
      {/* DYNAMIC CHART */}
      {/* ====================================== */}

      <ReportCard style={{ marginTop: "24px" }}>

        <ReportCardTitle>
          Weekly Skin Health Activity
        </ReportCardTitle>

        <ActivityChartContainer>

          {weeklyData.map((item) => (

            <ActivityBar
              key={item.day}
              height={item.value}
            />

          ))}

        </ActivityChartContainer>

        <ActivityLabelsRow>

          {weeklyData.map((item) => (

            <ActivityLabel key={item.day}>
              {item.day}
            </ActivityLabel>

          ))}

        </ActivityLabelsRow>

      </ReportCard>

      {/* ====================================== */}
      {/* EXPORT */}
      {/* ====================================== */}

      <ExportSection>

        <ExportTitle>
          Export Reports
        </ExportTitle>

        <ExportDescription>
          Download reports for doctor consultation or personal tracking.
        </ExportDescription>

        <ExportButtonGroup>

          {/* PDF */}
          <ExportButton
            onClick={downloadPDF}
          >
            Download PDF Report
          </ExportButton>

          {/* CSV */}
          <ExportButton
            onClick={exportCSV}
          >
            Export CSV History
          </ExportButton>

        </ExportButtonGroup>

      </ExportSection>

    </ReportsContainer>
  );
}

export default Reports;