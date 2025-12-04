import React from "react";
import "./BuddyCard.css";

function BuddyCard({ buddy }) {
  return (
    <div className="card">
      <h2>{buddy.name}</h2>
      <p><strong>Destination:</strong> {buddy.destination}</p>
      <p><strong>Date:</strong> {buddy.date}</p>
      <p><strong>Interests:</strong> {buddy.interests}</p>
    </div>
  );
}

export default BuddyCard;
