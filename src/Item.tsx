import type { Todo } from "./types";

type Props = {
  todo: Todo;
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
};

/**
 * 1つのTODOアイテムを表示するコンポーネント
 */
export function Item(props: Props) {
  return (
    <div>
      <input
        type="checkbox"
        checked={props.todo.completed}
        onChange={() => {
          props.setTodos((prevTodos) =>
            prevTodos.map((todo) =>
              todo.id === props.todo.id
                ? { ...todo, completed: !todo.completed }
                : todo,
            ),
          );
        }}
      />
      {props.todo.title}
    </div>
  );
}
