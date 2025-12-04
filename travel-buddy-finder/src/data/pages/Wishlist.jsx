import React, { useState } from "react";

function Wishlist() {
  const [place, setPlace] = useState("");
  const [list, setList] = useState([]);

  const addPlace = () => {
    if (place.trim() === "") return;
    setList([...list, place]);
    setPlace("");
  };

  return (
    <div className="page-container">
      <h1>Travel Wishlist 🌴</h1>

      <input
        type="text"
        placeholder="Add place..."
        value={place}
        onChange={(e) => setPlace(e.target.value)}
      />

      <br /><br />
      <button onClick={addPlace}>Add</button>

      <ul>
        {list.map((item, index) => (
          <li key={index} style={{ marginTop: "10px", fontSize: "18px" }}>
            ⭐ {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Wishlist;
