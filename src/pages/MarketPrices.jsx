import React, { useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function MarketPrices() {
  // Dummy data
  const mandiPrices = [
    { crop: "Sunflower", price: 3500, market: "Delhi" },
    { crop: "Soybean", price: 4000, market: "Indore" },
    { crop: "Mustard", price: 3200, market: "Jaipur" },
  ];

  const weeklyTrend = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Sunflower",
        data: [3400, 3450, 3500, 3480, 3490, 3500, 3520],
        borderColor: "#f97316",
        backgroundColor: "#f97316aa",
        tension: 0.3,
      },
      {
        label: "Soybean",
        data: [3900, 3920, 3950, 4000, 3980, 4000, 4050],
        borderColor: "#16a34a",
        backgroundColor: "#16a34aaa",
        tension: 0.3,
      },
    ],
  };

  const weeklyOptions = {
    responsive: true,
    plugins: { legend: { position: "top" } },
    scales: { y: { beginAtZero: false } },
  };

  const predictedPrices = {
    labels: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"],
    datasets: [
      {
        label: "Sunflower Prediction",
        data: [3530, 3540, 3550, 3560, 3570, 3580, 3590],
        borderColor: "#f97316",
        backgroundColor: "#f97316aa",
        tension: 0.3,
      },
      {
        label: "Soybean Prediction",
        data: [4060, 4070, 4080, 4090, 4100, 4110, 4120],
        borderColor: "#16a34a",
        backgroundColor: "#16a34aaa",
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="p-8 min-h-screen bg-animated">
      <h1 className="text-4xl font-bold mb-6 text-green-900">💰 Oilseed Market Prices</h1>

      {/* Real-time Mandi Prices */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-green-800">Real-time Mandi Prices</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {mandiPrices.map((item, idx) => (
            <div key={idx} className="bg-green-50 p-4 rounded-xl border border-green-200 shadow-md">
              <h3 className="text-xl font-bold text-green-700">{item.crop}</h3>
              <p className="text-green-800">Price: ₹{item.price}/qtl</p>
              <p className="text-green-600 text-sm">Market: {item.market}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Price Trends */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-green-800">Price Trends (Weekly)</h2>
        <Line data={weeklyTrend} options={weeklyOptions} />
      </div>

      {/* Best Markets Nearby */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-green-800">Best Markets Nearby</h2>
        <ul className="list-disc pl-5 text-green-900">
          <li>Indore - Soybean: ₹4000/qtl</li>
          <li>Delhi - Sunflower: ₹3500/qtl</li>
          <li>Jaipur - Mustard: ₹3200/qtl</li>
        </ul>
      </div>

      {/* 7-Day Price Prediction */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold mb-4 text-green-800">7-Day Price Prediction</h2>
        <Line data={predictedPrices} options={weeklyOptions} />
      </div>
    </div>
  );
}
