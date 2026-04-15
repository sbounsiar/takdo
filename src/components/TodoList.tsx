import type { Todo } from "../App";
import TodoItem from "./TodoItem";

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: number) => void;
  onEdit: (id: number) => void;
  onSaveEdit: (id: number, text: string) => void;
  onCancelEdit: (id: number) => void;
  onDelete: (id: number) => void;
};

/**
 * TodoList Component
 * Renders the list of todos
 * - Shows empty state when no todos exist
 * - Maps todos to TodoItem components
 * - Forwards all action handlers to child TodoItem components
 */
const TodoList = ({
  todos,
  onToggle,
  onEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
}: TodoListProps) => {
  // Display empty state message - uses .empty-state CSS class
  if (todos.length === 0) {
    return <p className="empty-state">No tasks yet.</p>;
  }

  return (
    <ul className="w-full max-w-lg mx-4">
      {/* Render each todo as a TodoItem component */}
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onSaveEdit={onSaveEdit}
          onCancelEdit={onCancelEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default TodoList;
