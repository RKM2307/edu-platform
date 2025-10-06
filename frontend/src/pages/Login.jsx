import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token); // save JWT
      alert("Login successful!");
      navigate("/"); // redirect to homepage
    } catch (err) {
      alert(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={{ margin: "5px 0", padding: "10px", borderRadius: "10px" }} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required style={{ margin: "5px 0", padding: "10px", borderRadius: "10px" }} />
        <button type="submit" style={{ marginTop: "10px", padding: "10px", backgroundColor: "#2563eb", color: "white", border: "none", borderRadius: "50px" }}>Login</button>
      </form>
    </div>
  );
}
