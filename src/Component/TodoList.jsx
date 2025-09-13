import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";

function TodoList() {
  const todos = useSelector((state) => state.todos); // updated to match slice

  return (
    <div className="w-full max-w-xl mx-auto mt-6">
      {todos.length === 0 ? (
        <p className="text-gray-400 text-center text-lg animate-pulse">
          No tasks yet...
        </p>
      ) : (
        <ul className="space-y-4">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="
                transform transition-all duration-300
                hover:scale-105 hover:shadow-lg
                bg-white rounded-lg shadow-md p-4
                animate-fadeIn
              "
            >
              <TodoItem
                id={todo.id}
                text={todo.text}
                iscompleted={todo.iscompleted}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoList;
