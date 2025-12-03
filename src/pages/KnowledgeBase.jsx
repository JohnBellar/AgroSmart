import React, { useEffect, useState } from "react";
import { FileText, Loader2, Upload, Bug, FlaskConical } from "lucide-react";
import { fetchKnowledgeBase } from "../api/knowledgeBaseApi";

import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";

ChartJS.register(LineElement, BarElement, CategoryScale, LinearScale, PointElement);

// --------------------------------------------
// Pest / Disease Detection  (STATIC DATA)
// --------------------------------------------
function PestDetectionSection() {
  const [img, setImg] = useState(null);
  const [result, setResult] = useState(null);

  const staticResult = {
    disease: "Leaf Blight",
    confidence: "92%",
    solution: "Apply Mancozeb 2.5g/L + Remove infected leaves",
  };

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImg(URL.createObjectURL(file));

    // simulate detection
    setTimeout(() => {
      setResult(staticResult);
    }, 1000);
  };

  return (
    <div
      className="p-6 rounded-xl shadow-lg border border-black"
      style={{
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.2), rgba(150,255,200,0.4))",
        backdropFilter: "blur(6px)",
      }}
    >
      <h2 className="text-2xl font-semibold flex items-center gap-2 mb-4">
        <Bug /> Pest / Disease Detection
      </h2>

      <input type="file" accept="image/*" onChange={handleUpload} className="mb-3" />

      {img && (
        <img
          src={img}
          alt="uploaded"
          className="w-40 h-40 object-cover rounded border mb-3"
        />
      )}

      {result ? (
        <div className="mt-3 bg-green-100 border border-green-600 p-3 rounded">
          <p><strong>Disease:</strong> {result.disease}</p>
          <p><strong>Confidence:</strong> {result.confidence}</p>
          <p><strong>Recommended Action:</strong> {result.solution}</p>
        </div>
      ) : (
        img && <Loader2 className="animate-spin" />
      )}
    </div>
  );
}

// --------------------------------------------
// Digital Farm Simulator (STATIC + INTERACTIVE)
// --------------------------------------------
function FarmSimulatorSection() {
  const [fertilizer, setFertilizer] = useState(40);
  const [irrigation, setIrrigation] = useState(60);
  const [pesticide, setPesticide] = useState(30);

  // Generate dynamic chart data
  const yieldValue = Math.round(
    fertilizer * 0.4 + irrigation * 0.5 + pesticide * 0.2
  );

  const lineData = {
    labels: ["Fertilizer", "Irrigation", "Pesticide"],
    datasets: [
      {
        label: "Input Levels",
        data: [fertilizer, irrigation, pesticide],
        borderWidth: 2,
      },
    ],
  };

  const barData = {
    labels: ["Predicted Yield (kg/acre)"],
    datasets: [
      {
        label: "Yield",
        data: [yieldValue],
        backgroundColor: "rgba(0, 200, 80, 0.6)",
      },
    ],
  };

  return (
    <div
      className="p-6 rounded-xl shadow-lg border border-black mt-10"
      style={{
        background:
          "linear-gradient(135deg, rgba(180,220,255,0.3), rgba(255,180,200,0.4))",
        backdropFilter: "blur(6px)",
      }}
    >
      <h2 className="text-2xl font-semibold flex items-center gap-2 mb-4">
        <FlaskConical /> Digital Farm Simulator
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Fertilizer */}
        <div>
          <p className="font-semibold">Fertilizer Level</p>
          <input
            type="range"
            min="0"
            max="100"
            value={fertilizer}
            onChange={(e) => setFertilizer(Number(e.target.value))}
            className="w-full"
          />
          <p>{fertilizer}%</p>
        </div>

        {/* Irrigation */}
        <div>
          <p className="font-semibold">Irrigation Level</p>
          <input
            type="range"
            min="0"
            max="100"
            value={irrigation}
            onChange={(e) => setIrrigation(Number(e.target.value))}
            className="w-full"
          />
          <p>{irrigation}%</p>
        </div>

        {/* Pesticide */}
        <div>
          <p className="font-semibold">Pesticide Level</p>
          <input
            type="range"
            min="0"
            max="100"
            value={pesticide}
            onChange={(e) => setPesticide(Number(e.target.value))}
            className="w-full"
          />
          <p>{pesticide}%</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border shadow p-3 rounded">
          <Line data={lineData} />
        </div>

        <div className="bg-white border shadow p-3 rounded">
          <Bar data={barData} />
        </div>
      </div>

      <p className="mt-4 text-lg font-semibold">
        Predicted Yield:{" "}
        <span className="text-green-700">{yieldValue} kg/acre</span>
      </p>
    </div>
  );
}

// --------------------------------------------
// MAIN KNOWLEDGE BASE (YOUR ORIGINAL PART)
// --------------------------------------------
export default function KnowledgeBase() {
  const categories = [
    { title: "Training Videos", id: "training videos" },
    { title: "Step-by-Step Guides", id: "step-by-step guides" },
    { title: "Fertiliser Schedules", id: "fertiliser schedules" },
    { title: "Success Stories", id: "success stories" },
  ];

  const categoryMapFrontendToBackend = {
    "training videos": "trainingVideo",
    "step-by-step guides": "guide",
    "fertiliser schedules": "fertilizer",
    "success stories": "story",
  };

  const [data, setData] = useState({});
  const [loading, setLoading] = useState({});
  const [error, setError] = useState({});

  const fetchCategory = async (categoryId) => {
    try {
      setLoading((prev) => ({ ...prev, [categoryId]: true }));
      const token = localStorage.getItem("token");
      const backendCategory = categoryMapFrontendToBackend[categoryId] || categoryId;

      const res = await fetchKnowledgeBase(token, backendCategory);
      setData((prev) => ({ ...prev, [categoryId]: res.data || [] }));
    } catch (err) {
      setError((prev) => ({ ...prev, [categoryId]: "Failed to load content" }));
    } finally {
      setLoading((prev) => ({ ...prev, [categoryId]: false }));
    }
  };

  useEffect(() => {
    categories.forEach((cat) => fetchCategory(cat.id));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Knowledge Base</h1>

      {/* DOCUMENT GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat, idx) => {
          const categoryData = data[cat.id] || [];
          return (
            <div
              key={idx}
              className="bg-white shadow-md rounded-xl p-5 border border-gray-200"
            >
              <h2 className="text-xl font-semibold mb-4">{cat.title}</h2>

              {loading[cat.id] ? (
                <Loader2 className="animate-spin" />
              ) : error[cat.id] ? (
                <p className="text-red-500">{error[cat.id]}</p>
              ) : categoryData.length === 0 ? (
                <p className="text-gray-500">No documents uploaded yet.</p>
              ) : (
                <ul className="space-y-3">
                  {categoryData.map((item) => (
                    <li
                      key={item._id}
                      className="flex items-center gap-3 p-3 rounded-lg bg-gray-100 hover:bg-gray-200 cursor-pointer transition"
                      onClick={() => window.open(item.fileUrl, "_blank")}
                    >
                      <FileText className="text-green-600" />
                      <div>
                        <p className="font-medium">{item.title}</p>
                        <p className="text-xs text-gray-500">{item.category}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      {/* EXTRA SECTIONS */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
        <PestDetectionSection />
        <FarmSimulatorSection />
      </div>
    </div>
  );
}
