import React from "react";

function Result() {
  const score = localStorage.getItem("score");
  const total = localStorage.getItem("total");

  return (
    <div style={{ padding: "20px" }}>
      <h2>🎉 Result</h2>
      <h3>Your Score: {score} / {total}</h3>
    </div>
  );
}

export default Result;