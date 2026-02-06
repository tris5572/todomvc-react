import { useCallback, useState } from "react";
import type { Todo } from "./types";

type Props = {
  todo: Todo;
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
};

/**
 * 1つのTODOアイテムを表示するコンポーネント
 */
export function Item(props: Props) {
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = useCallback(
    (input: string) => {
      const title = input.trim();
      if (title === "") {
        // 空なら削除
        props.setTodos((prevTodos) =>
          prevTodos.filter((todo) => todo.id !== props.todo.id),
        );
      } else {
        // 更新
        props.setTodos((prevTodos) =>
          prevTodos.map((todo) =>
            todo.id === props.todo.id ? { ...todo, title: title } : todo,
          ),
        );
      }
    },
    [props],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        const newValue = e.currentTarget.value.trim();
        handleChange(newValue);
        // e.currentTarget.blur(); // なくても良い
        setIsEditing(false);
      }
    },
    [handleChange],
  );

  const handleDelete = useCallback(() => {
    props.setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== props.todo.id),
    );
  }, [props]);

  return (
    <div>
      {isEditing ? (
        <div>
          <input
            defaultValue={props.todo.title}
            onBlur={() => setIsEditing(false)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        </div>
      ) : (
        <>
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
          <label onDoubleClick={() => setIsEditing(true)}>
            {props.todo.title}
          </label>
          <button onClick={handleDelete}>✗</button>
        </>
      )}
    </div>
  );
}
