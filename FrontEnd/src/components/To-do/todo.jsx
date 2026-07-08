import { useState, useEffect, useCallback } from "react";
import "./style.css";
import { useNavigate } from "react-router-dom";
import { TiTick } from "react-icons/ti";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import api from "../../lib/api";

export default function ToDo() {
  const navigate = useNavigate();

  const [todo, setTodo] = useState([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const GetTodo = useCallback(async () => {
    try {
      const res = await api.get("/todos");

      if (Array.isArray(res.data)) {
        setTodo(res.data);
      } else {
        setTodo([]);
      }
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        navigate("/");
        return;
      }
      setError("Failed to load todos");
      setTodo([]);
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    try {
      await api.post("/todos", { text: input });
      setInput("");
      GetTodo();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to add todo");
    }
  };

  const update = async (id, oldText) => {
    const newText = window.prompt("Edit task:", oldText);
    if (!newText || !newText.trim()) return;

    try {
      await api.put(`/todos/${id}`, { text: newText });
      GetTodo();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to update todo");
    }
  };

  const completeTodo = async (id, currentState) => {
    try {
      await api.put(`/todos/${id}`, { completed: !currentState });
      GetTodo();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to update todo");
    }
  };

  const deleteTodo = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      GetTodo();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to delete todo");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    navigate("/");
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    const loadTodos = async () => {
      await GetTodo();
    };

    queueMicrotask(() => {
      void loadTodos();
    });
  }, [GetTodo, navigate]);

  return (
    <div id="todo-page">
      <div id="Main">
        <div id="todo" className="bg">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h1>To Do List</h1>
            <button type="button" onClick={logout}>
              Logout
            </button>
          </div>

          {error && <p style={{ color: "red" }}>{error}</p>}

          <form onSubmit={handleSubmit}>
            <input
              value={input}
              type="text"
              placeholder="Add a task..."
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit">Add</button>
          </form>

          <ul>
            {todo.map((item) => (
              <li key={item._id}>
                <span
                  style={{
                    textDecoration: item.completed ? "line-through" : "none",
                  }}
                >
                  {item.text}
                </span>

                <span className="todo-actions">
                  <TiTick
                    className="edit-icon"
                    onClick={() => completeTodo(item._id, item.completed)}
                  />
                  <FaEdit
                    className="add-icon"
                    onClick={() => update(item._id, item.text)}
                  />
                  <MdDelete
                    className="delete-icon"
                    onClick={() => deleteTodo(item._id)}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
