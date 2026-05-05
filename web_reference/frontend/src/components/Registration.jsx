import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Registration.css";
import pharmaLogo from "../assets/pharma_logo.webp"; // Make sure this image exists

const PharmaRegisterPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    mobile: "",
    address: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  const { name, email, password, confirmPassword, mobile, address } = formData;

  if (!name || !email || !password || !confirmPassword || !mobile || !address) {
    alert("Please fill all fields!");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/registration/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, confirmPassword, mobile, address }),
    });

    const data = await response.json();

    if (response.ok) {
      alert("Registration successful!");

      // ✅ Save user details and token if returned from backend
      if (data.user && data.token) {
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token);
      } else {
        // ✅ If backend doesn’t return token, still store user info
        localStorage.setItem("user", JSON.stringify({ name, email, mobile, address }));
      }

      // ✅ Redirect directly to dashboard
      navigate("/user-dashboard");
    } else {
      alert(data.message || "Registration failed!");
    }
  } catch (error) {
    alert("Server error: " + error.message);
  }
};



  return (
  <div className="pharma-register-page">  {/* new wrapper */}
    <div className="pharma-register-container">
      <div className="pharma-register-logo-box">
        <img src={pharmaLogo} alt="PharmaPulse Logo" />
      </div>

      <div className="pharma-register-form-box">
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit}>
          <div className="pharma-register-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="pharma-register-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="pharma-register-group">
            <label htmlFor="password">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <i
              className={`fa-solid ${
                showPassword ? "fa-eye-slash" : "fa-eye"
              } pharma-register-toggle`}
              onClick={() => setShowPassword(!showPassword)}
            ></i>
          </div>

          <div className="pharma-register-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type={showConfirm ? "text" : "password"}
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
            <i
              className={`fa-solid ${
                showConfirm ? "fa-eye-slash" : "fa-eye"
              } pharma-register-toggle`}
              onClick={() => setShowConfirm(!showConfirm)}
            ></i>
          </div>

          <div className="pharma-register-group">
            <label htmlFor="mobile">Mobile Number</label>
            <input
              type="tel"
              id="mobile"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              required
            />
          </div>

          <div className="pharma-register-group">
            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit">Register</button>
          <p className="pharma-register-login-link">
            Already have an account?{" "}
            <span onClick={() => navigate("/user-login")}>Login here</span>
          </p>
        </form>
      </div>
    </div>
  </div>
);

};

export default PharmaRegisterPage;

