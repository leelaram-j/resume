import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Initialize the app by rendering it into the root element
createRoot(document.getElementById("root")!).render(<App />);
