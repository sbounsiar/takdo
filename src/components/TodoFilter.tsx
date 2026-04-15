import type { Filter, Todo } from "../App";

type TodoFilterProps = {
  filter: Filter;
  setFilter: (value: Filter) => void;
  filteredTodos: Todo[];
  todos: Todo[];
};

/**
 * TodoFilter Component
 * Provides filter controls and task counter
 * - Dropdown to switch between All, Active, and Completed
 * - Displays current progress: filtered count / total count
 */
const TodoFilter = ({
  filter,
  setFilter,
  filteredTodos,
  todos,
}: TodoFilterProps) => {
  return (
    <div className="filter-container">
      {/* Dropdown filter selector - uses .form-select CSS class */}
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value as Filter)}
        className="form-select"
      >
        <option value="all">All Tasks</option>
        <option value="active">Active</option>
        <option value="completed">Completed</option>
      </select>

      {/* Task counter: shows filtered count vs total - uses .task-stats CSS class */}
      <p className="task-stats">
        {filteredTodos.length} / {todos.length} tasks
      </p>
    </div>
  );
};

export default TodoFilter;
