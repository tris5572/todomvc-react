import { useState } from "react";
import type { Todo } from "./types";

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: "Example todo", completed: true },
    { id: 2, title: "サンプルTODO", completed: false },
  ]);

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
          {todos.map((todo) => (
            <li key={todo.id}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() =>
                  setTodos((prevTodos) =>
                    prevTodos.map((t) =>
                      t.id === todo.id ? { ...t, completed: !t.completed } : t,
                    ),
                  )
                }
              />
              {todo.title}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
