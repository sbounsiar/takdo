import { useState } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";

// props type definition
type TodoInputProps = {
  addTodo: (text: string) => void;
};

const MAX_TODO_LENGTH = 1000;

const TodoInput = ({ addTodo }: TodoInputProps) => {
  const [input, setInput] = useState("");

  // WHY: handle form submission to add a new todo
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // WHY: prevent empty todos from being saved
    if (!input.trim()) return;
    addTodo(input.trim());
    setInput("");
  };

  return (
    <form
      className="m-4 flex w-full max-w-lg flex-col gap-2"
      onSubmit={handleSubmit}
    >
      <div className="flex flex-row flex-wrap items-stretch gap-2 w-full">
        {/* input field for entering new todo */}
        <input
          value={input}
          type="text"
          maxLength={MAX_TODO_LENGTH}
          className="todo-input flex-1 min-w-0 px-3 p-2"
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a new todo..."
        />
        {/* submit button */}
        <button
          className="p-2 main-btn border border-indigo-500 hover:bg-indigo-600 transition-colors duration-500 shrink-0"
          disabled={!input.trim()}
          type="submit"
          aria-label="Add todo"
        >
          <PlusIcon className="w-8 h-8" />
        </button>
      </div>
      {/* Character count */}
      <p className="text-xs text-gray-500 text-right w-full">
        {input.length} / {MAX_TODO_LENGTH}
      </p>
    </form>
  );
};

export default TodoInput;
