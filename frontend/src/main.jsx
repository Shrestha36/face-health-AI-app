import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import "./styles/globals.css";

const savedSettings = JSON.parse(localStorage.getItem("facescan-settings"));

// APPLY THEME
if (savedSettings && savedSettings.darkMode === false) {
  document.body.classList.add("light-mode");
} else {
  document.body.classList.add("dark-mode");
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
