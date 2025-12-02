// src/components/Sidebar.jsx
import { Link } from "react-router-dom";

export default function Sidebar({ activePage, setActivePage }) {
  const modules = [
    { id: "Home", path: "home" },
    { id: "CropRecommendation", path: "crop-recommendation" },
    { id: "MarketPrices", path: "market-prices" },
    { id: "FarmHealth", path: "farm-health" },
    { id: "SmartIrrigation", path: "smart-irrigation" },
    { id: "KnowledgeBase", path: "knowledge-base" },
    { id: "ProfileSupport", path: "profile-support" },
  ];

  return (
    <div className="w-64 bg-green-600 text-white flex flex-col h-full p-4">
      <h1 className="text-2xl font-bold mb-6">🌾 AgroSmart</h1>

      {modules.map((mod) => (
        <Link
          key={mod.id}
          to={`/farmer/${mod.path}`}
          onClick={() => setActivePage(mod.id)}
          className={`block text-left px-3 py-2 mb-2 rounded hover:bg-green-500 ${
            activePage === mod.id ? 'bg-green-700 font-bold' : ''
          }`}
        >
          {mod.id}
        </Link>
      ))}
    </div>
  );
}
