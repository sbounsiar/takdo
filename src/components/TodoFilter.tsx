import type { Filter, Todo } from "../App";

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
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value as Filter)}
        className="px-3 py-1 mb-2 rounded border border-gray-300 text-gray-500 hover:bg-mauve-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:hover:bg-mauve-800 dark:text-gray-100 transition-colors duration-500"
      >
        <option value="all">All Tasks</option>
        <option value="active">Active</option>
        <option value="completed">Completed</option>
      </select>

      <p className="text-sm text-gray-500 dark:text-gray-100">
        {filteredTodos.length} / {todos.length} tasks
      </p>
    </div>
  );
};

export default TodoFilter;
