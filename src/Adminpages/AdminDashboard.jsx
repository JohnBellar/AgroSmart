import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import {
  Users,
  UserPlus,
  UserMinus,
  MapPinCheck,
  LineChart,
  CloudRain,
  Sun,
  Wind,
} from "lucide-react";

// ---------- DATA ----------

// Fixing layout so 300 is not clipped
const regionalCropData = [
  { name: "Punjab – Sunflower", value: 400 },
  { name: "Rajasthan – Mustard", value: 300 },
  { name: "Tamil Nadu – Groundnut", value: 300 },
  { name: "Karnataka – Soybean", value: 200 },
];

// District-wise cultivation
const districtCultivation = [
  { district: "Indore", hectares: 12000 },
  { district: "Coimbatore", hectares: 8500 },
  { district: "Jaipur", hectares: 10000 },
  { district: "Nagpur", hectares: 9000 },
];

// Oilseed import chart
const importData = [
  { crop: "Soybean", USA: 45, Brazil: 30, Argentina: 25 },
  { crop: "Sunflower", Ukraine: 60, Russia: 25, Turkey: 15 },
  { crop: "Palm Oil", Indonesia: 55, Malaysia: 45 },
];

// Sensor deployment status
const sensorStatus = [
  { name: "Completed", value: 70 },
  { name: "Pending", value: 30 },
];

const COLORS_SENSORS = ["#34d399", "#f87171"];
const COLORS_REGIONAL = ["#6366f1", "#f43f5e", "#10b981", "#f59e0b"];

// Weather alerts
const weatherAlerts = [
  {
    region: "Coimbatore",
    alert: "Heavy Rain Expected – Irrigation should be stopped",
    icon: <CloudRain className="animate-rain" size={45} />,
    gradient: "from-blue-300 to-blue-500",
  },
  {
    region: "Jaipur",
    alert: "High Temperature – Mulching Recommended",
    icon: <Sun className="animate-sun" size={45} />,
    gradient: "from-yellow-300 to-orange-400",
  },
  {
    region: "Mysuru",
    alert: "Strong Winds – Protect young crops",
    icon: <Wind className="animate-wind" size={45} />,
    gradient: "from-gray-300 to-gray-500",
  },
];

