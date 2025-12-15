import { useState, useEffect } from "react";
import CreatePoll from "./components/Createpoll";
import PollList from "./components/PollList";
import { loadPolls, savePolls } from "./utils/storage";
import React from "react";


export default function App() {
  const [polls, setPolls] = useState([]);

  useEffect(() => {
    setPolls(loadPolls());
  }, []);

  const addPoll = (poll) => {
    const newPolls = [...polls, poll];
    setPolls(newPolls);
    savePolls(newPolls);
  };

  const updatePoll = (updatedPoll) => {
    const newPolls = polls.map((p) =>
      p.id === updatedPoll.id ? updatedPoll : p
    );
    setPolls(newPolls);
    savePolls(newPolls);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Poll Voting App</h1>

      <CreatePoll onCreate={addPoll} />
      <PollList polls={polls} onUpdate={updatePoll} />
    </div>
  );
}
