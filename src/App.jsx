import React, { useState } from "react";
import QuizCard from "./components/QuizCard";
import Result from "./components/Result";
import { questions } from "./data/questions";

function App() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (isCorrect) => {
    if (isCorrect) setScore(score + 1);

    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      setFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-4">
      <div className="w-full max-w-xl bg-white shadow-2xl rounded-2xl p-6">
        {!finished ? (
          <QuizCard
            data={questions[current]}
            current={current}
            total={questions.length}
            handleAnswer={handleAnswer}
          />
        ) : (
          <Result score={score} total={questions.length} restart={restartQuiz} />
        )}
      </div>
    </div>
  );
}

export default App;
