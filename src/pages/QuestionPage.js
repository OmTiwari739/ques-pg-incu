import React, { useState } from "react";
import "../LearnPage.css";

export default function QuestionPage() {
  const levels = ["Incomplete", "Debug", "Proper Statement"];
  const [currentLevel, setCurrentLevel] = useState(0);
  const [progress, setProgress] = useState([0, 0, 0]);
  const [selectedQuestion, setSelectedQuestion] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const questions = [
    "Question 1",
    "Question 2",
    "Question 3"
  ];

  const handleComplete = () => {
    const newProgress = [...progress];
    if (newProgress[currentLevel] < 3) {
      newProgress[currentLevel] += 1;
      setProgress(newProgress);
    }
  };

  return (
    <div className="page">
      {/* Progress Bar */}
      <div className="progress-bar">
        {levels.map((level, index) => {
          const percent = (progress[index] / 3) * 100;
          const isCompleted = progress[index] === 3;
          return (
            <div key={index} className="progress-item">
              <p
                className={`progress-label ${
                  isCompleted
                    ? "completed"
                    : index === currentLevel
                    ? "active"
                    : "inactive"
                }`}
              >
                {level}
              </p>
              <div className="progress-track">
                <div
                  className={`progress-fill ${
                    isCompleted ? "fill-complete" : "fill-active"
                  }`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Grid */}
      <div className="main-grid">
        {/* Sidebar */}
        <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="toggle-btn"
            id="menu"
          >
            {isSidebarOpen ? "Close Questions" : "☰"}
          </button>
        {/* <div
          className={`sidebar ${isSidebarOpen ? "sidebar-open" : "sidebar-closed"}`}
        >
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="toggle-btn"
          >
            {isSidebarOpen ? "Close Questions" : "☰"}
          </button>

          {isSidebarOpen &&
            questions.map((q, index) => (
              <button
                key={index}
                onClick={() => setSelectedQuestion(index)}
                className={`question-btn ${
                  selectedQuestion === index ? "question-active" : ""
                }`}
              >
                {q}
              </button>
            ))}
        </div> */}

        {/* Center Panel */}
        <div className="center-panel">
          <h2 className="panel-title">{questions[selectedQuestion]}</h2>
          <p className="panel-text">
            Here will be the question details and instructions for the student.
          </p>
        </div>

        {/* Coding Area */}
        <div className="coding-panel">
          <h2 className="panel-title">Coding Area</h2>
          <textarea
            className="code-editor"
            placeholder="Write your code here..."
          />
          <div className="button-row">
            <button className="btn run">Run</button>
            <button onClick={handleComplete} className="btn submit">
              Submit
            </button>
            <button className="btn visualize">Visualize</button>
          </div>
        </div>
      </div>
    </div>
  );
}
