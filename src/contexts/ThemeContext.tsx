import { createContext, useContext, useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

/**
 * Type definition for Theme Context
 * - darkMode: boolean flag for current theme state
 * - toggleTheme: function to switch between light and dark modes
 */
type ThemeContextType = {
  darkMode: boolean;
  toggleTheme: () => void;
};

/** React Context for managing theme state across the entire app */
const ThemeContext = createContext<ThemeContextType | null>(null);

/**
 * ThemeProvider Component
 * Wraps the entire app to provide theme context
 * - Persists theme preference to localStorage
 * - Syncs CSS class "dark" to document root for Tailwind dark mode
 * - Provides darkMode state and toggleTheme function to all children via context
 */
export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  // Persist dark mode preference to localStorage (default: false = light mode)
  const [darkMode, setDarkMode] = useLocalStorage<boolean>("darkMode", false);

  /**
   * Sync darkMode state to DOM:
   * - When darkMode is true: adds "dark" class to document root
   * - When darkMode is false: removes "dark" class from document root
   * This enables Tailwind's dark mode CSS variants (@apply dark:...)
   */
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  /** Toggle theme: switch between light and dark mode */
  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * useTheme Hook
 * Custom hook to access theme context from any component
 * Must be used inside <ThemeProvider> in the component tree
 * @throws Error if used outside ThemeProvider
 * @returns { darkMode: boolean, toggleTheme: () => void }
 */
// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
};
