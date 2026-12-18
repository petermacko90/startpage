import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

const resolvedLocale = browser.i18n.getMessage("@@ui_locale").replace("_", "-");
if (resolvedLocale) {
  document.documentElement.lang = resolvedLocale;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
