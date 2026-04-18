import type { Filter, Todo } from "../App";

// Prop types for the TodoFilter component
type TodoFilterProps = {
  filter: Filter;
  setFilter: (value: Filter) => void;
  filteredTodos: Todo[];
  todos: Todo[];
};

const TodoFilter = ({
  filter,
  setFilter,
  filteredTodos,
  todos,
}: TodoFilterProps) => {
  return (
    <div className="w-full max-w-lg mx-4 flex justify-between  items-baseline-last">
      {/* filter dropdown */}
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value as Filter)}
        className="select-input"
      >
        <option value="all">All Tasks</option>
        <option value="active">Active</option>
        <option value="completed">Completed</option>
      </select>

      {/* task count */}
      <p className="text-sm text-muted">
        {filteredTodos.length} / {todos.length} tasks
      </p>
    </div>
  );
};

export default TodoFilter;
