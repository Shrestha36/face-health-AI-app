import { FiEye, FiTrash2, FiShare2, FiFileText, FiClock } from "react-icons/fi";

import {
  Card,
  ImageWrapper,
  ScanImage,
  ScanOverlay,
  ConfidenceBadge,
  CardBody,
  ScanTitle,
  ScanDate,
  ConditionTag,
  SeverityTag,
  CardFooter,
  ActionButton,
  ViewButton,
} from "../styles/ScanHistoryCard.style";

function ScanHistoryCard({ scan, onView, onDelete, onShare, onGeneratePdf }) {
  const condition =
    scan?.top_condition?.condition?.replace(/_/g, " ") || "Unknown";

  const confidence = scan?.top_condition?.confidence || 0;

  // Extract just the filename safely from whatever path format is in the DB
  const imageUrl = scan.image_url || "/placeholder-face.jpg";

  return (
    <Card>
      <ImageWrapper>
        <ScanImage
          src={imageUrl}
          alt={`Scan ${scan.id}`}
          onLoad={() => console.log("loaded", imageUrl)}
          onError={() => console.log("failed", imageUrl)}
        />

        <ScanOverlay />

        <ConfidenceBadge>{confidence.toFixed(0)}%</ConfidenceBadge>
      </ImageWrapper>

      <CardBody>
        <ScanTitle>{condition}</ScanTitle>

        <ScanDate>
          <FiClock />
          {new Date(scan.scanned_at).toLocaleString()}
        </ScanDate>

        <ConditionTag>{condition}</ConditionTag>

        <SeverityTag severity={scan.severity}>{scan.severity}</SeverityTag>
      </CardBody>

      <CardFooter>
        <ViewButton onClick={() => onView(scan)}>
          <FiEye />
          Details
        </ViewButton>

        <ActionButton onClick={() => onGeneratePdf(scan)}>
          <FiFileText />
        </ActionButton>

        <ActionButton onClick={() => onShare(scan)}>
          <FiShare2 />
        </ActionButton>

        <ActionButton danger onClick={() => onDelete(scan.id)}>
          <FiTrash2 />
        </ActionButton>
      </CardFooter>
    </Card>
  );
}

export default ScanHistoryCard;
