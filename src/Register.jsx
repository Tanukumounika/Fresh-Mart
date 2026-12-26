// Import React
import React from "react";

// Import useForm from React Hook Form
import { useForm } from "react-hook-form";
import "./Register.css";


function Register() {

  // useForm() provides three important functions
  const { register, handleSubmit, reset } = useForm();

  // This function executes when the user submits the registration form
  let registerLogics = (userdata) => {

    // Get the existing users from Local Storage
    // JSON.parse() converts stored string data into a JavaScript array
    // If no users are available, create an empty array
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Add the newly registered user's details to the existing array
    users.push(userdata);

    // Store the updated users array in Local Storage
    // JSON.stringify() converts the array into a string
    localStorage.setItem("users", JSON.stringify(users));

    // Display registration success message
    alert("Registration successful!");

    // Clear all input fields after successful registration
    reset();
  };

  return (
    <>
      {/* Form submits data to registerLogics */}
      <form onSubmit={handleSubmit(registerLogics)}>

        {/* Username input field */}
        <input
          type="text"
          placeholder="Enter User name"
          {...register("name", { required: true })}
        />
        <br></br>

        {/* Password input field */}
        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })}
        />
        <br></br>

        {/* Email input field */}
        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })}
        />
        <br></br>

        {/* Phone number input field */}
        <input
          type="number"
          placeholder="Phone Number"
          {...register("phone", { required: true })}
        />
        <br></br>

        {/* Submit button */}
        <button type="submit">Register</button>

      </form>
    </>
  );
}

// Export Register component
export default Register;