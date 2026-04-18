import { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import useLocalStorage from "./hooks/useLocalStorage";
import TodoFilter from "./components/TodoFilter";
import { SunIcon, MoonIcon } from "@heroicons/react/24/outline";
import { useTheme } from "./contexts/ThemeContext";

// Type Definition

export type Todo = {
  id: number;
  text: string;
  completed: boolean;
  isEditing: boolean;
};

export type Filter = "all" | "active" | "completed";

const App = () => {
  const [todos, setTodos] = useLocalStorage<Todo[]>("todos", []);
  const [filter, setFilter] = useState<Filter>("all");
  const { darkMode, toggleTheme } = useTheme();

  // Filter todos based on the selected filter
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true; // "all"
  });

  // CRUD Operations

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
      isEditing: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const editTodo = (id: number) => {
    // Start Editing
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isEditing: true } : todo,
      ),
    );
  };

  const saveEditedTodo = (id: number, text: string) => {
    // Save editing
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: text, isEditing: false } : todo,
      ),
    );
  };

  const cancelEditTodo = (id: number) => {
    // Cancel editing
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isEditing: false } : todo,
      ),
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <div className="app-root min-h-dvh flex flex-col items-center p-5 transition-colors duration-300">
      {/* Theme Toggle Button */}
      <button
        className="p-2 btn color-[var(--text)] absolute top-1 right-1 m-1"
        onClick={toggleTheme}
      >
        {darkMode ? (
          <MoonIcon className="h-5 w-5" />
        ) : (
          <SunIcon className="h-5 w-5" />
        )}
      </button>

      {/* App Header */}
      <section>
        <h1 className="text-3xl md:text-5xl md:mb-10 mt-4 mb-2 cursor-default  font-bold tracking-tighter bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent hover:from-indigo-500 hover:to-teal-400 transition-colors duration-500 animate-fade-in">
          Takdo.. your Todo App
        </h1>
        <img
          src="/heroImage.svg"
          alt="App Illustration"
          className={` max-w-lg m-auto my-4
        ${todos.length > 0 ? "w-40" : "w-md"}
      `}
        />
      </section>

      {/* Todo Input */}
      <TodoInput addTodo={addTodo} />

      {/* Todo Filter */}
      <TodoFilter
        filter={filter}
        setFilter={setFilter}
        filteredTodos={filteredTodos}
        todos={todos}
      />

      {/* Todo List */}
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onEdit={editTodo}
        onSaveEdit={saveEditedTodo}
        onCancelEdit={cancelEditTodo}
        onDelete={deleteTodo}
      />
    </div>
  );
};

export default App;
