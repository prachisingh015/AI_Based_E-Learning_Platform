import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/home.css"; // Reusing your CSS

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Simple login logic for demo
    if (email && password) {
      localStorage.setItem("isLoggedIn", true);
      alert("Login successful!");
      navigate("/dashboard"); // Redirect to dashboard after login
    } else {
      alert("Please enter email and password");
    }
  };

  return (
    <div className="home-container">
      <section className="hero">
        <h1 className="hero-title">Login</h1>
        <p className="hero-subtitle">
          Access your AI Study Dashboard
        </p>

        <form
          onSubmit={handleLogin}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              padding: "15px 20px",
              fontSize: "1rem",
              borderRadius: "12px",
              border: "1px solid #ccc",
              width: "300px",
            }}
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              padding: "15px 20px",
              fontSize: "1rem",
              borderRadius: "12px",
              border: "1px solid #ccc",
              width: "300px",
            }}
          />

          {/* Buttons */}
          <div style={{ display: "flex", gap: "15px" }}>
            <button type="submit" className="login-btn btn">
              Login
            </button>
            <button
              type="button"
              className="register-btn btn"
              onClick={() => navigate("/register")}
            >
              Register
            </button>
          </div>

          <p style={{ color: "#fff", marginTop: "15px" }}>
            Don't have an account?{" "}
            <span
              style={{ color: "#FFC107", cursor: "pointer" }}
              onClick={() => navigate("/register")}
            >
              Sign Up
            </span>
          </p>
        </form>
      </section>
    </div>
  );
}

export default Login;