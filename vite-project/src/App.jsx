import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [Age, setAge] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Info</h2>

      <input
        type="text"
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        type="email"
        placeholder="Enter Email address"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />
      <input
        type="number"
        placeholder="Enter Age"
        onChange={(e) => setAge(e.target.value)}
      />
      <br /><br />

      <button onClick={handleSubmit}>Submit</button>

      {submitted && (
        <div
          style={{
            border: "1px solid black",
            width: "250px",
            margin: "20px auto",
            padding: "11px",
          }}
        >
          <h3>Name-{name}</h3>
          <p>Email: {email}</p>
          <p>Age: {Age}</p>
        </div>
      )}
    </div>
  );
}

export default App;
