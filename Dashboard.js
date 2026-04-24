import React, { useState, useEffect } from "react";
import "../styles/dashboard.css";
import { FaRobot, FaChartLine, FaLightbulb, FaTrophy, FaQuestionCircle, FaChartPie } from "react-icons/fa";

function Dashboard() {
  // Stats state
  const [quizzesTaken, setQuizzesTaken] = useState(0);
  const [avgScore, setAvgScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);

  // ✅ AI Chat state
  const [question, setQuestion] = useState("");
  const [chat, setChat] = useState([]);

  // ✅ Quiz state
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("");

  useEffect(() => {
    let qt = 0;
    let as = 0;
    let tq = 0;
    const interval = setInterval(() => {
      if (qt < 12) setQuizzesTaken(++qt);
      if (as < 78) setAvgScore(++as);
      if (tq < 36) setTotalQuestions(++tq);
      if (qt >= 12 && as >= 78 && tq >= 36) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // ✅ AI Chat function
  const sendQuestion = async () => {
    if (!question) return;

    const userMsg = { type: "user", text: question };
    setChat((prev) => [...prev, userMsg]);

    try {
      const res = await fetch("http://127.0.0.1:5000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      const data = await res.json();

      const botMsg = {
        type: "bot",
        text: data.answer,
      };

      setChat((prev) => [...prev, botMsg]);
      setQuestion("");
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ UPDATED Quiz function (IMPORTANT CHANGE)
  const generateQuiz = async () => {
    if (!topic || !difficulty) {
      alert("Please enter topic and select difficulty");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:5000/generate-quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic, difficulty }),
      });

      const data = await res.json();

      // ✅ Store quiz data
      localStorage.setItem("quizData", JSON.stringify(data.quiz));

      // ✅ Redirect to Quiz Page
      window.location.href = "/quiz";

    } catch (error) {
      console.error("Error fetching quiz:", error);
    }
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">DASHBOARD</h1>
        <p className="dashboard-tagline">
          Track your progress and explore AI-powered learning features.
        </p>
      </div>

      {/* 
      {/* Stats */}
{/*
<div className="dashboard-stats">
  <div className="stat-card stat-dark">
    <FaTrophy className="stat-icon" />
    <h2>{quizzesTaken}</h2>
    <p>Quizzes Taken</p>
  </div>
  <div className="stat-card stat-dark">
    <FaQuestionCircle className="stat-icon" />
    <h2>{avgScore}%</h2>
    <p>Average Score</p>
  </div>
  <div className="stat-card stat-dark">
    <FaChartPie className="stat-icon" />
    <h2>{totalQuestions}</h2>
    <p>Total Questions</p>
  </div>
</div>
*/}
      {/* Feature Cards */}
      <div className="dashboard-features">

        {/* ✅ QUIZ GENERATOR */}
        <div className="feature-card">
          <FaRobot size={50} className="feature-icon" />
          <h3>AI Quiz Generator</h3>
          <p>Generate quizzes based on any topic. Choose difficulty and get instant AI questions.</p>

          <input
            type="text"
            placeholder="Enter topic..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />

          <div className="difficulty-buttons">
            <button className="easy" onClick={() => setDifficulty("easy")}>Easy</button>
            <button className="medium" onClick={() => setDifficulty("medium")}>Medium</button>
            <button className="hard" onClick={() => setDifficulty("hard")}>Hard</button>
          </div>

          <button className="generate-btn" onClick={generateQuiz}>
            Generate Quiz
          </button>
        </div>

        {/* Analytics */}
        <div className="feature-card">
          <FaChartLine size={50} className="feature-icon" />
          <h3>Performance Analytics</h3>
          <button className="view-btn">View Analytics</button>
        </div>

        {/* Recommendations */}
        <div className="feature-card">
          <FaLightbulb size={50} className="feature-icon" />
          <h3>Smart Recommendations</h3>
          <button className="recommend-btn">Explore Recommendations</button>
        </div>

        {/* ✅ AI Chat */}
        <div className="feature-card">
          <FaRobot size={50} className="feature-icon" />
          <h3>AI Chat Assistant</h3>

          <div style={{ marginBottom: "15px", maxHeight: "150px", overflowY: "auto" }}>
            {chat.map((msg, i) => (
              <div key={i}>
                <strong>{msg.type === "user" ? "👤 You" : "🤖 AI"}:</strong> {msg.text}
              </div>
            ))}
          </div>

          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask something..."
          />

          <button className="generate-btn" onClick={sendQuestion}>
            Ask
          </button>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;