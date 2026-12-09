import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signupUser, getUserData } from "../utils/storage";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [details, setDetails] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    const normUsername = username.trim().toLowerCase();

    if (!normUsername) {
      alert("Please enter a valid username.");
      return;
    }

    const existingUser = getUserData(normUsername);

    if (existingUser) {
      alert("Username already exists. Please choose a different username.");
    } else {
      signupUser(normUsername, details || {});
      alert("Signup successful! Please log in.");
      navigate("/login");
    }
  };

  return (
    <div className="container">
      <h2>Signup</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      {/* Optional Details Field */}
      {/* 
      <textarea
        placeholder="Enter your emergency details"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
      />
      */}

      <button onClick={handleSignup}>Signup</button>
    </div>
  );
};

export default Signup;
