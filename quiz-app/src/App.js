import { useState } from "react";
import "./index.css";

function App() {
  const questions = [
    {
      question: "Which keyword declares a block-scoped variable in ES6?",
      options: ["var", "let", "const", "define"],
      answer: 1
    },
    {
      question: "Which method is used to fetch data asynchronously?",
      options: ["setTimeout", "fetch()", "map()", "alert()"],
      answer: 1
    },
    {
      question: "What does DOM stand for?",
      options: [
        "Document Object Model",
        "Data Object Method",
        "Dynamic Output Module",
        "Document Oriented Mapping"
      ],
      answer: 0
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selected, setSelected] = useState(null);

  function handleAnswer(index) {
    setSelected(index);
    if (index === questions[currentIndex].answer) {
      setScore(score + 1);
    }
  }

  function nextQuestion() {
    setSelected(null);
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowResult(true);
    }
  }

  function restartQuiz() {
    setCurrentIndex(0);
    setScore(0);
    setShowResult(false);
    setSelected(null);
  }

  return (
    <div className="quiz-wrapper">
      <div className="quiz-box">
        <h1 className="title">JavaScript Quiz</h1>

        {showResult ? (
          <div className="result-box">
            <h2>Your Score</h2>
            <p>{score} / {questions.length}</p>
            <button onClick={restartQuiz}>Restart Quiz</button>
          </div>
        ) : (
          <>
            <h2 className="question">{questions[currentIndex].question}</h2>

            <div className="options">
              {questions[currentIndex].options.map((opt, index) => (
                <button
                  key={index}
                  className={`option-btn ${
                    selected === index ? "active" : ""
                  }`}
                  onClick={() => handleAnswer(index)}
                  disabled={selected !== null}
                >
                  {opt}
                </button>
              ))}
            </div>

            <button
              className="next-btn"
              onClick={nextQuestion}
              disabled={selected === null}
            >
              Next
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
