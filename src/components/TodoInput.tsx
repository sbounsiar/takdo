import { useState } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";

type TodoInputProps = {
  addTodo: (text: string) => void;
};

const TodoInput = ({ addTodo }: TodoInputProps) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return;
    addTodo(input.trim());
    setInput("");
  };

  return (
    <form className="m-4 flex w-full max-w-lg gap-2" onSubmit={handleSubmit}>
      <input
        value={input}
        type="text"
        className="px-3 p-2 rounded flex-1 border border-gray-300 hover:bg-mauve-100 focus:outline-none focus dark:placeholder-gray-400 dark:hover:bg-mauve-800 dark:text-gray-100 transition-colors duration-300"
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a new todo..."
      />
      <button
        className="p-2 main-btn border border-indigo-500 hover:bg-indigo-600 transition-colors duration-500"
        disabled={!input.trim()}
        type="submit"
      >
        <PlusIcon className="w-8 h-8" />
      </button>
    </form>
  );
};

export default TodoInput;
