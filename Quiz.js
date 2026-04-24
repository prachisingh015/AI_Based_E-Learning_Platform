import React, { useState, useEffect } from "react";

function Quiz() {
  const [quiz, setQuiz] = useState([]);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    const storedQuiz = JSON.parse(localStorage.getItem("quizData"));
    if (storedQuiz) setQuiz(storedQuiz);
  }, []);

  const handleOptionChange = (qIndex, option) => {
    setAnswers({ ...answers, [qIndex]: option });
  };

  const submitQuiz = () => {
    let score = 0;

    quiz.forEach((q, index) => {
      if (answers[index] === q.answer) {
        score++;
      }
    });

    localStorage.setItem("score", score);
    localStorage.setItem("total", quiz.length);

    window.location.href = "/result";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📝 Quiz</h2>

      {quiz.map((q, index) => (
        <div key={index} style={{ marginBottom: "20px" }}>
          <p><strong>Q{index + 1}:</strong> {q.question}</p>

          {q.options.map((opt, i) => (
            <div key={i}>
              <label>
                <input
                  type="radio"
                  name={`question-${index}`}
                  value={opt}
                  onChange={() => handleOptionChange(index, opt)}
                />
                {opt}
              </label>
            </div>
          ))}
        </div>
      ))}

      <button onClick={submitQuiz}>Submit Quiz</button>
    </div>
  );
}

export default Quiz;