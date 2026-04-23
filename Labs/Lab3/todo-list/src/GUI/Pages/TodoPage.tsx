import { useReducer, useState } from "react";
import { todoReducer } from "../../reducers/todoReducer";

export default function TodoPage() {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim().length === 0) return;

    dispatch({
      type: "ADD_TODO",
      payload: { text: input.trim() },
    });
    
    setInput("");
  };

  return (
    <div className="todo-app container mt-5">
      <h3 className="mb-3">To-Do List</h3>

      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Add a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        />
        <div className="input-group-append">
          <button className="btn btn-primary" onClick={handleAdd}>
            Add
          </button>
        </div>
      </div>
      <ul className="list-group">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
              onClick={() =>
                dispatch({ type: "TOGGLE_TODO", payload: { id: todo.id } })
              }
            >
              {todo.text}
            </span>

            <button
              className="btn btn-danger btn-sm"
              onClick={() =>
                dispatch({ type: "DELETE_TODO", payload: { id: todo.id } })
              }
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
