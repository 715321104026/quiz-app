import React, { useEffect, useState } from "react";

function QuizCard({ data, current, total, handleAnswer }) {
  
  return (
    <>
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-800">
        Question {current + 1} of {total}
      </h2>
      <p className="text-lg font-medium text-gray-700">{data.question}</p>

      <div className="grid gap-4">
        {data.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(option === data.answer)}
            className="w-full py-3 px-4 text-left border rounded-xl bg-gray-100 hover:bg-indigo-500 hover:text-white transition duration-200"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
    </>
  );
}

export default QuizCard;



