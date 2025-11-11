// src/main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import App from "./App";
import "./styles/index.css";

const storedRedirect = sessionStorage.getItem("redirect");

if (storedRedirect) {
  try {
    const parsed: { pathname?: string; search?: string } = JSON.parse(storedRedirect);
    const nextPath = (parsed.pathname ?? "").trim();
    const nextSearch = (parsed.search ?? "").trim();

    if (nextPath) {
      const normalizedSearch = nextSearch.startsWith("?") || nextSearch === ""
        ? nextSearch
        : `?${nextSearch}`;
      window.history.replaceState(null, "", `${nextPath}${normalizedSearch}`);
    }
  } catch (error) {
    console.error("Failed to restore redirect path.", error);
  } finally {
    sessionStorage.removeItem("redirect");
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
