import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

const DarkModeButton: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedMode = localStorage.getItem("darkMode");
    return savedMode ? savedMode === "true" : true;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }

    // Save the current mode to localStorage
    localStorage.setItem("darkMode", String(isDarkMode));
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prevMode) => !prevMode);
  };

  return (
    <button
      aria-label="Toggle dark mode"
      onClick={toggleDarkMode}
      style={buttonStyle}
    >
      {isDarkMode ? <Sun /> : <Moon />}
    </button>
  );
};

const buttonStyle: React.CSSProperties = {
  cursor: "pointer",
  color: "black",
};

export default DarkModeButton;
