import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import MainLayout from "./layout/MainLayout.jsx";
import { BrowserRouter, RouterProvider } from "react-router";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route index element={<MainLayout />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
