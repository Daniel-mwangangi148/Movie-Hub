import { createContext, useContext } from "react";

export const ThemeContext = createContext(null);

export function useTheme() {
  // Fail early with a clear message if a screen is outside the theme provider.
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
}
