import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setAuthToken } from "../services/api";

const LoginPage = ({ setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // Mock users
    const mockUsers = [
      { email: "tech@example.com", password: "1234", role: "Technician" },
      { email: "dentist@example.com", password: "1234", role: "Dentist" },
    ];

    const user = mockUsers.find(u => u.email === email && u.password === password);
    if (!user) {
      alert("Login failed! Wrong email or password");
      return;
    }

    const token = "mock-jwt-token";
    setAuthToken(token);
    setUser(user);
    localStorage.setItem("user", JSON.stringify(user));

    if (user.role.toLowerCase() === "technician") navigate("/technician/upload");
    else navigate("/dentist");
  };

  return (
    <form onSubmit={handleLogin} style={{ padding: "2rem" }}>
      <h2>Login</h2>
      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required /><br/>
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required /><br/>
      <button type="submit">Login</button>
    </form>
  );
};

export default LoginPage;
