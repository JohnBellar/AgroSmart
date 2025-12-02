import React, { useState, useMemo } from "react";
import { Upload, FileDown } from "lucide-react";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
);

// Gradient animation CSS
const gradientAnimation = {
  animation: "gradientBG 8s ease infinite",
  backgroundSize: "400% 400%"
};

export default function KnowledgeBase() {
  /******************************
   *   STATE FOR PEST PREDICTOR
   ******************************/
  const [uploadedImage, setUploadedImage] = useState(null);
  const [prediction, setPrediction] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadedImage(URL.createObjectURL(file));

    // Dummy prediction
    setPrediction({
      pest: "Aphids",
      description:
        "Aphids suck sap from plant leaves causing curling and yellowing.",
      remedies: [
        "Spray neem oil 5ml per litre",
        "Use soap water mixture (mild)",
        "Introduce ladybugs (natural predators)",
      ],
    });
  };

  /*************************************
   *   DIGITAL FARM SIMULATOR STATE
   *************************************/
  const [sim, setSim] = useState({
    crop: "Sunflower",
    season: "Rabi",
    weather: "Sunny",
    soil: "Loamy",
    fertilizer: "NPK",
    fertilizerPerc: 100,
    pestSeverity: 10,
    irrigation: "Drip",
    irrigationCycles: 2
  });

  const updateSim = (key, value) => {
    setSim((prev) => ({ ...prev, [key]: value }));
  };

  /*******************************
   *   SIMULATION CALCULATION FUNCTION
   *******************************/
  const computeSimResult = (state) => {
    // Base yield per crop
    let baseYield = state.crop === "Sunflower" ? 2.5 :
                    state.crop === "Soybean" ? 3.0 : 2.0;

    // Weather impact
    let weatherFactor = state.weather === "Sunny" ? 1.1 :
                        state.weather === "Rainy" ? 0.9 :
                        state.weather === "Cloudy" ? 1.0 : 0.8;

    // Soil impact
    let soilFactor = state.soil === "Loamy" ? 1.2 :
                     state.soil === "Sandy" ? 0.9 :
                     state.soil === "Clay" ? 0.95 : 1.1;

    // Fertilizer impact
    let fertFactor = 1 + (state.fertilizerPerc - 100) / 500; // +/-20% max

    // Pest impact
    let pestFactor = 1 - (state.pestSeverity / 100) * 0.3;

    // Irrigation impact
    let irrigationFactor = state.irrigation === "Drip" ? 1.08 :
                           state.irrigation === "Sprinkler" ? 1.03 : 0.98;

    let waterFactor = 1 + (state.irrigationCycles - 2) * 0.02;

    const expectedYield = parseFloat(
      (baseYield * weatherFactor * soilFactor * fertFactor * pestFactor * irrigationFactor * waterFactor).toFixed(2)
    );

    // Water usage (dummy formula)
    const baseWater = state.irrigation === "Drip" ? 200 :
                      state.irrigation === "Sprinkler" ? 400 : 600;
    const dailyWater = baseWater * state.irrigationCycles;

    const yieldPercChange = parseFloat(((expectedYield - baseYield)/baseYield*100).toFixed(1));

    return { expectedYield, dailyWater, yieldPercChange };
  };

  /*******************************
   * SIMULATION RESULTS
   *******************************/
  const simResult = useMemo(() => computeSimResult(sim), [sim]);

  // Pie chart: Recommended vs current
  const baselineYield = computeSimResult({
    ...sim,
    fertilizerPerc: 100,
    pestSeverity: 0,
    weather: "Sunny",
    soil: "Loamy",
    irrigationCycles: 2
  }).expectedYield;

  const fertilizerImpactData = {
    labels: ["Recommended", "Current"],
    datasets: [{
      data: [baselineYield, simResult.expectedYield - baselineYield > 0 ? simResult.expectedYield - baselineYield : 0],
      backgroundColor: ["#fbbf24", "#34d399"]
    }]
  };

  /*******************************
   * CHART DATA
   *******************************/
  const yieldCompareData = {
    labels: ["Base Yield", "Expected Yield"],
    datasets: [{
      label: "Yield (t/ha)",
      data: [baselineYield, simResult.expectedYield],
      backgroundColor: ["#60a5fa", "#34d399"]
    }]
  };

  const waterTrendData = {
    labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    datasets: [{
      label: "Water (L)",
      data: [120,110,150,95,130,80, simResult.dailyWater],
      borderColor: "#3b82f6",
      backgroundColor: "rgba(59,130,246,0.2)",
      fill: true
    }]
  };
  

  return (
    <div className="p-6 space-y-8">

      <style>{`
        @keyframes gradientBG {
          0% {background-position:0% 50%;}
          50% {background-position:100% 50%;}
          100% {background-position:0% 50%;}
        }
      `}</style>
       {/* PAGE TITLE */}
  <h1 className="text-4xl font-extrabold text-green-700 mb-6 text-center">
    Knowledge Base & Simulation
  </h1>
      {/* ===========================
          TRAINING VIDEOS SECTION
      ============================ */}
      <div className="border-2 border-black rounded-xl shadow p-5" style={{...gradientAnimation, background: "linear-gradient(-45deg, #A7F3D0, #6EE7B7, #34D399, #10B981)"}}>
        <h2 className="text-xl font-bold text-black mb-4">Training Videos</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <iframe className="rounded-xl w-full h-48" src="https://www.youtube.com/embed/VIDEO_ID1" title="Video 1"></iframe>
          <iframe className="rounded-xl w-full h-48" src="https://www.youtube.com/embed/VIDEO_ID2" title="Video 2"></iframe>
          <iframe className="rounded-xl w-full h-48" src="https://www.youtube.com/embed/VIDEO_ID3" title="Video 3"></iframe>
        </div>
        <div className="mt-4 flex justify-end">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">Show All</button>
        </div>
      </div>

      {/* STEP-BY-STEP GUIDES */}
      <div className="border-2 border-black rounded-xl shadow p-5" style={{...gradientAnimation, background: "linear-gradient(-45deg, #E9D5FF, #C4B5FD, #A78BFA, #8B5CF6)"}}>
        <h2 className="text-xl font-bold text-black-700 mb-4">Step-by-Step Farming Guides</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1,2,3].map(i => (
            <div key={i} className="border rounded-xl p-4 flex items-center gap-3 shadow">
              <FileDown size={28} className="text-purple-600" />
              <div>
                <p className="font-semibold">Guide #{i}</p>
                <a href="#" className="text-blue-600 underline text-sm" download>Download PDF</a>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <button className="px-4 py-2 bg-purple-600 text-white rounded-lg">Show All</button>
        </div>
      </div>

      {/* FERTILIZER SCHEDULES */}
      <div className="border-2 border-black rounded-xl shadow p-5" style={{...gradientAnimation, background: "linear-gradient(-45deg, #FEEBC8, #FDBA74, #FB923C, #F97316)"}}>
        <h2 className="text-xl font-bold text-black-700 mb-4">Fertilizer Schedules</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1,2,3].map(i => (
            <div key={i} className="border rounded-xl p-4 flex items-center gap-3 shadow">
              <FileDown size={28} className="text-orange-600" />
              <div>
                <p className="font-semibold">Fertilizer Schedule #{i}</p>
                <a href="#" className="text-blue-600 underline text-sm" download>Download PDF</a>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <button className="px-4 py-2 bg-orange-600 text-white rounded-lg">Show All</button>
        </div>
      </div>

      {/* PEST / DISEASE DETECTION */}
      <div className="border-2 border-black rounded-xl shadow p-5" style={{...gradientAnimation, background: "linear-gradient(-45deg, #FECACA, #F87171, #EF4444, #DC2626)"}}>
        <h2 className="text-xl font-bold text-black-700 mb-4">Pest / Disease Recognition</h2>
        <label className="flex items-center gap-3 cursor-pointer">
          <Upload />
          <span className="font-semibold">Upload Plant Image</span>
          <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
        </label>
        {uploadedImage && <img src={uploadedImage} alt="Uploaded" className="w-48 mt-4 rounded-xl shadow" />}
        {prediction && (
          <div className="mt-4 p-4 border rounded-xl bg-red-50">
            <h3 className="font-bold text-red-700 text-lg">Detected: {prediction.pest}</h3>
            <p className="mt-2">{prediction.description}</p>
            <h4 className="font-semibold mt-3">Recommended Remedies:</h4>
            <ul className="list-disc ml-6 mt-1">{prediction.remedies.map((r, idx)=><li key={idx}>{r}</li>)}</ul>
          </div>
        )}
      </div>

      {/* SUCCESS STORIES */}
      <div className="border-2 border-black rounded-xl shadow p-5" style={{...gradientAnimation, background: "linear-gradient(-45deg, #FEF3C7, #FDE68A, #FCD34D, #FBBF24)"}}>
        <h2 className="text-xl font-bold text-black-700 mb-4">Success Stories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1,2,3].map(i => (
            <div key={i} className="border rounded-xl p-4 shadow">
              <p className="font-semibold text-lg">Farmer Story #{i}</p>
              <p className="text-sm mt-2">Brief success story about crop yield improvement...</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg">Show All</button>
        </div>
      </div>

      {/* DIGITAL FARM SIMULATOR */}
      <h1 className="text-3xl font-bold mt-10 text-green-700">Digital Farm Simulator</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">

        {/* LEFT: Summary + Charts */}
        <div className="space-y-6">
          <div className="border-2 border-black p-5 rounded-xl shadow" style={gradientAnimation}>
            <h2 className="text-lg font-bold text-green-700 mb-3">Simulation Summary</h2>
            <p><strong>Crop:</strong> {sim.crop}</p>
            <p><strong>Season:</strong> {sim.season}</p>
            <p><strong>Weather:</strong> {sim.weather}</p>
            <p><strong>Soil:</strong> {sim.soil}</p>
            <p><strong>Fertilizer:</strong> {sim.fertilizer} ({sim.fertilizerPerc}%)</p>
            <p><strong>Pest Severity:</strong> {sim.pestSeverity}</p>
            <p><strong>Irrigation:</strong> {sim.irrigation} ({sim.irrigationCycles} cycles/day)</p>
            <p><strong>Daily Water:</strong> {simResult.dailyWater} L</p>
            <div className="mt-4 p-3 bg-green-50 rounded-xl">
              <p className="font-semibold text-green-700">Estimated Yield:</p>
              <p className="mt-1 font-bold">{simResult.expectedYield} t/ha ({simResult.yieldPercChange}% vs base)</p>
            </div>
          </div>

          <div className="border-2 border-black p-5 rounded-xl shadow" style={gradientAnimation}>
            <h3 className="font-semibold mb-2">Yield Comparison</h3>
            <Bar data={yieldCompareData} options={{ responsive: true, plugins: { legend: { display: false } }}} />
          </div>

          <div className="border-2 border-black p-5 rounded-xl shadow" style={gradientAnimation}>
            <h3 className="font-semibold mb-2">Water Usage Trend</h3>
            <Line data={waterTrendData} height={250} options={{ responsive: true, plugins: { legend: { display: false } }}} />
          </div>
        </div>

        {/* RIGHT: Controls + Fertilizer Pie */}
        <div className="space-y-6">
          <div className="border-2 border-black p-5 rounded-xl shadow" style={gradientAnimation}>
            <h2 className="text-lg font-bold text-green-700 mb-3">Controls</h2>
            <div className="space-y-4">
              <div><label>Crop</label>
                <select className="w-full border p-2 rounded" value={sim.crop} onChange={e=>updateSim("crop", e.target.value)}>
                  <option>Sunflower</option><option>Soybean</option><option>Mustard</option>
                </select>
              </div>
              <div><label>Season</label>
                <select className="w-full border p-2 rounded" value={sim.season} onChange={e=>updateSim("season", e.target.value)}>
                  <option>Rabi</option><option>Kharif</option><option>Zaid</option>
                </select>
              </div>
              <div><label>Weather</label>
                <select className="w-full border p-2 rounded" value={sim.weather} onChange={e=>updateSim("weather", e.target.value)}>
                  <option>Sunny</option><option>Rainy</option><option>Cloudy</option><option>Stormy</option>
                </select>
              </div>
              <div><label>Soil</label>
                <select className="w-full border p-2 rounded" value={sim.soil} onChange={e=>updateSim("soil", e.target.value)}>
                  <option>Loamy</option><option>Sandy</option><option>Clay</option><option>Black Soil</option>
                </select>
              </div>
              <div><label>Fertilizer Type</label>
                <select className="w-full border p-2 rounded" value={sim.fertilizer} onChange={e=>updateSim("fertilizer", e.target.value)}>
                  <option>NPK</option><option>Urea</option><option>DAP</option>
                </select>
              </div>
              <div><label>Fertilizer (% recommended): {sim.fertilizerPerc}</label>
                <input type="range" min="50" max="150" value={sim.fertilizerPerc} onChange={e=>updateSim("fertilizerPerc", Number(e.target.value))} className="w-full" />
              </div>
              <div><label>Pest Severity: {sim.pestSeverity}</label>
                <input type="range" min="0" max="100" value={sim.pestSeverity} onChange={e=>updateSim("pestSeverity", Number(e.target.value))} className="w-full" />
              </div>
              <div><label>Irrigation</label>
                <select className="w-full border p-2 rounded" value={sim.irrigation} onChange={e=>updateSim("irrigation", e.target.value)}>
                  <option>Drip</option><option>Sprinkler</option><option>Furrow</option>
                </select>
              </div>
              <div><label>Irrigation Cycles/day: {sim.irrigationCycles}</label>
                <input type="range" min="1" max="5" value={sim.irrigationCycles} onChange={e=>updateSim("irrigationCycles", Number(e.target.value))} className="w-full" />
              </div>
            </div>
          </div>

          <div className="border-2 border-black p-5 rounded-xl shadow" style={gradientAnimation}>
            <h3 className="font-semibold mb-2">Fertilizer Impact</h3>
            <Doughnut data={fertilizerImpactData} height={250} />
          </div>
        </div>
      </div>
    </div>
  );
}
