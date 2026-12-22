// The /sample/ page: the app, opened on a fictional letter that is redacted
// while you watch. A link to it shows what the tool does without a file.

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "../App.tsx";
import { LanguageProvider } from "../i18n";
import "../index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <App sample />
    </LanguageProvider>
  </StrictMode>,
);
