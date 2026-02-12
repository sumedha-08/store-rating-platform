import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      const { token, role } = res.data;

      console.log("LOGIN SUCCESS 👉", res.data);

      // Save token + role
      login(token, role);

      // IMPORTANT: roles are uppercase in DB
      if (role === "ADMIN") {
        navigate("/admin");
      } else if (role === "STORE_OWNER") {
        navigate("/owner");
      } else {
        navigate("/user");
      }

    } catch (err) {
      console.log("LOGIN ERROR 👉", err.response?.data || err.message);
      alert("Invalid credentials");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div style={{ marginTop: "15px" }}>
          <button type="submit">Login</button>
        </div>
        <div style={{ marginTop: "10px" }}>
          <a href="/register">Don't have an account? Register</a>
        </div>
      </form>
    </div>
  );
}

export default Login;
