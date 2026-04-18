import { useState } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";

// props type definition
type TodoInputProps = {
  addTodo: (text: string) => void;
};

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
    <form className="m-4 flex w-full max-w-lg gap-2" onSubmit={handleSubmit}>
      {/* input field for entering new todo */}
      <input
        value={input}
        type="text"
        className="todo-input px-3 p-2"
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a new todo..."
      />
      {/* submit button */}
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
