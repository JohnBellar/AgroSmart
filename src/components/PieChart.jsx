import React from "react";
import { PieChart as RePieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function PieChart({ data = [], dataKey, nameKey, colors = [], height = 300 }) {
  // Ensure data is an array
  const safeData = Array.isArray(data) ? data : [];

  return (
    <div className="w-full" style={{ height, minWidth: 0 }}>
      <ResponsiveContainer width="100%" height="100%">
        <RePieChart>
          <Pie
            data={safeData}
            dataKey={dataKey}
            nameKey={nameKey}
            cx="50%"
            cy="50%"
            outerRadius="80%"
            label={({ name, value }) => `${name}: ${value}`}
          >
            {safeData.map((_, i) => (
              <Cell key={i} fill={colors[i % colors.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </RePieChart>
      </ResponsiveContainer>
    </div>
  );
}
