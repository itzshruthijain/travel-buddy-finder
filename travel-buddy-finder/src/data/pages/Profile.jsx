import React from "react";

function Profile({ user }) {
  if (!user) {
    return <h2 style={{ padding: "20px" }}>Please login to see your profile.</h2>;
  }
 
  if (!user) {
  return (
    <h2 style={{ padding: "20px", textAlign: "center" }}>
      Please login to view your profile 💗
    </h2>
  );
  }
  
  return (
    <div style={{ padding: "20px" }}>
      <h1>User Profile</h1>

      <div
        style={{
          background: "white",
          padding: "20px",
          maxWidth: "350px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)"
        }}
      >
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>
    </div>

  );
}

export default Profile;
