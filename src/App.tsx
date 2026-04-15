import { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import useLocalStorage from "./hooks/useLocalStorage";
import TodoFilter from "./components/TodoFilter";
import { SunIcon, MoonIcon } from "@heroicons/react/24/outline";
import { useTheme } from "./contexts/ThemeContext";

/** Type definition for a single todo item */
export type Todo = {
  id: number;
  text: string;
  completed: boolean;
  isEditing: boolean;
};

/** Filter options for displaying todos */
export type Filter = "all" | "active" | "completed";

/**
 * Main App component
 * Manages overall app state: todos list, filter selection, and theme
 * Handles all todo CRUD operations and passes them to child components
 */
const App = () => {
  // Persist todos to localStorage
  const [todos, setTodos] = useLocalStorage<Todo[]>("todos", []);

  // Current active filter
  const [filter, setFilter] = useState<Filter>("all");

  // Theme state and toggle function from context
  const { darkMode, toggleTheme } = useTheme();

  /** Filter todos based on current filter selection */
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true; // "all"
  });

  /** Add a new todo to the list */
  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(), // Simple unique ID based on timestamp
      text,
      completed: false,
      isEditing: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  /** Toggle todo completion status */
  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  /** Enable edit mode for a specific todo */
  const editTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isEditing: true } : todo,
      ),
    );
  };

  /** Save edited todo text and exit edit mode */
  const saveEditedTodo = (id: number, text: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: text, isEditing: false } : todo,
      ),
    );
  };

  /** Discard changes and exit edit mode without saving */
  const cancelEditTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isEditing: false } : todo,
      ),
    );
  };

  /** Remove a todo from the list */
  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <div className="app-container">
      {/* Theme toggle button: switches between light and dark mode */}
      <button className="theme-toggle" onClick={toggleTheme}>
        {darkMode ? (
          <MoonIcon className="h-5 w-5" />
        ) : (
          <SunIcon className="h-5 w-5" />
        )}
      </button>

      <section>
        <h1 className="app-title">Takdo.. your Todo App</h1>
        {/* Responsive hero image: smaller when todos exist */}
        <img
          src="/heroImage.svg"
          alt="App Illustration"
          className={` max-w-lg m-auto my-4
        ${todos.length > 0 ? "w-40" : "w-md"}
      `}
        />
      </section>

      {/* Input form to add new todos */}
      <TodoInput addTodo={addTodo} />

      {/* Filter controls: All, Active, Completed + task counter */}
      <TodoFilter
        filter={filter}
        setFilter={setFilter}
        filteredTodos={filteredTodos}
        todos={todos}
      />

      {/* Main todo list: displays filtered todos */}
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
