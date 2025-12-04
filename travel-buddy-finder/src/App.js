import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import AddBuddy from "./pages/AddBuddy";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

import "./App.css";

import SignIn from "./pages/SignIn";
  
import Chat from "./pages/chat";
import Wishlist from "./pages/Wishlist";

function App() {
  const [user, setUser] = useState(null);
  
  const handleLogout = () => {setUser(null);
  alert("Logged out!");
};


  return (
    <Router>
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/add">Add Buddy</Link>
        <Link to="/login">Login</Link>
        <Link to="/signin">Sign In</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/chat">Chat</Link>
        <Link to="/wishlist">Wishlist</Link>


        {user && (
        <button style={{ marginLeft: "20px" }} onClick={handleLogout}>
         Logout
       </button>
         )}

         <button
            style={{
            background: "red",
            padding: "8px 14px",
            borderRadius: "10px",
            color: "white",
            fontWeight: "bold"
           }}
         onClick={() => alert("SOS Alert Sent to Your Group!")}
          >
           SOS
         </button>


      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddBuddy />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/signin" element={<SignIn setUser={setUser} />} />
        <Route path="/profile" element={<Profile user={user} />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/wishlist" element={<Wishlist />} />

      </Routes>
    </Router>
  );
}

export default App;

