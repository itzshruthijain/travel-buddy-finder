import React, { useState } from "react";

function Chat() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const sendMessage = () => {
    if (!text) return;
    setMessages([...messages, text]);
    setText("");
  };

  return (
    <div className="page-container">
      <h1>Travel Buddy Chat 💬</h1>

      <div
        style={{
          background: "white",
          padding: "20px",
          height: "300px",
          borderRadius: "10px",
          border: "2px solid #f7c8e0",
          overflowY: "scroll",
          marginBottom: "20px"
        }}
      >
        {messages.map((msg, index) => (
          <p key={index} style={{ background: "#fde0f0", padding: "10px", borderRadius: "8px" }}>
            {msg}
          </p>
        ))}
      </div>

      <input
        type="text"
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <br /><br />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default Chat;
