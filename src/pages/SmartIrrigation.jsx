import React, { useState, useEffect } from "react";
import { FaCloudRain, FaSun } from "react-icons/fa";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Tooltip, Legend);

export default function SmartIrrigation() {
  const [sensors, setSensors] = useState({
    soilMoisture: 40,        // %
    rainPredicted: false,
    irrigationRunning: false,
    tankLevel: 75,           // %
    motorStatus: false,
  });

  const [irrigationMode, setIrrigationMode] = useState("Auto"); // Auto / Manual / Scheduled

  const [techRequested, setTechRequested] = useState(false);

  // Simulate soil moisture fluctuation and rain prediction
  useEffect(() => {
    const interval = setInterval(() => {
      setSensors(prev => ({
        ...prev,
        soilMoisture: Math.min(100, Math.max(0, prev.soilMoisture + (Math.random() * 4 - 2))),
        rainPredicted: Math.random() > 0.7, // 30% chance rain predicted
        tankLevel: Math.min(100, Math.max(0, prev.tankLevel + (Math.random() * 2 - 1))),
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const toggleMotor = () => setSensors(prev => ({ ...prev, irrigationRunning: !prev.irrigationRunning }));
  const changeMode = (mode) => setIrrigationMode(mode);
  const requestTech = () => setTechRequested(true);

  // Water usage analytics chart (dummy data)
  const waterUsageData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [{
      label: "Liters used",
      data: [120, 100, 150, 90, 130, 80, 110],
      backgroundColor: "#3b82f6",
    }]
  };

  // Cost benefit chart for irrigation type
  const irrigationCostData = {
    labels: ["Drip", "Sprinkler", "Furrow"],
    datasets: [
      { label: "Water Savings (%)", data: [40, 25, 10], backgroundColor: "#34d399" },
      { label: "Cost Benefit (%)", data: [30, 15, 5], backgroundColor: "#fbbf24" }
    ]
  };

  return (
    <div className="p-8 min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <h1 className="text-4xl font-bold mb-6 text-green-900 drop-shadow-md">💧 Smart Irrigation & Rainwater Harvesting</h1>

      {/* ML Irrigation Prediction */}
      <div className="bg-gradient-to-r from-green-200 via-green-300 to-green-400 rounded-2xl shadow-lg p-6 mb-8 border-4 border-green-600 animate-gradient-x">
        <h2 className="text-2xl font-bold mb-4 text-green-900">🌱 ML Irrigation Prediction</h2>
        <div className="grid md:grid-cols-3 gap-6">

          {/* Water Requirement */}
          <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col items-center">
            <span className="font-semibold text-green-700 mb-2">💧 Water Requirement</span>
            <p className="text-xl font-bold text-blue-600">{(sensors.soilMoisture < 50 ? 500 : 200)} L / acre</p>
            <div className="w-full h-4 bg-green-200 rounded-full mt-2">
              <div className={`h-4 rounded-full ${sensors.soilMoisture < 30 ? "bg-red-500" : "bg-green-500"}`} style={{ width: `${sensors.soilMoisture}%` }}></div>
            </div>
            <span className="text-sm font-medium mt-1 text-green-800">{Math.round(sensors.soilMoisture)}% soil moisture</span>
          </div>

          {/* Best Time to Irrigate */}
          <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col items-center">
            <span className="font-semibold text-green-700 mb-2">⏰ Best Time to Irrigate</span>
            <p className="text-xl font-bold text-blue-600">{sensors.rainPredicted ? "Skip 🌧️" : "6:00 AM - 8:00 AM"}</p>
            <p className="text-sm mt-1 font-medium text-green-800">{sensors.rainPredicted ? "Rain Predicted" : "Optimal dry time"}</p>
          </div>

          {/* Rain Prediction */}
          <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col items-center relative overflow-hidden">
            <span className="font-semibold text-green-700 mb-2">🌦️ Rain Prediction</span>
            <div className="relative w-full h-24 flex items-center justify-center">
              {sensors.rainPredicted ? (
                <FaCloudRain className="text-blue-500 text-5xl animate-bounce-slow"/>
              ) : (
                <div className="relative w-full h-full">
                  <FaSun className="text-yellow-400 text-5xl animate-sun-move absolute right-0"/>
                  <FaCloudRain className="text-white text-3xl opacity-20 animate-cloud-move absolute -top-4 right-12"/>
                </div>
              )}
              <p className="absolute text-green-800 font-bold">{sensors.rainPredicted ? "🌧️ Rain Expected" : "☀️ No Rain"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Automatic Irrigation Control */}
      <div className="bg-gradient-to-r from-blue-200 via-blue-300 to-blue-400 rounded-2xl shadow-lg p-6 mb-8 border-4 border-blue-600 animate-gradient-x">
        <h2 className="text-2xl font-bold mb-4 text-blue-900 drop-shadow-md">🚀 Automatic Irrigation Control</h2>
        <div className="flex flex-col md:flex-row gap-6 justify-between">

          <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col items-center flex-1">
            <span className="font-semibold text-green-700 mb-2">Mode</span>
            <div className="flex gap-2">
              {["Auto","Manual","Scheduled"].map(mode => (
                <button key={mode} onClick={()=>changeMode(mode)} className={`px-3 py-1 rounded-lg font-medium ${irrigationMode===mode ? "bg-green-600 text-white" : "bg-gray-200 text-green-700 hover:bg-green-400"}`}>
                  {mode}
                </button>
              ))}
            </div>
            <p className="mt-2 text-green-800 font-medium">Current Mode: {irrigationMode}</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col items-center flex-1">
            <span className="font-semibold text-green-700 mb-2">💧 Irrigation Status</span>
            <p className={`text-xl font-bold ${sensors.irrigationRunning ? "text-blue-600" : "text-gray-500"}`}>
              {sensors.irrigationRunning ? "Running ~~~" : "Stopped ⏹️"}
            </p>
            <button onClick={toggleMotor} className="mt-2 px-4 py-1 rounded-lg bg-green-600 text-white hover:bg-green-700 transition">
              {sensors.irrigationRunning ? "Stop" : "Start"}
            </button>
          </div>
        </div>
      </div>

      {/* Irrigation Type Guidance */}
      <div className="bg-gradient-to-r from-yellow-200 via-yellow-300 to-yellow-400 rounded-2xl shadow-lg p-6 mb-8 border-4 border-yellow-600 animate-gradient-x">
        <h2 className="text-2xl font-bold mb-4 text-yellow-900 drop-shadow-md">💡 Irrigation Type Guidance</h2>
        <Bar data={irrigationCostData} options={{ responsive: true, plugins: { legend: { position: "top" } } }} className="rounded-xl shadow-inner"/>
      </div>

      {/* Rainwater Harvesting & Tank Management */}
      <div className="bg-gradient-to-r from-purple-200 via-purple-300 to-purple-400 rounded-2xl shadow-lg p-6 mb-8 border-4 border-purple-600 animate-gradient-x">
        <h2 className="text-2xl font-bold mb-4 text-purple drop-shadow-md">🏞️ Rainwater Harvesting & Tank Management</h2>

        {/* Tank Level */}
        <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col items-center mb-6">
          <span className="font-semibold text-green-700 mb-2">Tank Level</span>
          <div className="w-full h-6 bg-gray-200 rounded-full">
            <div className="h-6 rounded-full bg-blue-500 animate-pulse" style={{ width: `${sensors.tankLevel}%` }}></div>
          </div>
          <span className="mt-1 font-medium text-green-800">{sensors.tankLevel}% Full</span>
        </div>

        {/* Water Usage Analytics */}
        <div className="bg-white rounded-xl shadow-lg p-4">
          <span className="font-semibold text-green-700 mb-2">💧 Water Usage (Daily/Weekly)</span>
          <Line data={waterUsageData} options={{ responsive: true, plugins: { legend: { position: "top" } } }} />
        </div>
      </div>
    </div>
  );
}
