import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import CampaignFlow from "./components/CampaignFlow";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(
    () => localStorage.getItem("appversal-theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkMode ? "dark" : "light";
    localStorage.setItem("appversal-theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  return (
    <div className="app">
      <Navbar
        isDarkMode={isDarkMode}
        toggleDarkMode={() => setIsDarkMode((prev) => !prev)}
      />

      <CampaignFlow />
    </div>
  );
}