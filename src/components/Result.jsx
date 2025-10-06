import React from "react";

function Result({ score, total, restart }) {
  return (
    <div className="text-center space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Quiz Finished 🎉</h2>
      <p className="text-lg text-gray-700">
        You scored <span className="font-bold">{score}</span> out of {total}
      </p>
      <button
        onClick={restart}
        className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl shadow-md hover:bg-indigo-700 transition"
      >
        Restart Quiz
      </button>
    </div>
  );
}

export default Result;
