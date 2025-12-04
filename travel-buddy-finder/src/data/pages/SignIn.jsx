import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignIn({ setUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSignIn = (e) => {
    e.preventDefault();

    // saving new user details (frontend only)
    setUser({ name: name, email: email });

    alert("Account Created Successfully!");
    navigate("/login");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create Account</h1>

      <form style={{ maxWidth: "350px" }} onSubmit={handleSignIn}>
        <input
          type="text"
          placeholder="Full Name"
          required
          onChange={(e) => setName(e.target.value)}
        /><br/><br/>

        <input
          type="email"
          placeholder="Email"
          required
          onChange={(e) => setEmail(e.target.value)}
        /><br/><br/>

        <input
          type="password"
          placeholder="Password"
          required
          onChange={(e) => setPassword(e.target.value)}
        /><br/><br/>

        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}

export default SignIn;
