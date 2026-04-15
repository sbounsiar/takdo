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

const TodoItem = ({
  todo,
  onToggle,
  onEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
}: TodoItemProps) => {
  const [input, setInput] = useState(todo.text);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setInput(todo.text);
  }, [todo.text]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSaveEdit(todo.id, input.trim());
  };

  return todo.isEditing ? (
    <li className="li-class">
      <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full">
        <input
          type="text"
          value={input}
          className="flex-1 p-1 border border-gray-200 rounded outline-none focus:ring-1 focus:ring-blue-500 min-w-0 text-gray-900 dark:text-gray-100 dark:hover:bg-mauve-800"
          autoFocus
          onChange={(e) => setInput(e.target.value)}
        />
        <div className="flex items-center gap-1 shrink-0">
          <button
            disabled={!input.trim()}
            type="submit"
            className="p-2 btn text-gray-600 dark:text-gray-300"
          >
            <CheckIcon className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => onCancelEdit(todo.id)}
            className="p-2 btn text-gray-600 dark:text-gray-300"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>
      </form>
    </li>
  ) : (
    <li className="li-class">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <input
          className="w-4 h-4 shrink-0 cursor-pointer"
          id={`todo-${todo.id}`}
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <label
          htmlFor={`todo-${todo.id}`}
          className={`truncate cursor-pointer ${
            todo.completed
              ? "line-through text-gray-400"
              : "text-gray-900 dark:text-gray-100"
          }`}
        >
          {todo.text}
        </label>
      </div>
      <div className="flex items-center gap-1 shrink-0 ml-4">
        <button
          type="button"
          onClick={() => onEdit(todo.id)}
          className="p-2 btn text-gray-600 dark:text-gray-300"
        >
          <PencilSquareIcon className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(todo.id)}
          className="p-2 btn text-gray-600 dark:text-gray-300"
        >
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
