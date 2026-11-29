import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ProfilProvider } from "./Context/ProfilContext.jsx";
import { HelmetProvider } from "react-helmet-async";

createRoot(document.getElementById("root")).render(
  <HelmetProvider>
    <ProfilProvider>
      <App />
    </ProfilProvider>
  </HelmetProvider>,
);
