import React, { useState } from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

export default function CropRecommendation() {
  const [recommendations, setRecommendations] = useState([]);
  const [landArea, setLandArea] = useState(1); // in acres
  const [soilType, setSoilType] = useState("Loamy");
  const [season, setSeason] = useState("Rabi");

  const handleRecommend = () => {
    // Dummy top 3 crop recommendations
    const top3 = [
      {
        crop: "Sunflower",
        image: "/src/bg/sunflower.png",
        expectedYield: 2.5,
        cost: 50000,
        profit: 70000,
        season: "Rabi",
        tips: [
          "Sow seeds in well-drained soil.",
          "Irrigate twice a week during flowering.",
          "Use NPK fertilizer (20:20:20) at 50kg/acre.",
        ],
      },
      {
        crop: "Soybean",
        image: "/src/bg/soybean.png",
        expectedYield: 3.0,
        cost: 60000,
        profit: 80000,
        season: "Kharif",
        tips: [
          "Sow in sandy loam soil.",
          "Apply urea at 40kg/ha.",
          "Ensure proper drainage to avoid waterlogging.",
        ],
      },
      {
        crop: "Mustard",
        image: "/src/bg/mustard.png",
        expectedYield: 1.8,
        cost: 40000,
        profit: 65000,
        season: "Rabi",
        tips: [
          "Sow seeds in well-prepared soil.",
          "Irrigate lightly after sowing.",
          "Apply DAP fertilizer at 50kg/ha.",
        ],
      },
    ];

    setRecommendations(top3);
  };

  // Find highest profit to highlight best crop
  const maxProfit = recommendations.length
    ? Math.max(...recommendations.map((r) => r.profit))
    : 0;

  // --------- Input Estimation Module Logic ---------
  const inputEstimates = recommendations.map((rec) => {
    // Ensure numeric values for charts
    const fertilizerReq = Number((rec.expectedYield * 50 * landArea).toFixed(1)); // kg
    const seedReq = Number((rec.expectedYield * 10 * landArea).toFixed(1)); // kg
    const waterUsage = Number((rec.expectedYield * 200 * landArea).toFixed(1)); // liters
    const costProjection = Number((rec.cost * landArea).toFixed(0)); // ₹
    return {
      crop: rec.crop,
      fertilizerReq,
      seedReq,
      waterUsage,
      costProjection,
    };
  });

  return (
    <div className="p-8 min-h-screen bg-green-50">
      <h1 className="text-4xl font-bold mb-6 text-green-900 text-center">
        🌱 Crop Recommendation & Input Estimation
      </h1>

      {/* Land Details Form */}
      <div className="bg-green-50 border border-green-200 rounded-2xl shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-green-800">Input Land Details</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <input
            type="number"
            placeholder="Land Area (in acres)"
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-green-400"
            value={landArea}
            onChange={(e) => setLandArea(Number(e.target.value))}
          />
          <select
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-green-400"
            value={soilType}
            onChange={(e) => setSoilType(e.target.value)}
          >
            <option>Select Soil</option>
            <option>Loamy</option>
            <option>Sandy</option>
            <option>Clay</option>
          </select>
          <select
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-green-400"
            value={season}
            onChange={(e) => setSeason(e.target.value)}
          >
            <option>Select Season</option>
            <option>Rabi</option>
            <option>Kharif</option>
            <option>Zaid</option>
          </select>
        </div>
        <button
          onClick={handleRecommend}
          className="mt-4 bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition"
        >
          Recommend Crops
        </button>
      </div>

      {/* Top 3 Recommendations */}
      <div className="grid md:grid-cols-3 gap-6">
        {recommendations.map((rec, idx) => {
          const isBest = rec.profit === maxProfit;

          const chartData = {
            labels: ["Cost", "Expected Profit", "Expected Yield (tons/ha)"],
            datasets: [
              {
                label: rec.crop,
                data: [rec.cost, rec.profit, rec.expectedYield * 20000],
                backgroundColor: ["#f97316", "#16a34a", "#facc15"],
              },
            ],
          };

          const chartOptions = {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true } },
          };

          return (
            <div
              key={idx}
              className={`${
                isBest
                  ? "border-yellow-400 shadow-2xl animate-pulse"
                  : "border-green-200 shadow-lg"
              } bg-white rounded-2xl p-4 flex flex-col border transition transform hover:scale-105`}
            >
              <h2 className="text-xl font-bold text-green-700 mb-2">{rec.crop}</h2>

              <img
                src={rec.image}
                alt={rec.crop}
                className="w-full h-40 object-cover rounded-xl shadow-md mb-3"
              />

              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="bg-green-50 p-2 rounded-lg border border-green-100 text-green-800 text-sm font-medium">
                  Yield: {rec.expectedYield} t/ha
                </div>
                <div className="bg-green-50 p-2 rounded-lg border border-green-100 text-green-800 text-sm font-medium">
                  Cost: ₹{rec.cost}
                </div>
                <div className="bg-green-50 p-2 rounded-lg border border-green-100 text-green-800 text-sm font-medium">
                  Profit: ₹{rec.profit}
                </div>
                <div className="bg-green-50 p-2 rounded-lg border border-green-100 text-green-800 text-sm font-medium">
                  Season: {rec.season}
                </div>
              </div>

              <div className="bg-green-50 p-2 rounded-lg border border-green-100 mb-3">
                <h3 className="font-semibold text-green-800 text-sm mb-1">💡 Tips & Fertilizer:</h3>
                <ul className="list-disc pl-5 text-green-900 text-xs">
                  {rec.tips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-green-50 p-2 rounded-lg border border-green-100">
                <Bar data={chartData} options={chartOptions} />
              </div>
            </div>
          );
        })}
      </div>

      {/* -------- Input Estimation Module -------- */}
{recommendations.length > 0 && (
  <div className="mt-10 border-2 border-black rounded-2xl shadow-lg p-6 bg-gradient-to-r from-green-50 via-green-100 to-green-200 animate-gradientBG">
    <h2 className="text-3xl font-bold mb-6 text-green-800 text-center">🧮 Input Estimation Module</h2>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {/* Fertilizer Pie */}
      <div className="p-4 border-2 border-black rounded-xl shadow-md bg-white flex flex-col items-center">
        <h3 className="text-xl font-semibold mb-2 text-green-700">Fertilizer Required (kg)</h3>
        <div className="mb-2 text-center">
          {inputEstimates.map((est, i) => (
            <p key={i} className="text-sm text-green-900 font-bold">{est.crop}: {est.fertilizerReq} kg</p>
          ))}
        </div>
        <Doughnut
          data={{
            labels: inputEstimates.map((est) => est.crop),
            datasets: [
              {
                data: inputEstimates.map((est) => est.fertilizerReq),
                backgroundColor: ["#f97316", "#16a34a", "#3b82f6"],
              },
            ],
          }}
          options={{ responsive: true, plugins: { legend: { position: "bottom" } } }}
        />
      </div>

      {/* Seed Pie */}
      <div className="p-4 border-2 border-black rounded-xl shadow-md bg-white flex flex-col items-center">
        <h3 className="text-xl font-semibold mb-2 text-green-700">Seed Quantity (kg)</h3>
        <div className="mb-2 text-center">
          {inputEstimates.map((est, i) => (
            <p key={i} className="text-sm text-green-900 font-bold">{est.crop}: {est.seedReq} kg</p>
          ))}
        </div>
        <Doughnut
          data={{
            labels: inputEstimates.map((est) => est.crop),
            datasets: [
              {
                data: inputEstimates.map((est) => est.seedReq),
                backgroundColor: ["#f97316", "#16a34a", "#3b82f6"],
              },
            ],
          }}
          options={{ responsive: true, plugins: { legend: { position: "bottom" } } }}
        />
      </div>

      {/* Water Pie */}
      <div className="p-4 border-2 border-black rounded-xl shadow-md bg-white flex flex-col items-center">
        <h3 className="text-xl font-semibold mb-2 text-green-700">Estimated Water Usage (L)</h3>
        <div className="mb-2 text-center">
          {inputEstimates.map((est, i) => (
            <p key={i} className="text-sm text-green-900 font-bold">{est.crop}: {est.waterUsage} L</p>
          ))}
        </div>
        <Doughnut
          data={{
            labels: inputEstimates.map((est) => est.crop),
            datasets: [
              {
                data: inputEstimates.map((est) => est.waterUsage),
                backgroundColor: ["#f97316", "#16a34a", "#3b82f6"],
              },
            ],
          }}
          options={{ responsive: true, plugins: { legend: { position: "bottom" } } }}
        />
      </div>

      {/* Cost Pie */}
      <div className="p-4 border-2 border-black rounded-xl shadow-md bg-white flex flex-col items-center">
        <h3 className="text-xl font-semibold mb-2 text-green-700">Cost Projection (₹)</h3>
        <div className="mb-2 text-center">
          {inputEstimates.map((est, i) => (
            <p key={i} className="text-sm text-green-900 font-bold">{est.crop}: ₹{est.costProjection}</p>
          ))}
        </div>
        <Doughnut
          data={{
            labels: inputEstimates.map((est) => est.crop),
            datasets: [
              {
                data: inputEstimates.map((est) => est.costProjection),
                backgroundColor: ["#f97316", "#16a34a", "#3b82f6"],
              },
            ],
          }}
          options={{ responsive: true, plugins: { legend: { position: "bottom" } } }}
        />
      </div>
    </div>
  </div>
)}
    </div>
  );
}
