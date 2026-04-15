import { useState, useEffect } from "react";

/**
 * useLocalStorage Hook
 * Custom hook for managing state with automatic localStorage persistence
 *
 * Features:
 * - Generic type <T> for type-safe state management
 * - Automatically persists state changes to localStorage
 * - Recovers state from localStorage on component mount
 * - Graceful error handling for localStorage access issues
 *
 * @template T - The type of the value being stored
 * @param key - The localStorage key for this value
 * @param defaultValue - The initial value if localStorage is empty or inaccessible
 * @returns A tuple [value, setValue] similar to useState, but persisted to localStorage
 *
 * @example
 * const [todos, setTodos] = useLocalStorage<Todo[]>("todos", []);
 */
const useLocalStorage = <T,>(key: string, defaultValue: T) => {
  /**
   * Initialize state:
   * - Try to read from localStorage
   * - Parse JSON string to restore original type
   * - Fall back to defaultValue if not found or on error
   */
  const [value, setValue] = useState<T>(() => {
    try {
      const storedValue = localStorage.getItem(key);
      return storedValue !== null
        ? (JSON.parse(storedValue) as T)
        : defaultValue;
    } catch (error) {
      console.error("Error reading from localStorage:", error);
      return defaultValue;
    }
  });

  /**
   * Persist state to localStorage:
   * - Runs whenever value changes
   * - Converts value to JSON string for storage
   * - Logs errors if localStorage is unavailable
   * - Dependencies: key and value changes trigger re-save
   */
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Error writing to localStorage:", error);
    }
  }, [key, value]);

  return [value, setValue] as const;
};

export default useLocalStorage;
