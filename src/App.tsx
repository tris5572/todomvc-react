import { useCallback, useState } from "react";
import type { Todo } from "./types";
import { Item } from "./Item";

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: "Example todo", completed: true },
    { id: 2, title: "サンプルTODO", completed: false },
  ]);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const filteredTodos = todos.filter((todo) => {
    if (filter === "all") {
      return true;
    }
    if (filter === "active") {
      return !todo.completed;
    }
    if (filter === "completed") {
      return todo.completed;
    }
    return true;
  });

  const clearCompleted = useCallback(() => {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
  }, []);

  const remainingMessage = (() => {
    const count = todos.filter((todo) => !todo.completed).length;
    if (count === 0) {
      return "すべて完了";
    }
    return `残り${count}件`;
  })();

  return (
    <>
      <div>
        <h1>TodoMVC React</h1>
        <input
          type="text"
          placeholder="何する？"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget.value.trim() !== "") {
              const newTodo: Todo = {
                id: Date.now(),
                title: e.currentTarget.value.trim(),
                completed: false,
              };
              setTodos((prevTodos) => [...prevTodos, newTodo]);
              e.currentTarget.value = "";
            }
          }}
        />
        <ul>
          {filteredTodos.map((todo) => (
            <Item key={todo.id} todo={todo} setTodos={setTodos} />
          ))}
        </ul>
      </div>
      <div>
        {remainingMessage}
        <button onClick={() => setFilter("all")}>すべて</button>
        <button onClick={() => setFilter("active")}>未完了</button>
        <button onClick={() => setFilter("completed")}>完了</button>
        <button onClick={clearCompleted}>完了分をクリア</button>
      </div>
    </>
  );
}

export default App;
