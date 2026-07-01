import { useState, useEffect } from "react";
import "./style.css";
import { useNavigate } from "react-router-dom";
import { TiTick } from "react-icons/ti";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import axios from "axios"

;


export default function ToDo() {
  const navigate = useNavigate();

  const [todo, setTodo] = useState([]); 
  const [input, setInput] = useState("");

  // ------------------ GET TODOS ------------------
  const GetTodo = async () => {
    try {
      const res = await axios.get("http://localhost:8998/todos");

      console.log("BACKEND RETURN:", res.data);

      if (Array.isArray(res.data)) {
        setTodo(res.data);
      } else {
        setTodo([]);
      }
    } catch (err) {
      console.log("GET ERROR:", err);
      setTodo([]);
    }
  };

  // ------------------ ADD TODO ------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    await axios.post("http://localhost:8998/todos", { text: input });
    setInput("");
    GetTodo();
  };

  // ------------------ UPDATE TODO ------------------
  const update = async (id, oldText) => {
    const newText = window.prompt("Edit task:", oldText);
    if (!newText || !newText.trim()) return;

    await axios.put(`http://localhost:8998/todos/${id}`, {
      text: newText,
    });

    GetTodo();
  };

  // ------------------ COMPLETE TODO ------------------
  const completeTodo = async (id, currentState) => {
    await axios.put(`http://localhost:8998/todos/${id}`, {
      completed: !currentState,
    });

    GetTodo();
  };

  // ------------------ DELETE TODO ------------------
  const deleteTodo = async (id) => {
    await axios.delete(`http://localhost:8998/todos/${id}`);
    GetTodo();
  };

  // ------------------ CHECK TOKEN + LOAD TODOS ------------------
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");   // redirect if not logged in
      return;
    }

    const loadData = async () => {
      await GetTodo();
    };

    loadData();
  }, [navigate]);

  // ------------------ UI ------------------
  return (
    <div id="todo-page">
      <div id="Main">
        <div id="todo" className="bg">
          <h1>To Do List</h1>

          {/* ADD INPUT */}
          <form onSubmit={handleSubmit}>
            <input
              value={input}
              type="text"
              placeholder="Add a task..."
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit">Add</button>
          </form>

          {/* LIST TODOS */}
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
                  {/* COMPLETE */}
                  <TiTick
                    className="edit-icon"
                    onClick={() => completeTodo(item._id, item.completed)}
                  />

                  {/* EDIT */}
                  <FaEdit
                    className="add-icon"
                    onClick={() => update(item._id, item.text)}
                  />

                  {/* DELETE */}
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
