import React from "react";
import {
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function BarChart({ data }) {
  // Ensure data is always an array
  const safeData = Array.isArray(data) ? data : [];

  return (
    <div
      className="w-full"
      style={{
        height: "300px",       // FIX: Chart will always have valid height
        minWidth: 0,           // FIX: Prevent width -1 issues
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <ReBarChart data={safeData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" />
        </ReBarChart>
      </ResponsiveContainer>
    </div>
  );
}
