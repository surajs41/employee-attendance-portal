import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    try {
      const response = await api.post("/api/auth/login", { username, password });
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      navigate("/");
    } catch (error) {
      const message = error.response?.data?.message || "Login failed";
      setErrorMsg(message);
    }
  };

  return (
    <div className="card auth-card">
      <h2>Employee Login</h2>
      <p className="sub-text">Login to continue your daily attendance flow</p>
      <form onSubmit={handleLogin}>
        <label>User ID</label>
        <input value={username} onChange={(e) => setUsername(e.target.value)} />
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errorMsg && <p className="error">{errorMsg}</p>}
        <button className="btn-login" type="submit">Login</button>
      </form>
      <p className="hint">Try: employee1 / admin123</p>
      <p className="hint auth-link">
        New employee? <Link to="/register">Create account</Link>
      </p>
    </div>
  );
}
