import axios from "axios";

// Update to point to your backend port
const API_BASE = "http://localhost:5001/api/admin/sensor"; // <-- replace 5000 with your backend port

/* -----------------------------------------------------------
    🔧 1. MAINTENANCE SCHEDULE
------------------------------------------------------------*/
export const getMaintenanceSchedule = async () => {
  try {
    const res = await axios.get(`${API_BASE}/maintenance`);
    return Array.isArray(res.data) ? res.data : [];
  } catch (err) {
    console.error("Error fetching maintenance schedule:", err);
    return [];
  }
};

export const assignTaskToTechnician = async (technicianId, task) => {
  try {
    const res = await axios.post(`${API_BASE}/technicians/${technicianId}/assign-task`, { task });
    return res.data;
  } catch (err) {
    console.error("Error assigning task:", err);
    throw err;
  }
};

/* -----------------------------------------------------------
    🧑‍🔧 2. TECHNICIANS
------------------------------------------------------------*/
export const getTechnicians = async () => {
  try {
    const res = await axios.get(`${API_BASE}/technicians`);
    return Array.isArray(res.data) ? res.data : [];
  } catch (err) {
    console.error("Error fetching technicians:", err);
    return [];
  }
};

export const addTechnician = async (technician) => {
  try {
    const res = await axios.post(`${API_BASE}/technicians`, technician);
    return res.data;
  } catch (err) {
    console.error("Error adding technician:", err);
    throw err;
  }
};

/* -----------------------------------------------------------
    📡 3. DEVICES / FIRMWARE
------------------------------------------------------------*/
export const getFirmwareStatus = async () => {
  try {
    const res = await axios.get(`${API_BASE}/firmware/status`);
    return Array.isArray(res.data) ? res.data : [];
  } catch (err) {
    console.error("Error fetching firmware status:", err);
    return [];
  }
};

export const addDevice = async (device) => {
  try {
    const res = await axios.post(`${API_BASE}/devices`, device);
    return res.data;
  } catch (err) {
    console.error("Error adding device:", err);
    throw err;
  }
};

export const updateDevice = async (deviceId, device) => {
  try {
    const res = await axios.put(`${API_BASE}/devices/${deviceId}`, device);
    return res.data;
  } catch (err) {
    console.error("Error updating device:", err);
    throw err;
  }
};

/* -----------------------------------------------------------
    🤖 4. MACHINE LEARNING MODELS
------------------------------------------------------------*/
export const getMLModels = async () => {
  try {
    const res = await axios.get(`${API_BASE}/ml-models`);
    return Array.isArray(res.data) ? res.data : [];
  } catch (err) {
    console.error("Error fetching ML models:", err);
    return [];
  }
};

export const uploadDataset = async (modelId, files) => {
  try {
    const formData = new FormData();
    files.forEach((file) => formData.append("datasets", file));

    const res = await axios.post(`${API_BASE}/ml-models/${modelId}/upload`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data;
  } catch (err) {
    console.error("Error uploading dataset:", err);
    throw err;
  }
};

export const retrainMLModel = async (modelId) => {
  try {
    const res = await axios.post(`${API_BASE}/ml-models/${modelId}/retrain`);
    return res.data; // Returns performance metrics
  } catch (err) {
    console.error("Error retraining ML model:", err);
    throw err;
  }
};

export const getModelMetrics = async (modelId) => {
  try {
    const res = await axios.get(`${API_BASE}/ml-models/${modelId}/metrics`);
    return res.data;
  } catch (err) {
    console.error("Error fetching model metrics:", err);
    return null;
  }
};
