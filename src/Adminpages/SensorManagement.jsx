import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
} from "recharts";

// ---------- DATA ----------

// Maintenance schedule
const maintenanceData = [
  { task: "Sensor Calibration", status: "Pending" },
  { task: "Battery Replacement", status: "Completed" },
  { task: "Firmware Upgrade", status: "Pending" },
];

// Technician allocation
const technicians = [
  { name: "Ravi Kumar", region: "Punjab", assigned: 5 },
  { name: "Anita Sharma", region: "Rajasthan", assigned: 3 },
  { name: "Karthik R", region: "Tamil Nadu", assigned: 4 },
];

// Firmware update status
const firmwareData = [
  { name: "Completed", value: 60 },
  { name: "Pending", value: 40 },
];

const COLORS_FIRMWARE = ["#34d399", "#f87171"];

// ML Models
const initialModels = [
  { name: "Yield Prediction", accuracy: 0.85, datasets: ["Yield Dataset v1"] },
  { name: "Crop Recommendation", accuracy: 0.80, datasets: ["Crop Dataset v2"] },
  { name: "Pest/Disease Prediction", accuracy: 0.88, datasets: ["Pest Dataset v1"] },
  { name: "Irrigation Requirement", accuracy: 0.82, datasets: ["Irrigation Dataset v1"] },
  { name: "Fertilizer Recommendation", accuracy: 0.86, datasets: ["Fertilizer Dataset v1"] },
  { name: "Market Price Prediction", accuracy: 0.83, datasets: ["Market Dataset v1"] },
  { name: "Satellite Crop Health", accuracy: 0.87, datasets: ["Satellite Dataset v1"] },
];

export default function SensorManagement() {
  const [selectedTechnician, setSelectedTechnician] = useState("");
  const [models, setModels] = useState(initialModels);

  const handleAddDataset = (modelName, e) => {
    const files = Array.from(e.target.files).map((f) => f.name);
    setModels((prev) =>
      prev.map((m) =>
        m.name === modelName
          ? { ...m, datasets: [...m.datasets, ...files] }
          : m
      )
    );
  };

  const handleRetrain = (modelName) => {
    const newAccuracy = (Math.random() * 0.1 + 0.80).toFixed(2);
    setModels((prev) =>
      prev.map((m) =>
        m.name === modelName ? { ...m, accuracy: parseFloat(newAccuracy) } : m
      )
    );
    alert(`${modelName} retrained! Updated accuracy: ${newAccuracy}`);
  };

  return (
    <div className="p-6 w-full space-y-8">
      <h1 className="text-3xl font-bold mb-4 text-gray-900">
        Sensor & ML Management
      </h1>

      {/* ---------- SENSOR MANAGEMENT ---------- */}
      <div className="space-y-6">
        {/* Maintenance Schedule */}
        <div className="border border-black rounded-xl p-6 bg-gradient-to-r from-blue-200 via-cyan-100 to-teal-200 animate-gradient w-full">
          <h2 className="text-2xl font-bold mb-4 bg-white px-3 py-1 rounded shadow-lg w-fit">
            Maintenance Schedule
          </h2>
          <ul className="space-y-2">
            {maintenanceData.map((m, idx) => (
              <li
                key={idx}
                className={`p-3 rounded-lg ${
                  m.status === "Completed" ? "bg-green-200" : "bg-yellow-200"
                }`}
              >
                <p className="font-semibold">{m.task}</p>
                <p>Status: {m.status}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Technician Allocation */}
        <div className="border border-black rounded-xl p-6 bg-gradient-to-r from-purple-200 via-pink-100 to-rose-200 animate-gradient w-full">
          <h2 className="text-2xl font-bold mb-4 bg-white px-3 py-1 rounded shadow-lg w-fit">
            Technician Allocation
          </h2>
          <div className="space-y-2">
            {technicians.map((t, idx) => (
              <div
                key={idx}
                className="p-3 rounded-lg bg-white shadow flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p>Region: {t.region}</p>
                </div>
                <div>
                  <p>Assigned Tasks: {t.assigned}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <label className="font-semibold mr-2">Assign Task:</label>
            <select
              className="border rounded p-2"
              value={selectedTechnician}
              onChange={(e) => setSelectedTechnician(e.target.value)}
            >
              <option value="">Select Technician</option>
              {technicians.map((t, idx) => (
                <option key={idx} value={t.name}>
                  {t.name} ({t.region})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Firmware Update Status */}
        <div className="border border-black rounded-xl p-6 bg-gradient-to-r from-orange-200 via-yellow-100 to-amber-200 animate-gradient-slow w-full">
          <h2 className="text-2xl font-bold mb-4 bg-white px-3 py-1 rounded shadow-lg w-fit">
            Firmware Update Status
          </h2>
          <div className="w-full h-64 min-h-[250px]">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={firmwareData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius="80%"
                  label
                >
                  {firmwareData.map((entry, i) => (
                    <Cell key={i} fill={COLORS_FIRMWARE[i]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ---------- ML/NLP MODEL MONITORING ---------- */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold mb-4 text-gray-900">
          ML/NLP Model Monitoring
        </h2>

        {models.map((model, idx) => (
          <div
            key={idx}
            className="border border-black rounded-xl p-6 bg-gradient-to-r from-green-200 via-lime-100 to-emerald-200 animate-gradient w-full space-y-4"
          >
            <h3 className="text-2xl font-bold bg-white px-3 py-1 rounded shadow-lg w-fit">
              {model.name}
            </h3>
            <p className="text-xl font-semibold">
              Accuracy: {(model.accuracy * 100).toFixed(2)}%
            </p>

            {/* Datasets */}
            <div className="flex justify-between items-center">
              <p className="font-semibold">Datasets:</p>
              <input
                type="file"
                multiple
                onChange={(e) => handleAddDataset(model.name, e)}
              />
            </div>
            <ul className="list-disc list-inside">
              {model.datasets.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>

            {/* Retrain */}
            <button
              onClick={() => handleRetrain(model.name)}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Retrain Model
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
