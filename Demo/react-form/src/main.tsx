import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ContactPage } from "./ContactPage3";
import "./index.css";
// import App from './App.tsx'

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <App /> */}
    <ContactPage />
  </StrictMode>,
);
