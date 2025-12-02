import React, { useState } from "react";
import { Bell } from "lucide-react";

// ---------- SAMPLE DATA ----------
const initialKnowledgeBase = {
  "Training Videos": [
    { name: "Sunflower Planting Basics.mp4", size: "12MB", type: "Video", language: "English" },
    { name: "Soybean Care Tips.mp4", size: "10MB", type: "Video", language: "Hindi" },
  ],
  "Step-by-step Guides": [
    { name: "Crop Rotation.pdf", size: "2MB", type: "PDF", language: "English" },
    { name: "Soil Preparation.pdf", size: "3MB", type: "PDF", language: "Hindi" },
  ],
  "Fertilizer Schedules": [
    { name: "NPK Schedule.pdf", size: "1MB", type: "PDF", language: "English" },
  ],
  "Success Stories": [
    { name: "Farmer Success Story 1.mp4", size: "15MB", type: "Video", language: "English" },
  ],
  "Yield Reports": [
    { name: "2023 Sunflower Yield.pdf", size: "2MB", type: "PDF", language: "English" },
  ],
};

export default function KnowledgeBaseManagement() {
  const [knowledgeBase, setKnowledgeBase] = useState(initialKnowledgeBase);
  const [expandedSections, setExpandedSections] = useState({});
  const [notificationText, setNotificationText] = useState("");
  const [searchText, setSearchText] = useState("");
  const [searchType, setSearchType] = useState("");
  const [searchLanguage, setSearchLanguage] = useState("");

  const handleFileUpload = (section, e) => {
    const files = Array.from(e.target.files).map((f) => ({
      name: f.name,
      size: `${f.size} bytes`,
      type: f.name.endsWith(".mp4") ? "Video" : "PDF",
      language: "English", // default for now
    }));
    setKnowledgeBase((prev) => ({
      ...prev,
      [section]: [...prev[section], ...files],
    }));
  };

  const toggleShowAll = (section) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleSendNotification = () => {
    if (notificationText.trim() === "") {
      alert("Enter a message to send!");
      return;
    }
    alert(`Notification sent to all farmers:\n"${notificationText}"`);
    setNotificationText("");
  };

  const filterItems = (items) =>
    items.filter(
      (item) =>
        item.name.toLowerCase().includes(searchText.toLowerCase()) &&
        (searchType === "" || item.type === searchType) &&
        (searchLanguage === "" || item.language === searchLanguage)
    );

  return (
    <div className="p-6 w-full space-y-8">
      <h1 className="text-3xl font-bold mb-4 text-gray-900">Knowledge Base Management</h1>

      {/* Search Filters */}
      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <input
          type="text"
          placeholder="Search..."
          className="border rounded p-2 flex-1"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <select
          className="border rounded p-2"
          value={searchType}
          onChange={(e) => setSearchType(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="PDF">PDF</option>
          <option value="Video">Video</option>
        </select>
        <select
          className="border rounded p-2"
          value={searchLanguage}
          onChange={(e) => setSearchLanguage(e.target.value)}
        >
          <option value="">All Languages</option>
          <option value="English">English</option>
          <option value="Hindi">Hindi</option>
          <option value="Tamil">Tamil</option>
          <option value="Telugu">Telugu</option>
        </select>
      </div>

      {/* Sections */}
      {Object.keys(knowledgeBase).map((section, idx) => {
        const items = filterItems(knowledgeBase[section]);
        const showAll = expandedSections[section];
        return (
          <div
            key={idx}
            className="border border-black rounded-xl p-6 bg-gradient-to-r from-green-200 via-emerald-100 to-teal-200 animate-gradient w-full"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold bg-white px-3 py-1 rounded shadow-lg w-fit">
                {section}
              </h2>
              <div>
                <label className="font-semibold mr-2">Upload</label>
                <input
                  type="file"
                  multiple
                  onChange={(e) => handleFileUpload(section, e)}
                  className="border rounded p-1"
                />
              </div>
            </div>

            <ul className="space-y-1">
              {(showAll ? items : items.slice(0, 3)).map((file, i) => (
                <li key={i} className="p-2 bg-white rounded shadow flex justify-between">
                  <span>{file.name}</span>
                  <span className="text-gray-500 text-sm">{file.size}</span>
                </li>
              ))}
            </ul>

            {items.length > 3 && (
              <button
                onClick={() => toggleShowAll(section)}
                className="mt-2 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                {showAll ? "Show Less" : "Show All"}
              </button>
            )}
          </div>
        );
      })}

      {/* Notification */}
      <div className="border border-black rounded-xl p-6 bg-gradient-to-r from-yellow-200 via-amber-100 to-orange-200 animate-gradient w-full">
        <label className="block font-semibold mb-2">Send Notification to All Farmers</label>
        <textarea
          rows={3}
          className="border rounded p-2 w-full mb-2"
          value={notificationText}
          onChange={(e) => setNotificationText(e.target.value)}
          placeholder="Type your message here..."
        />
        <button
          onClick={handleSendNotification}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center gap-2"
        >
          <Bell size={20} /> Send Notification
        </button>
      </div>
    </div>
  );
}
