import { useState, useEffect } from "react";

import { deleteAllScans } from "../api";

import {
  SettingsContainer,
  SettingsHeader,
  SettingsTitle,
  SettingsSubtitle,
  SettingsGrid,
  SettingsCard,
  SettingsCardTitle,
  SettingsRow,
  SettingsLabel,
  SettingsValue,
  ToggleSwitch,
  ToggleCircle,
  SaveButton,
  DangerZone,
  DangerTitle,
  DangerText,
  DangerButton,
} from "../styles/Settings.style.js";

function Settings() {
  const [offlineMode, setOfflineMode] = useState(true);

  const [darkMode, setDarkMode] = useState(true);

  const [autoSaveReports, setAutoSaveReports] = useState(true);

  const [notifications, setNotifications] = useState(false);

  const [savedMessage, setSavedMessage] = useState("");

  // ======================================================
  // LOAD SETTINGS
  // ======================================================

  useEffect(() => {
    const savedSettings = JSON.parse(localStorage.getItem("facescan-settings"));

    if (savedSettings) {
      setOfflineMode(savedSettings.offlineMode);

      setDarkMode(savedSettings.darkMode);

      setAutoSaveReports(savedSettings.autoSaveReports);

      setNotifications(savedSettings.notifications);

      // APPLY THEME
      if (savedSettings.darkMode) {
        document.body.classList.add("dark-mode");

        document.body.classList.remove("light-mode");
      } else {
        document.body.classList.remove("dark-mode");

        document.body.classList.add("light-mode");
      }
    } else {
      // DEFAULT DARK MODE
      document.body.classList.add("dark-mode");
    }
  }, []);

  // ======================================================
  // SAVE SETTINGS
  // ======================================================

  const handleSaveSettings = () => {
    const settings = {
      offlineMode,

      darkMode,

      autoSaveReports,

      notifications,
    };

    // SAVE TO LOCAL STORAGE
    localStorage.setItem("facescan-settings", JSON.stringify(settings));

    // APPLY THEME
    if (darkMode) {
      document.body.classList.add("dark-mode");

      document.body.classList.remove("light-mode");
    } else {
      document.body.classList.remove("dark-mode");

      document.body.classList.add("light-mode");
    }

    // SUCCESS MESSAGE
    setSavedMessage("Settings saved successfully!");

    setTimeout(() => {
      setSavedMessage("");
    }, 3000);
  };

  // ======================================================
  // DELETE ALL HISTORY
  // ======================================================

  const handleDeleteAll = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete all scan history?",
    );

    if (!confirmed) return;

    try {
      await deleteAllScans();

      alert("All scan history deleted successfully.");

      window.location.reload();
    } catch (err) {
      console.log(err);

      alert("Failed to delete scan history.");
    }
  };

  // ======================================================
  // UI
  // ======================================================

  return (
    <SettingsContainer>
      {/* ====================================== */}
      {/* HEADER */}
      {/* ====================================== */}

      <SettingsHeader>
        <SettingsTitle>Settings</SettingsTitle>

        <SettingsSubtitle>
          Manage your application preferences and AI settings.
        </SettingsSubtitle>
      </SettingsHeader>

      {/* ====================================== */}
      {/* SETTINGS GRID */}
      {/* ====================================== */}

      <SettingsGrid>
        {/* ====================================== */}
        {/* AI CONFIGURATION */}
        {/* ====================================== */}

        <SettingsCard>
          <SettingsCardTitle>AI Configuration</SettingsCardTitle>

          {/* AI MODEL */}
          <SettingsRow>
            <SettingsLabel>AI Model</SettingsLabel>

            <SettingsValue>MobileNetV2</SettingsValue>
          </SettingsRow>

          {/* ACCURACY */}
          <SettingsRow>
            <SettingsLabel>Detection Accuracy</SettingsLabel>

            <SettingsValue>High</SettingsValue>
          </SettingsRow>

          {/* OFFLINE MODE */}
          <SettingsRow>
            <SettingsLabel>Offline Mode</SettingsLabel>

            <ToggleSwitch
              active={offlineMode}
              onClick={() => setOfflineMode(!offlineMode)}
            >
              <ToggleCircle active={offlineMode} />
            </ToggleSwitch>
          </SettingsRow>
        </SettingsCard>

        {/* ====================================== */}
        {/* USER PREFERENCES */}
        {/* ====================================== */}

        <SettingsCard>
          <SettingsCardTitle>Preferences</SettingsCardTitle>

          {/* DARK MODE */}
          <SettingsRow>
            <SettingsLabel>Dark Mode</SettingsLabel>

            <ToggleSwitch
              active={darkMode}
              onClick={() => {
                const newValue = !darkMode;

                setDarkMode(newValue);

                if (newValue) {
                  document.body.classList.add("dark-mode");

                  document.body.classList.remove("light-mode");
                } else {
                  document.body.classList.remove("dark-mode");

                  document.body.classList.add("light-mode");
                }
              }}
            >
              <ToggleCircle active={darkMode} />
            </ToggleSwitch>
          </SettingsRow>

          {/* AUTO SAVE */}
          <SettingsRow>
            <SettingsLabel>Auto Save Reports</SettingsLabel>

            <ToggleSwitch
              active={autoSaveReports}
              onClick={() => setAutoSaveReports(!autoSaveReports)}
            >
              <ToggleCircle active={autoSaveReports} />
            </ToggleSwitch>
          </SettingsRow>

          {/* NOTIFICATIONS */}
          <SettingsRow>
            <SettingsLabel>Notifications</SettingsLabel>

            <ToggleSwitch
              active={notifications}
              onClick={() => setNotifications(!notifications)}
            >
              <ToggleCircle active={notifications} />
            </ToggleSwitch>
          </SettingsRow>
        </SettingsCard>
      </SettingsGrid>

      {/* ====================================== */}
      {/* SAVE BUTTON */}
      {/* ====================================== */}

      <SaveButton onClick={handleSaveSettings}>Save Settings</SaveButton>

      {/* SUCCESS MESSAGE */}
      {savedMessage && (
        <p
          style={{
            color: "#4ade80",
            marginTop: "16px",
            fontWeight: "600",
          }}
        >
          {savedMessage}
        </p>
      )}

      {/* ====================================== */}
      {/* DANGER ZONE */}
      {/* ====================================== */}

      <DangerZone>
        <DangerTitle>Danger Zone</DangerTitle>

        <DangerText>
          Deleting your scan history is permanent and cannot be undone.
        </DangerText>

        <DangerButton onClick={handleDeleteAll}>
          Delete All Scan History
        </DangerButton>
      </DangerZone>
    </SettingsContainer>
  );
}

export default Settings;
