
import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import Navbar from "./navbar.jsx";
import CampaignFlow from "./CampaignFlow";

function MainPage({ isDarkMode, toggleDarkMode }) {
  return (
    <>
      <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      <main className="landing-content">
        <section id="campaign-setup">
          <CampaignFlow />
        </section>
      </main>
    </>
  );
}

function App() {
  const [isDarkMode, setIsDarkMode] = useState(
    () => window.localStorage.getItem("appversal-theme") === "dark"
  );

  useEffect(() => {
    const theme = isDarkMode ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("appversal-theme", theme);
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((currentMode) => !currentMode);
  };

  return (
    <MainPage
      isDarkMode={isDarkMode}
      toggleDarkMode={toggleDarkMode}
    />
  );
}

export default App;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
