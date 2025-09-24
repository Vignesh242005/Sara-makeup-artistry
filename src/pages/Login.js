import React, { useState } from "react";
import axios from "axios";
import "./Auth.css";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post("http://localhost:5000/api/auth/login", formData);

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("userEmail", formData.email);

    // Assuming your backend sends user role with the token payload or separately
    // Adjust this if your backend sends role inside res.data.role, else decode JWT if needed
    const userRole = res.data.role; // example - backend must provide this!

    localStorage.setItem("userRole", userRole);

    alert("Login successful!");

    if (userRole === "admin") {
      window.location.href = "/admin";
    } else {
      window.location.href = "/booking";
    }
  } catch (err) {
    alert("Login failed: " + (err.response?.data?.message || "Server error"));
  }
};



  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />
          <button type="submit">Login</button>
        </form>
        <p>
          Don’t have an account? <a href="/signup">Sign Up</a>
        </p>
      </div>
    </div>
  );
}

export default Login;