export default function AdminDashboard() {
  return (
    <div className="p-6 w-full">

      {/* ---------------- TOP GRID (no empty spaces) ---------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* ---------- TOTAL FARMERS + FARMER MANAGEMENT ---------- */}
        <div className="border border-black rounded-xl p-6 bg-gradient-to-r from-rose-200 via-red-100 to-pink-200 animate-gradient w-full">
          <h2 className="text-2xl font-bold mb-3 bg-white px-3 py-1 rounded shadow-lg w-fit">
            Total Farmers Onboarded
          </h2>

          <p className="text-4xl font-bold text-gray-900 mb-4">
            12,542 Farmers
          </p>

          {/* FARMER MANAGEMENT ACTIONS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">

            <div className="flex flex-col items-center bg-white p-4 rounded-lg border shadow hover:scale-105 transition">
              <Users size={32} className="text-blue-600" />
              <p className="font-semibold text-sm mt-2 text-center">
                View Farmers
              </p>
            </div>

            <div className="flex flex-col items-center bg-white p-4 rounded-lg border shadow hover:scale-105 transition">
              <UserPlus size={32} className="text-green-600" />
              <p className="font-semibold text-sm mt-2 text-center">
                Add Farmer
              </p>
            </div>

            <div className="flex flex-col items-center bg-white p-4 rounded-lg border shadow hover:scale-105 transition">
              <UserMinus size={32} className="text-red-600" />
              <p className="font-semibold text-sm mt-2 text-center">
                Remove Farmer
              </p>
            </div>

            <div className="flex flex-col items-center bg-white p-4 rounded-lg border shadow hover:scale-105 transition">
              <MapPinCheck size={32} className="text-purple-600" />
              <p className="font-semibold text-sm mt-2 text-center">
                Assign Visit
              </p>
            </div>

            <div className="flex flex-col items-center bg-white p-4 rounded-lg border shadow hover:scale-105 transition col-span-2 md:col-span-4">
              <LineChart size={32} className="text-amber-600" />
              <p className="font-semibold text-sm mt-2 text-center">
                Track Farmer Progress
              </p>
            </div>

          </div>
        </div>

        {/* ---------- SENSOR DEPLOYMENT STATUS ---------- */}
        <div className="border border-black rounded-xl p-6 bg-gradient-to-r from-cyan-200 via-sky-100 to-blue-300 animate-gradient w-full">
          <h2 className="text-2xl font-bold mb-3 bg-white px-3 py-1 rounded shadow-lg w-fit">
            Sensor Deployment Status
          </h2>

          <div className="w-full h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={sensorStatus}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  outerRadius="80%"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {sensorStatus.map((entry, i) => (
                    <Cell key={i} fill={COLORS_SENSORS[i]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ---------- REGIONAL CROP PATTERNS WITH FIXED LABELS ---------- */}
        <div className="border border-black rounded-xl p-6 bg-gradient-to-r from-purple-200 via-indigo-100 to-blue-200 animate-gradient-slow w-full">
          <h2 className="text-2xl font-bold mb-3 bg-white px-3 py-1 rounded shadow-lg w-fit">
            Regional Crop Patterns
          </h2>

          <div className="flex flex-col md:flex-row gap-6 items-center w-full">
            {/* PIE CHART */}
            <div className="w-full h-72">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={regionalCropData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius="75%"   // FIX ✨ labels now fit everywhere
                    label={({ name, value }) => `${value}`}
                  >
                    {regionalCropData.map((entry, i) => (
                      <Cell key={i} fill={COLORS_REGIONAL[i]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* LEGEND */}
            <div className="w-full">
              {regionalCropData.map((item, i) => (
                <div key={i} className="flex items-center mb-2">
                  <div
                    className="w-4 h-4 mr-2 rounded"
                    style={{ backgroundColor: COLORS_REGIONAL[i] }}
                  ></div>
                  <p className="font-semibold">{item.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ---------- DISTRICT-WISE CULTIVATION ---------- */}
        <div className="border border-black rounded-xl p-6 bg-gradient-to-r from-green-200 via-emerald-100 to-teal-200 animate-gradient w-full">
          <h2 className="text-2xl font-bold mb-3 bg-white px-3 py-1 rounded shadow-lg w-fit">
            District-wise Oilseed Cultivation (Hectares)
          </h2>

          <div className="w-full h-72">
            <ResponsiveContainer>
              <BarChart data={districtCultivation}>
                <XAxis dataKey="district" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="hectares" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ---------- IMPORT STATUS ---------- */}
        <div className="border border-black rounded-xl p-6 bg-gradient-to-r from-orange-200 via-yellow-100 to-lime-200 animate-gradient-slow w-full col-span-1 lg:col-span-2">
          <h2 className="text-2xl font-bold mb-3 bg-white px-3 py-1 rounded shadow-lg w-fit">
            Oilseed Import Status by Country
          </h2>

          <div className="w-full h-80">
            <ResponsiveContainer>
              <BarChart data={importData}>
                <XAxis dataKey="crop" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="USA" fill="#3b82f6" />
                <Bar dataKey="Brazil" fill="#ef4444" />
                <Bar dataKey="Argentina" fill="#10b981" />
                <Bar dataKey="Ukraine" fill="#6366f1" />
                <Bar dataKey="Russia" fill="#f59e0b" />
                <Bar dataKey="Turkey" fill="#14b8a6" />
                <Bar dataKey="Indonesia" fill="#8b5cf6" />
                <Bar dataKey="Malaysia" fill="#ec4899" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* ---------- WEATHER & ALERTS ---------- */}
      <div className="mt-8 border border-black rounded-xl p-6 bg-gradient-to-r from-red-200 via-rose-100 to-pink-300 animate-gradient-slow w-full">
        <h2 className="text-2xl font-bold mb-5 bg-white px-3 py-1 rounded shadow-lg w-fit">
          Weather & Pest Alerts Forecasting
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {weatherAlerts.map((w, index) => (
            <div
              key={index}
              className={`p-5 rounded-lg shadow-lg border border-black bg-gradient-to-br ${w.gradient}`}
            >
              <h3 className="font-bold text-xl">{w.region}</h3>
              <p className="mt-1 font-medium">{w.alert}</p>
              <div className="mt-4">{w.icon}</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
