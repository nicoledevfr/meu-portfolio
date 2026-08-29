import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import  "./Styles/reset.css"
import "./Styles/root.css"
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
