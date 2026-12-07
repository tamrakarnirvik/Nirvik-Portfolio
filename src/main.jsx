import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";
import Header from "./Header.jsx";
import { DonationStudy, CommerceStudy, ReadinessDashboard } from "./Showcases.jsx";
import "./Showcases.css";
import App from "./App.jsx";
import Projects from "./Projects.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/kapada-sahayog" element={<DonationStudy />} />
        <Route path="/projects/e-commerce" element={<CommerceStudy />} />
        <Route path="/projects/order-readiness" element={<ReadinessDashboard />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);