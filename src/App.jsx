import TodoInput from "../src/Component/TodoInput";
import TodoList from "../src/Component/TodoList";

function App() {
  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4 text-center">Redux Toolkit Todo</h1>
      <TodoInput />
      <TodoList />
    </div>
  );
}

export default App;
