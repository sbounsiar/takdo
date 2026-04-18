import { useState, useEffect } from "react";

const useLocalStorage = <T,>(key: string, defaultValue: T) => {
  // Initialize state with value from localStorage or defaultValue
  const [value, setValue] = useState<T>(() => {
    // Try to read from localStorage
    try {
      // Get the stored value from localStorage
      const storedValue = localStorage.getItem(key);
      // If there's a stored value, parse it and return it; otherwise, return defaultValue
      return storedValue !== null
        ? (JSON.parse(storedValue) as T)
        : defaultValue;
    } catch (error) {
      // If there's an error (e.g., JSON parsing), log it and return defaultValue
      console.error("Error reading from localStorage:", error);
      return defaultValue;
    }
  });

  // Update localStorage whenever the value changes
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Error writing to localStorage:", error);
    }
  }, [key, value]);

  // Return the current value and a function to update it
  return [value, setValue] as const;
};

export default useLocalStorage;
