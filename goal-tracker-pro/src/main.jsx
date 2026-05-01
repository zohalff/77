import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { GoalProvider } from "./context/GoalContext";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <GoalProvider>
          <App />
        </GoalProvider>
      </LanguageProvider>
    </ThemeProvider>
  </React.StrictMode>
);