import type { Todo } from "../App";
import TodoItem from "./TodoItem";

// Prop types for the TodoList component
type TodoListProps = {
  todos: Todo[];
  onToggle: (id: number) => void;
  onEdit: (id: number) => void;
  onSaveEdit: (id: number, text: string) => void;
  onCancelEdit: (id: number) => void;
  onDelete: (id: number) => void;
};

const TodoList = ({
  todos,
  onToggle,
  onEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
}: TodoListProps) => {
  if (todos.length === 0) {
    return <p className="text-gray-500">No tasks yet.</p>;
  }

  return (
    // WHY: render list of todos with edit and delete functionality
    <ul className="w-full max-w-lg mx-4">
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
