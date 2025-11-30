import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  // ✅ Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) setTodos(saved);
  }, []);

  // ✅ Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo(e) {
    e.preventDefault();
    if (!text.trim()) return;

    setTodos([
      {
        id: Date.now(),
        title: text,
        completed: false
      },
      ...todos
    ]);

    setText("");
  }

  function toggleComplete(id) {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  function clearCompleted() {
    setTodos(todos.filter((t) => !t.completed));
  }

  function startEdit(todo) {
    setEditingId(todo.id);
    setEditText(todo.title);
  }

  function saveEdit(id) {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, title: editText } : t
      )
    );
    setEditingId(null);
  }

  const filteredTodos =
    filter === "active"
      ? todos.filter((t) => !t.completed)
      : filter === "completed"
      ? todos.filter((t) => t.completed)
      : todos;

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="todo-wrapper">
      <div className="todo-card">
        <h1>✅ To-Do List</h1>

        {/* ADD FORM */}
        <form onSubmit={addTodo} className="todo-form">
          <input
            type="text"
            placeholder="Add new task..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button>Add</button>
        </form>

        {/* FILTERS */}
        <div className="filters">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={filter === "active" ? "active" : ""}
            onClick={() => setFilter("active")}
          >
            Active
          </button>
          <button
            className={filter === "completed" ? "active" : ""}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>

        {/* TODO LIST */}
        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <li key={todo.id} className={todo.completed ? "done" : ""}>
              <button onClick={() => toggleComplete(todo.id)}>
                {todo.completed ? "✓" : "○"}
              </button>

              {editingId === todo.id ? (
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onBlur={() => saveEdit(todo.id)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && saveEdit(todo.id)
                  }
                  autoFocus
                />
              ) : (
                <span>{todo.title}</span>
              )}

              <div className="actions">
                <button onClick={() => startEdit(todo)}>Edit</button>
                <button onClick={() => deleteTodo(todo.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>

        {/* FOOTER */}
        <div className="footer">
          <span>{activeCount} active tasks</span>
          <button onClick={clearCompleted}>Clear Completed</button>
        </div>
      </div>
    </div>
  );
}

export default App;
