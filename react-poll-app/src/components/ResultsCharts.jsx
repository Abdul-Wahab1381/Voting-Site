import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function ResultsChart({ poll }) {
  const data = poll.options.map((o) => ({ name: o.text, votes: o.votes }));

  return (
    <div className="mt-4 w-full h-64">
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="name" stroke="#4B5563" />
          <YAxis stroke="#4B5563" allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="votes" fill="#2563EB" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
