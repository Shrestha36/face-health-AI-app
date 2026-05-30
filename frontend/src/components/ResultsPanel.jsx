import {
  ResultsContainer,
  EmptyStateContainer,
  TopResultCard,
  TopResultContent,
  TopResultLabel,
  TopConditionName,
  ConfidencePercentage,
  SectionTitle,
  ConditionRow,
  ConditionHeader,
  ConditionName,
  ConditionScore,
  ProgressTrack,
  ProgressFill
} from "../styles/Result.style.js";

function ResultsPanel({ results }) {
  if (!results) {
    return (
      <EmptyStateContainer>
        Upload a photo and analyze to see results
      </EmptyStateContainer>
    );
  }

  const topCondition = results.top_condition;
  const predictions = results.predictions;

  return (
    <ResultsContainer>
      <TopResultCard>
        <TopResultContent>
          <TopResultLabel>
            Top condition detected
          </TopResultLabel>

          <TopConditionName>
            {topCondition.condition.replace("_", " ")}
          </TopConditionName>
        </TopResultContent>

        <ConfidencePercentage>
          {topCondition.confidence}%
        </ConfidencePercentage>
      </TopResultCard>

      <SectionTitle>
        Condition Breakdown
      </SectionTitle>

      {predictions.map((item) => (
        <ConditionRow key={item.condition}>
          <ConditionHeader>
            <ConditionName>
              {item.condition.replace("_", " ")}
            </ConditionName>

            <ConditionScore>
              {item.confidence}%
            </ConditionScore>
          </ConditionHeader>

          <ProgressTrack>
            <ProgressFill width={item.confidence} />
          </ProgressTrack>
        </ConditionRow>
      ))}
    </ResultsContainer>
  );
}

export default ResultsPanel;