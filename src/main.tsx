import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const rootElement = document.getElementById("root");

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  document.body.innerHTML = '<div style="padding: 2rem; font-family: sans-serif;">Error: Root element missing. Please ensure your build setup is correctly configured to process TypeScript and React.</div>';
}