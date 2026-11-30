import React from "react";
import { createRoot } from "react-dom/client";

// The 3-layer token system, in dependency order.
import "@tokens/primitives.css";
import "@tokens/semantic.css";
import "@tokens/components.css";

import "ics-design-system/components.css";
import "./styles/app.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
