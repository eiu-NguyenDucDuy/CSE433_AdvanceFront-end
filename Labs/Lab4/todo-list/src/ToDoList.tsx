import "./ToDoList.css";
import { useReducer, useRef, useState } from "react";

type Task = {
  id: number;
  title: string;
  member: string;
  dueDate: string;
  complete: boolean;
};

type Action =
  | { type: "Add"; id: number; title: string; member: string; dueDate: string }
  | { type: "Toggle"; id: number }
  | { type: "Remove"; id: number };

function reducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case "Add":
      return [
        ...state,
        {
          id: action.id,
          title: action.title,
          member: action.member,
          dueDate: action.dueDate,
          complete: false,
        },
      ];

    case "Toggle":
      return state.map((item) =>
        item.id === action.id ? { ...item, complete: !item.complete } : item,
      );

    case "Remove":
      return state.filter((item) => item.id !== action.id);

    default:
      return state;
  }
}

export default function ToDoList() {
  const [list, dispatch] = useReducer(reducer, []);
  const [task, setTask] = useState({
    title: "",
    member: "",
    dueDate: "",
  });
  const count = useRef(1);

  function formatDate(value: string) {
    const date = new Date(value);
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const year = date.getFullYear();
    return `${month}/${day}/${year}`;
  }

  function handleAddAction() {
    if (!task.title.trim()) return;

    dispatch({
      type: "Add",
      id: count.current,
      title: task.title,
      member: task.member,
      dueDate: task.dueDate,
    });

    setTask({ title: "", member: "", dueDate: "" });
    count.current += 1;
  }

  function handleToggle(id: number) {
    dispatch({
      type: "Toggle",
      id: id,
    });
  }

  function handleRemove(id: number) {
    dispatch({
      type: "Remove",
      id: id,
    });
  }

  return (
    <>
      <div className="container">
        <div id="myDIV" className="header">
          <h2>My To Do List</h2>
          <div className="input-row">
            <input
              type="text"
              id="myInput"
              placeholder="Task..."
              onChange={(e) => setTask({ ...task, title: e.target.value })}
              value={task.title}
            />
            <input
              type="text"
              placeholder="Member"
              value={task.member}
              onChange={(e) => setTask({ ...task, member: e.target.value })}
            />
            <input
              type="date"
              onChange={(e) =>
                setTask({ ...task, dueDate: formatDate(e.target.value) })
              }
            />
            <span className="addBtn" onClick={handleAddAction}>
              Add
            </span>
          </div>
        </div>
        <ul id="myUL">
          {list.map((item) => (
            <li
              key={item.id}
              className={item.complete === true ? "checked" : ""}
              onClick={() => handleToggle(item.id)}
            >
              {item.title} - {item.member} - {item.dueDate}
              <span
                className="close"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(item.id);
                }}
              >
                &times;
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
