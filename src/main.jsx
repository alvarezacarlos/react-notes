import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

const domElem = document.getElementById("root");
const rootElem = createRoot(domElem);
rootElem.render(
  <StrictMode>
    <App />
  </StrictMode>
);

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )