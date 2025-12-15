import React, { useState } from "react";

export default function CreatePoll({ onCreate }) {
  const [title, setTitle] = useState("");
  const [options, setOptions] = useState(["", ""]);

  const addOption = () => setOptions([...options, ""]);

  const create = () => {
    if (!title.trim()) return alert("Enter a poll title!");

    const poll = {
      id: Date.now(),
      title,
      options: options
        .filter((o) => o.trim() !== "")
        .map((o) => ({ text: o, votes: 0 })),
    };

    onCreate(poll);

    setTitle("");
    setOptions(["", ""]);
  };

  return (
    <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl shadow-md mb-10 border border-gray-200">

      <h2 className="text-xl font-bold mb-4">Create a New Poll</h2>

      <input
        type="text"
        placeholder="Poll Title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-3 mb-4 bg-gray-100 rounded-xl border border-gray-300"
      />

      <div className="space-y-3">
        {options.map((opt, i) => (
          <input
            key={i}
            type="text"
            placeholder={`Option ${i + 1}`}
            value={opt}
            onChange={(e) => {
              const copy = [...options];
              copy[i] = e.target.value;
              setOptions(copy);
            }}
            className="w-full p-3 bg-gray-100 rounded-xl border border-gray-300"
          />
        ))}
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={addOption}
          className="px-4 py-2 bg-gray-800 text-white rounded-xl hover:bg-gray-900 transition"
        >
          + Add Option
        </button>

        <button
          onClick={create}
          className="flex-1 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
        >
          Create Poll
        </button>
      </div>
    </div>
  );
}
