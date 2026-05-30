import { useState, useRef } from "react";
import { analyzeImage } from "../api";

import {
  UploadContainer,
  PanelHeading,
  DropZone,
  DropZoneContent,
  DropZoneIcon,
  DropZoneText,
  DropZoneSubText,
  PreviewContainer,
  PreviewImage,
  PreviewFileName,
  HiddenInput,
  ErrorMessage,
  AnalyzeButton,
  ModeSelectorRow,
  ModeButton,
  ModeIcon
} from "../styles/UploadPanel.style"


function UploadPanel({ onResults }) {

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [mode, setMode] = useState("photo");

  const fileInputRef = useRef();

  const handleFile = (file) => {

    if (!file || !file.type.startsWith("image/")) {
      setError("Please select a valid JPG or PNG image.");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setError(null);
  };

  const handleDrop = (event) => {
    event.preventDefault();

    setDragging(false);

    const droppedFile = event.dataTransfer.files[0];

    handleFile(droppedFile);
  };

  const handleAnalyze = async () => {

    if (!image) {
      setError("Please upload a face image first.");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const data = await analyzeImage(image);

      onResults(data);

    } catch (err) {

      setError(
        "Analysis failed. Make sure Flask server is running on port 5000."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <UploadContainer>

      <PanelHeading>
        Upload Face Image
      </PanelHeading>

      <DropZone
        dragging={dragging}
        onClick={() => fileInputRef.current.click()}
        onDrop={handleDrop}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
      >

        {preview ? (
          <PreviewContainer>

            <PreviewImage
              src={preview}
              alt="Preview"
            />

            <PreviewFileName>
              {image?.name}
            </PreviewFileName>

          </PreviewContainer>
        ) : (
          <DropZoneContent>

            <DropZoneIcon>
              📷
            </DropZoneIcon>

            <DropZoneText>
              Drop face image here
            </DropZoneText>

            <DropZoneSubText>
              Click or drag image · JPG / PNG · Max 10MB
            </DropZoneSubText>

          </DropZoneContent>
        )}

      </DropZone>

      <HiddenInput
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={(event) =>
          handleFile(event.target.files[0])
        }
      />

      {error && (
        <ErrorMessage>
          {error}
        </ErrorMessage>
      )}

      <AnalyzeButton
        disabled={!image || loading}
        onClick={handleAnalyze}
      >

        {loading
          ? "Analyzing..."
          : "Analyze Face"}

      </AnalyzeButton>

      <ModeSelectorRow>

        <ModeButton
          active={mode === "photo"}
          onClick={() => setMode("photo")}
        >

          <ModeIcon>
            📷
          </ModeIcon>

          Photo

        </ModeButton>

        <ModeButton
          active={mode === "webcam"}
          onClick={() => setMode("webcam")}
        >

          <ModeIcon>
            🎥
          </ModeIcon>

          Webcam

        </ModeButton>

      </ModeSelectorRow>

    </UploadContainer>
  );
}

export default UploadPanel;