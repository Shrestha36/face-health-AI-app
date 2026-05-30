import {
  SidebarContainer,
  PanelCard,
  PanelTitle,
  RecommendationList,
  RecommendationItem,
  TrendChartContainer,
  TrendBar,
  TrendLabelRow,
  TrendLabel,
  ExportButton,
  ExportButtonGroup,
  EmptyText,
} from "../styles/SidebarPanel.style";

function SidebarPanel({ results, history }) {
  console.log(results);
  const recommendations = results?.recommendations || [];

  const trendData = [
    { day: "Mon", value: 40 },
    { day: "Tue", value: 60 },
    { day: "Wed", value: 50 },
    { day: "Thu", value: 75 },
    { day: "Fri", value: 65 },
    { day: "Today", value: 55 },
  ];

  return (
    <SidebarContainer>
      {/* Recommendations */}
      <PanelCard>
        <PanelTitle>Recommendations</PanelTitle>

        {recommendations.length > 0 ? (
          <RecommendationList>
            {recommendations.map((item, index) => (
              <RecommendationItem key={index}>{item}</RecommendationItem>
            ))}
          </RecommendationList>
        ) : (
          <EmptyText>
            Upload and analyze an image to get AI recommendations
          </EmptyText>
        )}
      </PanelCard>

      {/* Trend */}
      <PanelCard>
        <PanelTitle>Skin Health Trend</PanelTitle>

        <TrendChartContainer>
          {trendData.map((item) => (
            <TrendBar key={item.day} height={item.value} />
          ))}
        </TrendChartContainer>

        <TrendLabelRow>
          {trendData.map((item) => (
            <TrendLabel key={item.day}>{item.day}</TrendLabel>
          ))}
        </TrendLabelRow>
      </PanelCard>

      {/* Export */}
      <PanelCard>
        <PanelTitle>Export</PanelTitle>

        <ExportButtonGroup>
          <ExportButton>Download PDF Report</ExportButton>

          <ExportButton>Export CSV History</ExportButton>
        </ExportButtonGroup>
      </PanelCard>
    </SidebarContainer>
  );
}

export default SidebarPanel;
