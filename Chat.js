import React, { useState } from "react";

function Chat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);

  const sendQuestion = async () => {
    if (!question) return;

    const userMessage = { type: "user", text: question };
    setMessages([...messages, userMessage]);

    try {
      const res = await fetch("http://127.0.0.1:5000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      const data = await res.json();

      const botMessage = {
        type: "bot",
        text: data.answer,
        source: data.source,
      };

      setMessages((prev) => [...prev, botMessage]);
      setQuestion("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>AI Chat</h2>

      <div style={{ marginBottom: "20px" }}>
        {messages.map((msg, index) => (
          <div key={index}>
            <strong>{msg.type === "user" ? "You" : "AI"}:</strong> {msg.text}
            {msg.source && <small> ({msg.source})</small>}
          </div>
        ))}
      </div>

      <input
        type="text"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask something..."
      />
      <button onClick={sendQuestion}>Send</button>
    </div>
  );
}

export default Chat;