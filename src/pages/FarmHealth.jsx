import React, { useState, useEffect } from "react";
import { FaBolt, FaWifi, FaExclamationTriangle, FaCamera, FaArrowUp, FaArrowDown, FaArrowLeft, FaArrowRight, FaSun, FaTint, FaCloudRain, FaBatteryFull } from "react-icons/fa";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export default function FarmHealth() {
  const [sensors, setSensors] = useState({
    soilMoisture: 65,
    temperature: 30,
    humidity: 70,
    rainDetected: false,
    soilN: 40,
    soilP: 30,
    soilK: 25,
    sunlightHours: 10,
    roverObstacle: 50,
    roverSpeed: 50,
    battery: 80,
    signal: 3,
    lastUpdated: new Date().toLocaleString(),
    online: true,
    fault: false,
    faultySensors: ["Soil Moisture", "Temperature"]
  });

  const [roverState, setRoverState] = useState({ cameraOn: true, speed: 50 });
  const [techRequested, setTechRequested] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSensors(prev => ({
        ...prev,
        soilMoisture: Math.min(100, Math.max(0, prev.soilMoisture + (Math.random() * 4 - 2))),
        temperature: Math.min(50, Math.max(0, prev.temperature + (Math.random() * 2 - 1))),
        humidity: Math.min(100, Math.max(0, prev.humidity + (Math.random() * 3 - 1))),
        sunlightHours: Math.min(24, Math.max(0, prev.sunlightHours + (Math.random() * 0.5 - 0.25))),
        lastUpdated: new Date().toLocaleString()
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const moveRover = (dir) => alert(`Rover moving ${dir}`);
  const toggleCamera = () => setRoverState({ ...roverState, cameraOn: !roverState.cameraOn });
  const changeSpeed = (e) => setRoverState({ ...roverState, speed: e.target.value });
  const requestTech = () => setTechRequested(true);

  const sunlightData = {
    labels: ["Sunlight", "Remaining"],
    datasets: [{
      data: [sensors.sunlightHours, 24 - sensors.sunlightHours],
      backgroundColor: ["#facc15", "#e5e7eb"],
      hoverOffset: 4
    }]
  };

  const soilNPKData = {
    labels: ["N", "P", "K"],
    datasets: [{
      label: "Level %",
      data: [sensors.soilN, sensors.soilP, sensors.soilK],
      backgroundColor: ["#fbbf24", "#f87171", "#34d399"]
    }]
  };

  const soilNPKOptions = {
    indexAxis: "y",
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { x: { beginAtZero: true, max: 100 } }
  };

  return (
    <div className="p-8 min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      <h1 className="text-4xl font-bold mb-6 text-green-900">🚜 Farm & Sensor Health</h1>

      {/* Live Environment */}
      <div className="rounded-2xl shadow-lg p-6 mb-8 border-2 border-green-700 bg-gradient-to-r from-green-100 via-green-200 to-green-100 animate-gradient-x">
        <h2 className="text-2xl font-semibold mb-4 text-green-800">🌱 Live Environment Data</h2>
        <div className="grid md:grid-cols-3 gap-6">

          {/* Soil Moisture */}
          <div className="bg-green-50 p-4 rounded-xl border border-green-200 flex flex-col items-center justify-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <FaTint className="text-blue-500 text-2xl"/>
              <span className="font-semibold text-green-700">Soil Moisture</span>
            </div>
            <div className="relative w-full bg-green-200 rounded-full h-6">
              <div className="bg-blue-500 h-6 rounded-full animate-pulse" style={{ width: `${sensors.soilMoisture}%` }}></div>
              <span className="absolute w-full text-center font-bold text-white top-0 left-0 h-full flex items-center justify-center">{Math.round(sensors.soilMoisture)}%</span>
            </div>
          </div>

          {/* Temperature */}
          <div className="bg-green-50 p-4 rounded-xl border border-green-200 flex flex-col items-center">
            <div className="flex items-center gap-2 mb-2">
              <FaSun className="text-yellow-400 text-2xl animate-spin-slow"/>
              <span className="font-semibold text-green-700">Temperature</span>
            </div>
            <p className="text-red-600 font-bold text-xl">{Math.round(sensors.temperature)}°C</p>
          </div>

          {/* Humidity */}
          <div className="bg-green-50 p-4 rounded-xl border border-green-200 flex flex-col items-center">
            <div className="flex items-center gap-2 mb-2">
              <FaTint className="text-blue-400 text-2xl animate-bounce"/>
              <span className="font-semibold text-green-700">Humidity</span>
            </div>
            <p className="text-blue-700 font-bold text-xl">{Math.round(sensors.humidity)}%</p>
          </div>

          {/* Rain Detection */}
          <div className="bg-green-50 p-4 rounded-xl border border-green-200 flex flex-col items-center justify-center relative overflow-hidden">
            <span className="font-bold text-green-700 mb-4 text-lg">Rain Detection</span>
            {/* Sun & Clouds Animation */}
            {sensors.rainDetected ? (
              <FaCloudRain className="text-blue-500 text-5xl animate-bounce-slow mb-2"/>
            ) : (
              <div className="relative w-full flex justify-center">
                <FaSun className="text-yellow-400 text-5xl animate-float-sun-right"/>
                <div className="absolute top-0 left-10 text-6xl opacity-40 animate-float-cloud-right">☁️</div>
                <div className="absolute top-8 left-20 text-5xl opacity-30 animate-float-cloud-right">☁️</div>
              </div>
            )}
            <p className="font-bold text-green-800 mt-2">{sensors.rainDetected ? "🌧️ Raining" : " No Rain"}</p>
          </div>

          {/* Soil NPK */}
          <div className="bg-green-50 p-4 rounded-xl border border-green-200 flex flex-col gap-3 items-center">
            <span className="font-semibold text-green-700 mb-2">Soil NPK Levels</span>
            <Bar data={soilNPKData} options={soilNPKOptions} className="w-full h-32"/>
            <div className="flex justify-between w-full px-2 text-green-800 font-medium text-sm">
              <span>{sensors.soilN}%</span>
              <span>{sensors.soilP}%</span>
              <span>{sensors.soilK}%</span>
            </div>
          </div>

          {/* Sunlight Hours */}
          <div className="bg-green-50 p-4 rounded-xl border border-green-200 flex flex-col items-center">
            <span className="font-semibold text-green-700 mb-2">Sunlight Hours</span>
            <div className="w-32 h-32">
              <Pie data={sunlightData}/>
            </div>
            <span className="text-green-800 font-medium">{Math.round(sensors.sunlightHours)} / 24 hrs</span>
          </div>
        </div>
      </div>

      {/* Rover Camera */}
      <div className="rounded-2xl shadow-lg p-6 mb-8 border-2 border-green-700 bg-gradient-to-r from-blue-100 via-blue-200 to-blue-100 animate-gradient-x flex flex-col items-center w-full">
        <h2 className="text-2xl font-semibold mb-4 text-green-800">📷 Rover Camera</h2>
        <img src="/src/bg/roverip.png" alt="Rover" className="w-full max-h-[500px] object-contain rounded-lg shadow-inner mb-3"/>
        <button onClick={toggleCamera} className="bg-green-600 text-white w-full md:w-auto px-4 py-1 rounded-lg hover:bg-green-700 transition">
          {roverState.cameraOn ? "Turn Off" : "Turn On"}
        </button>
      </div>

      {/* Rover Controls */}
      <div className="rounded-2xl shadow-lg p-6 mb-8 border-2 border-green-700 bg-gradient-to-r from-yellow-100 via-yellow-200 to-yellow-100 animate-gradient-x">
        <h2 className="text-2xl font-semibold mb-4 text-green-800">🚀 Rover Controls</h2>
        <div className="flex flex-col md:flex-row gap-8 justify-between">
          <div className="flex flex-col gap-2 items-center">
            <h3 className="font-semibold text-green-700">Move Rover</h3>
            <div className="flex gap-2">
              <button onClick={()=>moveRover("forward")} className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition"><FaArrowUp/></button>
              <button onClick={()=>moveRover("backward")} className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition"><FaArrowDown/></button>
              <button onClick={()=>moveRover("left")} className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition"><FaArrowLeft/></button>
              <button onClick={()=>moveRover("right")} className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition"><FaArrowRight/></button>
            </div>
          </div>
          <div className="flex flex-col gap-2 items-center">
            <h3 className="font-semibold text-green-700">Speed Control</h3>
            <input type="range" min="0" max="100" value={roverState.speed} onChange={(e)=>changeSpeed(e)} className="w-48"/>
            <span className="text-green-800 font-medium">{roverState.speed}%</span>
          </div>
          <div className="flex flex-col gap-2 items-center">
            <h3 className="font-semibold text-green-700">Obstacle Distance</h3>
            <p className="text-green-800 font-medium">{sensors.roverObstacle} cm</p>
          </div>
        </div>
      </div>

      {/* Sensor Health */}
      <div className="rounded-2xl shadow-lg p-6 border-2 border-green-700 bg-gradient-to-r from-purple-700 via-pink-700 to-pink-700 to-purple-800 animate-gradient-x">
        <h2 className="text-2xl font-semibold mb-4 text-white">🔋 Sensor Health</h2>
        <div className="grid md:grid-cols-3 gap-6">

          {["Soil Moisture","Temperature","Humidity","Rain","NPK","Sunlight","Rover Battery","Signal"].map((name, idx)=>(
            <div key={idx} className="bg-green-50 p-4 rounded-xl border border-green-200 flex flex-col items-center">
              <span className="font-semibold text-green-700 mb-2">{name}</span>
              <div className={`w-4 h-4 rounded-full mb-1 ${sensors.faultySensors.includes(name) ? "bg-red-500" : "bg-green-500"}`}></div>
              <span className="text-green-800 font-medium">{sensors.faultySensors.includes(name) ? "Offline" : "Online"}</span>
            </div>
          ))}

          <div className="bg-green-50 p-4 rounded-xl border border-green-200 flex flex-col items-center">
            <span className="font-semibold text-green-700 mb-2">Battery</span>
            <FaBatteryFull className="text-3xl text-yellow-500 mb-1"/>
            <span className="text-green-800 font-medium">{sensors.battery}%</span>
          </div>

          <div className="bg-green-50 p-4 rounded-xl border border-green-200 flex flex-col items-center">
            <span className="font-semibold text-green-700 mb-2">Signal Strength</span>
            <div className="flex gap-1">
              {[1,2,3,4,5].map(i=>(
                <div key={i} className={`w-3 h-6 rounded ${i<=sensors.signal ? "bg-green-500" : "bg-gray-300"}`}></div>
              ))}
            </div>
            <span className="text-green-800 font-medium">{sensors.signal}/5</span>
          </div>

          <div className="bg-green-50 p-4 rounded-xl border border-green-200 flex flex-col items-center">
            <span className="font-semibold text-green-700 mb-2">Last Updated</span>
            <span className="text-green-800 font-medium">{sensors.lastUpdated}</span>
          </div>

          <div className="bg-green-50 p-4 rounded-xl border border-green-200 flex flex-col items-center">
            <span className="font-semibold text-green-700 mb-2">Faulty Sensors</span>
            {sensors.faultySensors.length > 0 ? (
              sensors.faultySensors.map((s,i)=><p key={i} className="text-red-600 font-medium text-sm">{s}</p>)
            ) : <p className="text-green-600 font-medium">No Faults</p>}
          </div>
        </div>

        {/* Full Width Support Button */}
        <div className="mt-6 w-full flex flex-col items-center gap-2">
          <button onClick={requestTech} className="bg-green-600 text-white w-full md:w-full px-4 py-3 rounded-lg hover:bg-green-700 transition font-semibold">
            Request Technician
          </button>
          {techRequested && <span className="text-green-800 font-medium text-center w-full">Technician Requested ✅</span>}
        </div>
      </div>
    </div>
  );
}
