import axios from "axios";

// Use correct environment variable
const API = import.meta.env.VITE_API_URL || "http://localhost:5001/api";

// Map frontend category strings to backend
const mapFrontendToBackend = {
  "training videos": "trainingVideo",
  "step-by-step guides": "guide",
  "fertiliser schedules": "fertilizer",
  "success stories": "story",
};

export const fetchKnowledgeBase = (token, category) => {
  const backendCategory = mapFrontendToBackend[category.toLowerCase()] || category;
  let url = `${API}/knowledge-base`;
  if (backendCategory) url += `?category=${encodeURIComponent(backendCategory)}`;
  return axios.get(url, { headers: { Authorization: `Bearer ${token}` } });
};

export const uploadKnowledgeBaseFile = (token, formData) =>
  axios.post(`${API}/knowledge-base/upload`, formData, {
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
  });

export const deleteKnowledgeBaseItem = (token, id) =>
  axios.delete(`${API}/knowledge-base/${id}`, { headers: { Authorization: `Bearer ${token}` } });
