import { useState } from "react";

export default function App() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");

  const handleSubmit = async () => {
    const res = await fetch("http://localhost:5000/api/query", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query }),
    });

    const data = await res.json();
    setAnswer(data.answer);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h2>Azure RAG Demo</h2>

      <input
        type="text"
        placeholder="Ask about HR, Travel, Admin..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: "400px", padding: "10px" }}
      />

      <br />
      <br />

      <button onClick={handleSubmit}>Ask</button>

      <h3>Answer:</h3>
      <p>{answer}</p>
    </div>
  );
}
