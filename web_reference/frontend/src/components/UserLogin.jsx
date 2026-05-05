import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/UserLogin.css";
import logo from "../assets/pharma_logo.webp"; // adjust path if needed
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

function UserLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:5000/api/login/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      alert("Login successful!");
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("token", data.token);
      navigate("/user-dashboard");
    } else {
      alert(data.message || "Login failed!");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Something went wrong!");
  }
};


  return (
    <div className="userlogin-body">
      <div className="userlogin-container">
        <div className="userlogin-logo">
          <img src={logo} alt="PharmaPulse Logo" />
        </div>
        <h2>User Login</h2>

        <form onSubmit={handleLogin}>
          <div className="userlogin-form-group">
            <input
              type="email"
              className="userlogin-input-box"
              placeholder="Username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="userlogin-form-group">
            <input
              type={showPassword ? "text" : "password"}
              className="userlogin-input-box"
              id="userlogin-password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <FontAwesomeIcon
              icon={showPassword ? faEyeSlash : faEye}
              className="userlogin-toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>

          <button type="submit" className="userlogin-btn">
            Login
          </button>
        </form>

        <p className="userlogin-register-link">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/registration")}
            className="userlogin-link"
          >
            Register here
          </span>
        </p>
      </div>
    </div>
  );
}

export default UserLogin;
