import { useState } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";

type TodoInputProps = {
  addTodo: (text: string) => void;
};

/**
 * TodoInput Component
 * Form component for adding new todos
 * - Provides input field and submit button
 * - Validates input before submission
 * - Clears input after successful submission
 */
const TodoInput = ({ addTodo }: TodoInputProps) => {
  const [input, setInput] = useState("");

  /** Handle form submission: add todo and reset input */
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return; // Prevent empty todos
    addTodo(input.trim());
    setInput(""); // Clear input after adding
  };

  return (
    <form className="form-wrapper" onSubmit={handleSubmit}>
      {/* Text input field - uses .form-input CSS class from index.css */}
      <input
        value={input}
        type="text"
        className="form-input"
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a new todo..."
      />
      {/* Submit button - disabled when input is empty - uses .primary-btn CSS class */}
      <button className="primary-btn" disabled={!input.trim()} type="submit">
        <PlusIcon className="w-8 h-8" />
      </button>
    </form>
  );
};

export default TodoInput;
