import { useEffect, useState, memo } from "react";
import type { Todo } from "../App";
import {
  PencilSquareIcon,
  CheckIcon,
  XMarkIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";

const MAX_TODO_LENGTH = 1000;

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: number) => void;
  onEdit: (id: number) => void;
  onSaveEdit: (id: number, text: string) => void;
  onCancelEdit: (id: number) => void;
  onDelete: (id: number) => void;
};

const TodoItem = ({
  todo,
  onToggle,
  onEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
}: TodoItemProps) => {
  const [input, setInput] = useState(todo.text);

  // WHY: keep input in sync when entering edit mode
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setInput(todo.text);
  }, [todo.text]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSaveEdit(todo.id, input.trim());
  };

  // TODO: add cancel edit with ESC key

  return todo.isEditing ? (
    // edit mode ===========================================
    <li className="li-class">
      <form
        onSubmit={handleSubmit}
        className="flex flex-row flex-wrap items-center gap-2 w-full"
      >
        {/* input field for editing todo */}
        <input
          type="text"
          value={input}
          maxLength={MAX_TODO_LENGTH}
          className="flex-1 min-w-0 p-1 border border-gray-200 rounded outline-none focus:ring-1 focus:ring-blue-500 todo-input"
          autoFocus
          aria-label="Edit todo text"
          onChange={(e) => setInput(e.target.value)}
        />
        <div className="flex w-auto justify-end items-center gap-1 shrink-0">
          {/* save button */}
          <button
            disabled={!input.trim()}
            type="submit"
            className="p-2 btn"
            aria-label="Save todo"
          >
            <CheckIcon className="w-5 h-5" />
          </button>

          {/* cancel edit button */}
          <button
            type="button"
            onClick={() => onCancelEdit(todo.id)}
            className="p-2 btn"
            aria-label="Cancel editing"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>
      </form>
    </li>
  ) : (
    // view mode ===========================================
    <li className="li-class flex flex-row flex-wrap items-center gap-2">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {/* checkbox for marking todo as complete */}
        <input
          className="appearance-none w-4 h-4 shrink-0 cursor-pointer rounded-sm border border-gray-400 bg-white checked:bg-indigo-500 checked:border-indigo-500 dark:bg-gray-700 dark:border-gray-500 dark:checked:bg-indigo-500 dark:checked:border-indigo-500 checked:after:content-['✓'] checked:after:flex checked:after:items-center checked:after:justify-center checked:after:text-white checked:after:text-xs checked:after:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          id={`todo-${todo.id}`}
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={
            todo.completed ? "Mark as incomplete" : "Mark as complete"
          }
        />

        {/* todo text */}
        <label
          htmlFor={`todo-${todo.id}`}
          className={`truncate cursor-pointer todo-text ${
            todo.completed ? "line-through text-muted" : ""
          }`}
        >
          {todo.text}
        </label>
      </div>

      <div className="flex items-center gap-1 shrink-0 justify-end">
        {/* edit button */}
        <button
          type="button"
          onClick={() => onEdit(todo.id)}
          className="p-2 btn"
          aria-label="Edit todo"
        >
          <PencilSquareIcon className="w-5 h-5" />
        </button>

        {/* delete button */}
        <button
          type="button"
          onClick={() => onDelete(todo.id)}
          className="p-2 btn"
          aria-label="Delete todo"
        >
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>
    </li>
  );
};

export default memo(TodoItem);
