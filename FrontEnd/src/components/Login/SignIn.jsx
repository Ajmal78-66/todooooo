import { useState, useEffect } from "react";
import "./index.css";
import api from "../../lib/api";
import { Link, useNavigate } from "react-router-dom";

export default function Sign(props) {
  const navigate = useNavigate();

  const [UserName, SetUserName] = useState("");
  const [Password, SetPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/todo");
    }
  }, [navigate]);

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (!UserName.trim() && !Password) {
      setError("Enter username and password");
      return;
    }

    if (!UserName.trim()) {
      setError("Enter username");
      return;
    }

    if (!Password) {
      setError("Enter password");
      return;
    }

    try {
      const res = await api.post(props.api, { UserName, Password });

      if (res.data.message === "Login successful") {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("userId", res.data.user._id);
        navigate("/todo");
        return;
      }

      if (res.data.message === "Signup successful") {
        navigate("/");
        return;
      }

      setError(res.data.message || "Something went wrong");
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || "Request failed");
    }
  };

  return (
    <div>
      <div id="main">
        <form onSubmit={submit}>
          <h1> NEXOS {props.name}</h1>
          <input
            type="text"
            id="UserName"
            placeholder="Enter UserName"
            name="UserName"
            value={UserName}
            onChange={(e) => SetUserName(e.target.value)}
          />
          <br />
          <input
            type="password"
            id="password"
            placeholder="password"
            name="Password"
            value={Password}
            onChange={(e) => SetPassword(e.target.value)}
          />
          <br />
          {error && <p style={{ color: "red" }}>{error}</p>}
          <button id="Sing_In" type="submit">
            {props.buttons}
          </button>
          <Link
            to={props.login === "Sign Up" ? "/Signup" : "/"}
            id="link"
          >
            {props.login}
          </Link>
        </form>
      </div>
    </div>
  );
}
