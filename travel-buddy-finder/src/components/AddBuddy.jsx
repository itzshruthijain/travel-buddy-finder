import React, { useState } from "react";

function AddBuddy() {
  const [form, setForm] = useState({
    name: "",
    destination: "",
    date: "",
    interests: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Buddy Added:\n" + JSON.stringify(form, null, 2));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Add Travel Buddy</h1>

      <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          onChange={handleChange}
          required
        /><br/><br/>

        <input
          type="text"
          name="destination"
          placeholder="Destination"
          onChange={handleChange}
          required
        /><br/><br/>

        <input
          type="date"
          name="date"
          onChange={handleChange}
          required
        /><br/><br/>

         <input
           type="number"
           name="budget"
           placeholder="Trip Budget (₹)"
           onChange={handleChange}
           required
         /><br/><br/>
         
         <textarea
           name="interests"
           placeholder="Trip Description"
           style={{ width: "100%", height: "80px", padding: "10px" }}
           onChange={handleChange}
           required
           ></textarea>
           <br /><br />
    
        <button type="submit">Add Buddy</button>
      </form>
    </div>
  );
}

export default AddBuddy;
