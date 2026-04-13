import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    try {
      await api.post("/api/auth/register", { username, password });
      alert("Registered successfully");
      navigate("/login");
    } catch (error) {
      const message = error.response?.data?.message || "Registration failed";
      setErrorMsg(message);
    }
  };

  return (
    <div className="card auth-card">
      <h2>Create Employee Account</h2>
      <p className="sub-text">Create account and then login with same user id</p>
      <form onSubmit={handleRegister}>
        <label>User ID</label>
        <input value={username} onChange={(e) => setUsername(e.target.value)} />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {errorMsg && <p className="error">{errorMsg}</p>}
        <button className="btn-login" type="submit">Register</button>
      </form>

      <p className="hint auth-link">
        Already registered? <Link to="/login">Go to login</Link>
      </p>
    </div>
  );
}
