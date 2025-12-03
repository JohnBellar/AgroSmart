import React, { useEffect, useState } from "react";
import { UploadCloud, Loader2, Bell } from "lucide-react";
import { fetchKnowledgeBase, uploadKnowledgeBaseFile } from "../api/knowledgeBaseApi";
import axios from "axios";

export default function KnowledgeBaseManagement() {
  const [knowledgeBase, setKnowledgeBase] = useState({});
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState({});
  const [notificationText, setNotificationText] = useState("");

  const categoriesFrontend = [
    "training videos",
    "step-by-step guides",
    "fertiliser schedules",
    "success stories",
  ];

  const API = import.meta.env.VITE_API_URL || "http://localhost:5001/api";

  const fetchDocs = async () => {
    try {
      const token = localStorage.getItem("token");
      const grouped = {};
      for (const cat of categoriesFrontend) {
        const res = await fetchKnowledgeBase(token, cat);
        grouped[cat] = res.data || [];
      }
      setKnowledgeBase(grouped);
    } catch (err) {
      console.error("Error fetching knowledge base:", err);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  const handleUpload = async (category, event) => {
    const file = event.target.files[0];
    if (!file) return;

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("file", file);
      formData.append("category", category); // backend maps it internally
      formData.append("language", "English");

      await uploadKnowledgeBaseFile(token, formData);
      await fetchDocs();
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Upload failed!");
    }
    setLoading(false);
  };

  const toggle = (cat) => setExpanded(prev => ({ ...prev, [cat]: !prev[cat] }));

  const sendNotification = async () => {
    if (!notificationText.trim()) return alert("Enter message");

    try {
      const token = localStorage.getItem("token");
      await axios.post(`${API}/notifications/broadcast`, { message: notificationText }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Notification sent!");
      setNotificationText("");
    } catch (err) {
      console.error("Notification error:", err);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold mb-4 text-gray-900">Knowledge Base Management</h1>

      {loading && (
        <div className="flex items-center gap-2 text-blue-600">
          <Loader2 className="animate-spin" size={22} /> Uploading...
        </div>
      )}

      {categoriesFrontend.map((cat, idx) => (
        <div key={idx} className="border border-black bg-gradient-to-r from-green-200 via-emerald-100 to-teal-200 rounded-xl p-6">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-xl font-bold capitalize bg-white px-3 py-1 rounded shadow">{cat}</h2>
            <label className="flex items-center gap-2 cursor-pointer bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800">
              <UploadCloud size={20} /> Upload
              <input type="file" className="hidden" onChange={e => handleUpload(cat, e)} />
            </label>
          </div>

          <ul className="space-y-2">
            {(expanded[cat] ? knowledgeBase[cat] : knowledgeBase[cat]?.slice(0,3))?.map(doc => (
              <li key={doc._id} className="p-3 bg-white rounded-lg shadow flex justify-between">
                <span className="font-medium">{doc.title}</span>
                <button className="text-blue-600 underline" onClick={() => window.open(doc.fileUrl, "_blank")}>View</button>
              </li>
            ))}
          </ul>

          {knowledgeBase[cat]?.length > 3 && (
            <button className="mt-3 text-sm text-blue-700 hover:underline" onClick={() => toggle(cat)}>
              {expanded[cat] ? "Show Less" : "Show All"}
            </button>
          )}
        </div>
      ))}

      <div className="border border-black rounded-xl p-6 bg-gradient-to-r from-yellow-200 via-amber-100 to-orange-200 w-full">
        <label className="block font-semibold mb-2">Send Notification to All Farmers</label>
        <textarea
          rows={3}
          className="border rounded p-2 w-full mb-2"
          value={notificationText}
          onChange={e => setNotificationText(e.target.value)}
          placeholder="Type your message..."
        />
        <button onClick={sendNotification} className="px-4 py-2 bg-green-700 text-white rounded hover:bg-green-800 flex items-center gap-2">
          <Bell size={20} /> Send Notification
        </button>
      </div>
    </div>
  );
}
