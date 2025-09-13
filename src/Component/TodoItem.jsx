import { useDispatch } from "react-redux";
import { removeTodo, toggleTodo } from "../Redux/SliceCreator";

function TodoItem({ id, text, iscompleted }) {
  const dispatch = useDispatch();

  function removeTodoItem() {
    dispatch(removeTodo(id));
  }

  return (
    <div
      className={`
        flex items-center justify-between bg-white p-4 rounded-lg shadow-md
        transition-all duration-300 transform
        hover:scale-105 hover:shadow-xl
      `}
    >
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={iscompleted}
        onChange={() => dispatch(toggleTodo(id))}
        className="
          w-5 h-5 accent-blue-500 transition-all duration-300
          hover:scale-110 cursor-pointer
        "
      />

      {/* Todo Text */}
      <p
        className={`
          flex-1 mx-4 text-gray-800
          transition-all duration-300
          ${iscompleted ? "line-through text-gray-400" : ""}
        `}
      >
        {text}
      </p>

      {/* Delete Button */}
      <button
        onClick={removeTodoItem}
        className="
          text-red-500 font-bold px-3 py-1 rounded-md
          transition-all duration-200 transform
          hover:bg-red-100 hover:scale-110
          active:scale-95
        "
      >
        X
      </button>
    </div>
  );
}

export default TodoItem;
