import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";
import "./index.css";
import App from "./App";

import { CarbonProvider } from "./context/CarbonContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
  <CarbonProvider>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3000,
        style: {
          background: "#0f172a",
          color: "#fff",
          border: "1px solid #22c55e",
        },
      }}
    />
  </CarbonProvider>
</StrictMode>
);