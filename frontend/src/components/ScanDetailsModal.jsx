import { FiX } from "react-icons/fi";

import {
  ModalOverlay,
  ModalContent,
  CloseButton,
  SummaryHeader,
  SummaryInfo,
  ConditionBadge,
  ConfidenceText,
  MetaText,
  SectionTitle,
  BreakdownGrid,
  ProgressContainer,
  ProgressHeader,
  ProgressTrack,
  ProgressFill,
  RecommendationGrid,
  RecommendationCard,
} from "../styles/ScanDetailsModal.style";

function ScanDetailsModal({ scan, onClose }) {
  if (!scan) return null;

  const topCondition =
    scan?.top_condition?.condition?.replace(
      /_/g,
      " "
    ) || "Unknown";

  const confidence =
    scan?.top_condition?.confidence || 0;

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent
        onClick={(e) =>
          e.stopPropagation()
        }
      >
        <CloseButton onClick={onClose}>
          <FiX />
        </CloseButton>

        {/* SUMMARY */}

        <SummaryHeader>

          <img
            src={`http://localhost:5000/${scan.image_path}`}
            alt={`Scan ${scan.id}`}
          />

          <SummaryInfo>

            <ConditionBadge
              severity={scan.severity}
            >
              {topCondition}
            </ConditionBadge>

            <ConfidenceText>
              {confidence.toFixed(2)}%
            </ConfidenceText>

            <MetaText>
              Scan #{scan.id}
            </MetaText>

            <MetaText>
              Severity:
              {" "}
              {scan.severity}
            </MetaText>

            <MetaText>
              {new Date(
                scan.scanned_at
              ).toLocaleString()}
            </MetaText>

          </SummaryInfo>

        </SummaryHeader>

        {/* CONDITION BREAKDOWN */}

        <SectionTitle>
          Condition Breakdown
        </SectionTitle>

        <BreakdownGrid>

          {scan.predictions?.length > 0 ? (
            scan.predictions.map(
              (prediction) => (
                <ProgressContainer
                  key={
                    prediction.condition
                  }
                >
                  <ProgressHeader>
                    <span>
                      {prediction.condition.replace(
                        /_/g,
                        " "
                      )}
                    </span>

                    <span>
                      {prediction.confidence.toFixed(
                        2
                      )}
                      %
                    </span>
                  </ProgressHeader>

                  <ProgressTrack>
                    <ProgressFill
                      width={
                        prediction.confidence
                      }
                    />
                  </ProgressTrack>
                </ProgressContainer>
              )
            )
          ) : (
            <MetaText>
              No prediction data
              available
            </MetaText>
          )}

        </BreakdownGrid>

        {/* RECOMMENDATIONS */}

        <SectionTitle>
          Recommendations
        </SectionTitle>

        <RecommendationGrid>

          {scan.recommendations?.length >
          0 ? (
            scan.recommendations.map(
              (
                recommendation,
                index
              ) => (
                <RecommendationCard
                  key={index}
                >
                  ✓ {recommendation}
                </RecommendationCard>
              )
            )
          ) : (
            <MetaText>
              No recommendations
              available
            </MetaText>
          )}

        </RecommendationGrid>

      </ModalContent>
    </ModalOverlay>
  );
}

export default ScanDetailsModal;