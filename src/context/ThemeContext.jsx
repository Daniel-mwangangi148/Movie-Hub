import { useEffect, useState } from "react";
import { ThemeContext } from "./themeStore";

function getInitialTheme() {
  // Restore the user's choice; use dark mode when storage is empty or unavailable.
  try {
    return localStorage.getItem("movie-hub-theme") === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function ThemeProvider({ children }) {
  // Keep the selected theme available throughout the app.
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    // Remember theme changes so the next visit uses the same appearance.
    try {
      localStorage.setItem("movie-hub-theme", theme);
    } catch {
      // Keep the selected theme for this session when storage is unavailable.
    }
  }, [theme]);

  const toggleTheme = () => {
    // Switch between the two supported appearances.
    setTheme((current) => current === "dark" ? "light" : "dark");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

