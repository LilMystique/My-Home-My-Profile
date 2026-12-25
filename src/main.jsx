import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./data/simon.js";
import { LangProvider } from "./lib/i18n.jsx";
import App from "./App.jsx";
import { Analytics } from "@vercel/analytics/react";
import { loadClarity } from "./lib/clarity.js";

// The site navigates with #/ links (#/work/darcity, #/process). Vercel Analytics
// ignores the part after #, so turn it into a path to see each page separately.
function withHashRoute(event) {
  try {
    const url = new URL(event.url);
    if (url.hash.startsWith("#/") && url.hash.length > 2) {
      url.pathname = url.hash.slice(1);
      url.hash = "";
      return { ...event, url: url.toString() };
    }
  } catch {
    /* keep the event as it is */
  }
  return event;
}

loadClarity();

// Restore a saved theme choice. With none saved, the page follows the phone's setting.
try {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") document.documentElement.dataset.theme = saved;
} catch {
  /* storage blocked: follow the system theme */
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LangProvider>
      <App />
      <Analytics beforeSend={withHashRoute} />
    </LangProvider>
  </StrictMode>
);
