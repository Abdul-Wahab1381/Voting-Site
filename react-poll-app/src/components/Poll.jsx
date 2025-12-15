import React from "react";
import ResultsChart from "./ResultsCharts";

export default function Poll({ poll, onUpdate }) {
  const vote = (index) => {
    const updated = { ...poll };
    updated.options[index].votes += 1;
    onUpdate(updated);
  };

  return (
    <div className="bg-white/90 backdrop-blur-xl p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 mb-8">
      
      <h3 className="text-2xl font-bold mb-4 text-gray-800">
        {poll.title}
      </h3>

      <div className="space-y-3">
        {poll.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => vote(i)}
            className="w-full text-left px-4 py-3 rounded-xl border border-gray-300 bg-gray-50 hover:bg-blue-600 hover:text-white transition-all font-medium"
          >
            {opt.text}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <ResultsChart poll={poll} />
      </div>

    </div>
  );
}
