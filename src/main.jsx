import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import CreateTextProvide from "./context/gemiContext.jsx";

createRoot(document.getElementById("root")).render(
  <CreateTextProvide>
    <App />
  </CreateTextProvide>
);
