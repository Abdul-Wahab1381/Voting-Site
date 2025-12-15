import React from "react";
import Poll from "./Poll";

export default function PollList({ polls, onUpdate }) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {polls.map((poll) => (
        <Poll key={poll.id} poll={poll} onUpdate={onUpdate} />
      ))}
    </div>
  );
}
