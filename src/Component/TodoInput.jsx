import { addTodo } from "../Redux/SliceCreator";
import { useState } from "react";
import { useDispatch } from "react-redux";

function TodoInput() {
  const [task, setTask] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() === "") return alert("Please enter a todo");
    dispatch(addTodo(task));
    setTask("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl mx-auto mb-6 relative"
    >
      {/* Floating label wrapper */}
      <div className="relative">
        <input
          type="text"
          id="todo-input"
          className="
            peer w-full border-2 border-gray-700 rounded-lg px-4 py-4 
            shadow-lg focus:border-gray-300 focus:ring-2 focus:ring-gray-500
            placeholder-transparent
            transition-all duration-300 ease-in-out
            outline-none caret-gray-300 thick-caret
            bg-black/30 backdrop-blur-sm
            text-white
          "
          placeholder="Enter a todo"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <label
          htmlFor="todo-input"
          className="
            absolute left-2 top-2 text-white/60 text-lg
            peer-placeholder-shown:top-3 peer-placeholder-shown:text-white/40 peer-placeholder-shown:text-lg
            peer-focus:-top-0 peer-focus:text-gray-300 peer-focus:text-sm
            transition-all duration-300 ease-in-out
            pointer-events-none 
          "
        >
          Enter a todo
        </label>
      </div>

      {/* Add Button */}
      <button
        type="submit"
        className="
          mt-4 w-full bg-gray-800 text-white px-6 py-3 rounded-lg
          shadow-lg transform transition-all duration-200
          hover:scale-105 hover:shadow-xl hover:bg-gray-700
          active:scale-95 active:shadow-md
          focus:outline-none focus:ring-2 focus:ring-gray-500 hover:cursor-pointer
        "
      >
        Add Todo
      </button>
    </form>
  );
}

export default TodoInput;
