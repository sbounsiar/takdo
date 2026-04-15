import { useEffect, useState } from "react";
import type { Todo } from "../App";
import {
  PencilSquareIcon,
  CheckIcon,
  XMarkIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: number) => void;
  onEdit: (id: number) => void;
  onSaveEdit: (id: number, text: string) => void;
  onCancelEdit: (id: number) => void;
  onDelete: (id: number) => void;
};

/**
 * TodoItem Component
 * Renders a single todo with two display modes:
 * 1. View mode: Shows todo text with checkbox and action buttons
 * 2. Edit mode: Shows inline text input with save/cancel buttons
 */
const TodoItem = ({
  todo,
  onToggle,
  onEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
}: TodoItemProps) => {
  // Local state for edit input - syncs with todo.text when editing starts
  const [input, setInput] = useState(todo.text);

  /** Sync input when todo text changes (e.g., from parent edits) */
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setInput(todo.text);
  }, [todo.text]);

  /** Handle edit form submission: save changes and trim whitespace */
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return; // Prevent empty updates
    onSaveEdit(todo.id, input.trim());
  };

  // EDIT MODE: Inline form with text input and save/cancel buttons
  return todo.isEditing ? (
    <li className="todo-item">
      <form onSubmit={handleSubmit} className="todo-edit-form">
        {/* Edit input field - uses .todo-edit-input CSS class */}
        <input
          type="text"
          value={input}
          className="todo-edit-input"
          autoFocus
          onChange={(e) => setInput(e.target.value)}
        />
        {/* Save/Cancel action buttons - uses .todo-edit-actions CSS class */}
        <div className="todo-edit-actions">
          {/* Save button - disabled if input is empty - uses .icon-btn CSS class */}
          <button disabled={!input.trim()} type="submit" className="icon-btn">
            <CheckIcon className="w-5 h-5" />
          </button>
          {/* Cancel button - discards changes - uses .icon-btn CSS class */}
          <button
            type="button"
            onClick={() => onCancelEdit(todo.id)}
            className="icon-btn"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>
      </form>
    </li>
  ) : (
    // VIEW MODE: Display todo with checkbox, text, and action buttons
    <li className="todo-item">
      {/* Left side: checkbox and todo text - uses .todo-item-content CSS class */}
      <div className="todo-item-content">
        {/* Checkbox input - toggles completion status - uses .todo-checkbox CSS class */}
        <input
          className="todo-checkbox"
          id={`todo-${todo.id}`}
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        {/* Todo text label - applies strikethrough and gray color when completed */}
        {/* Uses .todo-label CSS class with conditional .todo-label-completed modifier */}
        <label
          htmlFor={`todo-${todo.id}`}
          className={`todo-label ${
            todo.completed ? "todo-label-completed" : ""
          }`}
        >
          {todo.text}
        </label>
      </div>
      {/* Right side: Edit and Delete buttons - uses .todo-actions CSS class */}
      <div className="todo-actions">
        {/* Edit button - enables editing mode - uses .icon-btn CSS class */}
        <button
          type="button"
          onClick={() => onEdit(todo.id)}
          className="icon-btn"
        >
          <PencilSquareIcon className="w-5 h-5" />
        </button>
        {/* Delete button - removes todo - uses .icon-btn CSS class */}
        <button
          type="button"
          onClick={() => onDelete(todo.id)}
          className="icon-btn"
        >
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
