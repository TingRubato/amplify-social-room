/**
 * [INPUT]: depends on App from ./App; depends on hydrateRoot and createRoot from react-dom/client
 * [OUTPUT]: provides the browser entry that mounts App into #root
 * [POS]: the browser counterpart of entry-server.tsx. It hydrates prerendered HTML and renders every other route from scratch.
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.tsx";
// import "./Components/Footer/Footer.css"
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// The host can serve one route's HTML at another URL, so hydrate only when the markup is for this path.
const path = window.location.pathname.replace(/\/+$/, "") || "/";
if (root.dataset.route === path) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
