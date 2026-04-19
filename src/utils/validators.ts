import type { Todo } from "../App";

/**
 * Validates that a todo object has all required fields with correct types
 */
const isTodo = (obj: unknown): obj is Todo => {
  if (typeof obj !== "object" || obj === null) return false;

  const todo = obj as Record<string, unknown>;

  return (
    typeof todo.id === "number" &&
    typeof todo.text === "string" &&
    typeof todo.completed === "boolean" &&
    typeof todo.isEditing === "boolean"
  );
};

/**
 * Validates and sanitizes a todo array from localStorage
 */
export const validateTodoArray = (data: unknown): data is Todo[] => {
  if (!Array.isArray(data)) return false;
  return data.every(isTodo);
};

/**
 * Sanitizes todo text to prevent issues
 * - Trims whitespace
 * - Limits length to prevent storage exhaustion
 * - Max length: 1000 characters
 */
export const sanitizeTodoText = (text: string): string => {
  const MAX_LENGTH = 1000;
  return text.trim().slice(0, MAX_LENGTH);
};

/**
 * Validates and cleans a single todo object
 */
export const validateAndCleanTodo = (todo: unknown): Todo | null => {
  if (!isTodo(todo)) return null;

  return {
    id: todo.id,
    text: sanitizeTodoText(todo.text),
    completed: todo.completed,
    isEditing: todo.isEditing,
  };
};

/**
 * Validates and cleans an entire todo array
 */
export const validateAndCleanTodoArray = (data: unknown): Todo[] => {
  if (!Array.isArray(data)) return [];

  return data
    .map((item) => validateAndCleanTodo(item))
    .filter((todo): todo is Todo => todo !== null);
};
