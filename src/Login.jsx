
// Importing React
import React from "react";

// Importing useForm
import { useForm } from "react-hook-form";

// Importing useNavigate
import { useNavigate } from "react-router-dom";

// Importing CSS
import "./Login.css";

// Creating Login component
function Login() {

  const { register, handleSubmit, reset } = useForm();

  const navigate = useNavigate();

  // Login Logic
  const loginLogics = (loginData) => {

    const registeredUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email &&
        user.password === loginData.password
    );

    if (validUser) {

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(validUser)
      );

      navigate("/veg");

      window.location.reload();

    } else {

      alert("Login Failed! Please check your email and password.");

    }
  };

  return (
    <div className="login-container">

      <form
        className="login-form"
        onSubmit={handleSubmit(loginLogics)}
      >

        <h2>Welcome Back!</h2>

        <p className="login-subtitle">
          Login to Fresh Mart
        </p>

        {/* Email Input */}
        <label>Email Address</label>

        <input
          type="email"
          placeholder="Enter Email Address"
          className="login-input"
          {...register("email", { required: true })}
        />

        {/* Password Input */}
        <label>Password</label>

        <input
          type="password"
          placeholder="Enter Password"
          className="login-input"
          {...register("password", { required: true })}
        />

        {/* Login Button */}
        <button type="submit" className="login-btn">
          Login
        </button>

        <p className="login-footer">
          Fresh Mart - Fresh Food, Healthy Life!
        </p>

      </form>

    </div>
  );
}

// Exporting Login component
export default Login;
