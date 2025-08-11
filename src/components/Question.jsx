import React, { useState } from "react";

export default function Question({ questionsArray }) {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [score, setScore] = useState(null);

  function handleSelect(questionIndex, answer) {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIndex]: answer
    }));
  }

  function checkScore() {
    let count = 0;
    questionsArray.forEach((q, i) => {
      if (selectedAnswers[i] === q.correct_answer) {
        count++;
      }
    });
    setScore(count);
  }

  return (
    <div className="quiz-container">
      {questionsArray.map((item, index) => {
        const allAnswers = [...item.incorrect_answers, item.correct_answer];
        const shuffledAnswers = allAnswers.sort(() => Math.random() - 0.5);

        return (
          <div key={index} className="question-card">
            <h2 className="question-text">{item.question}</h2>
            <div className="answers">
              {shuffledAnswers.map((answer, i) => (
                <label key={i} className="answer-option">
                  <input
                    type="radio"
                    name={`question-${index}`}
                    value={answer}
                    checked={selectedAnswers[index] === answer}
                    onChange={() => handleSelect(index, answer)}
                  />
                  {answer}
                </label>
              ))}
            </div>
          </div>
        );
      })}

      <button className="check-btn" onClick={checkScore}>
        Check Answers
      </button>

      {score !== null && (
        <p className="score-text">
          You got {score} / {questionsArray.length} correct 🎉
        </p>
      )}
    </div>
  );
}
