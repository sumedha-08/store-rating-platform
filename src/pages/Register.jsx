import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const validateForm = () => {
    if (name.length < 20 || name.length > 60) {
      alert("Name must be 20-60 characters");
      return false;
    }
    if (address.length > 400) {
      alert("Address must be max 400 characters");
      return false;
    }
    if (password.length < 8 || password.length > 16) {
      alert("Password must be 8-16 characters");
      return false;
    }
    if (!/[A-Z]/.test(password) || !/[!@#$%^&*]/.test(password)) {
      alert("Password must include at least one uppercase letter and one special character");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Invalid email format");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      await API.post("/auth/register", {
        name,
        email,
        address,
        password,
      });
      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      alert("Registration failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Name (20-60 chars)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div style={{ marginTop: "10px" }}>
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
            type="text"
            placeholder="Address (max 400 chars)"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>
        <div style={{ marginTop: "10px" }}>
          <input
            type="password"
            placeholder="Password (8-16 chars, 1 upper, 1 special)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div style={{ marginTop: "15px" }}>
          <button type="submit">Register</button>
        </div>
      </form>
    </div>
  );
}

export default Register;
