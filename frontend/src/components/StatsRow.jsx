import {
  StatsContainer,
  StatCard,
  StatValue,
  StatLabel,
  StatSubText,
} from "../styles/StatsRow.style.js";

function StatsRow({ scanCount, results }) {
  const topCondition =
    results?.top_condition?.condition?.replace("_", " ") || "None";

  const confidence = results?.top_condition?.confidence || 0;

  const conditionCount = results?.predictions?.length || 0;

  return (
    <StatsContainer>
      {/* Total Scans */}
      <StatCard bgColor="var(--stats-card-1)">
        <StatValue>{scanCount}</StatValue>
        <StatLabel>Total scans</StatLabel>
        <StatSubText>AI face analyses completed</StatSubText>
      </StatCard>

      {/* Confidence */}
      <StatCard bgColor="var(--stats-card-2)">
        <StatValue>{confidence}%</StatValue>
        <StatLabel>Confidence</StatLabel>
        <StatSubText>Prediction certainty</StatSubText>
      </StatCard>

      {/* Top Condition */}
      <StatCard bgColor="var(--stats-card-3)">
        <StatValue>{topCondition}</StatValue>
        <StatLabel>Top condition</StatLabel>
        <StatSubText>Most detected condition</StatSubText>
      </StatCard>

      {/* Conditions Count */}
      <StatCard bgColor="var(--stats-card-4)">
        <StatValue>{conditionCount}</StatValue>
        <StatLabel>Conditions found</StatLabel>
        <StatSubText>AI identified categories</StatSubText>
      </StatCard>
    </StatsContainer>
  );
}

export default StatsRow;
