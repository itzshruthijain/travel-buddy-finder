import React, { useState } from "react";
import buddiesData from "../data/buddies";
import BuddyCard from "./BuddyCard";

function Home() {
  const [search, setSearch] = useState("");

  const filtered = buddiesData.filter(buddy =>
  buddy.destination.toLowerCase().includes(search.toLowerCase())
);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Travel Buddy Finder</h1>

      <input
        type="text"
        placeholder="Search destination..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          width: "300px",
          padding: "10px",
          marginBottom: "20px",
        }}
      />

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {filtered.map(buddy => (
          <BuddyCard key={buddy.id} buddy={buddy} />
        ))}
      </div>
    </div>
  );
}

export default Home;
