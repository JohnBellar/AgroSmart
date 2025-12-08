import axios from "axios";

// Create Axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || "http://localhost:5001/api",
});

// Attach auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/* =========================================================
   FARMERS
========================================================= */
export const getTotalFarmers = async () => {
  try {
    const res = await api.get("/admin/total-farmers");
    return res.data || { count: 0, farmers: [] };
  } catch (err) {
    console.error("Error fetching total farmers:", err.response?.data || err);
    return { count: 0, farmers: [] };
  }
};

export const addFarmer = async (farmerData) => {
  try {
    const payload = {
      name: farmerData.name || "",
      email: farmerData.email || "",
      phone: farmerData.phone || "",
      location: farmerData.location || "",
    };
    const res = await api.post("/admin/farmers", payload);
    return res.data;
  } catch (err) {
    console.error("Error adding farmer:", err.response?.data || err);
    throw err;
  }
};

export const removeFarmer = async (id) => {
  try {
    const res = await api.delete(`/admin/farmers/${id}`);
    return res.data;
  } catch (err) {
    console.error("Error removing farmer:", err.response?.data || err);
    throw err;
  }
};

/* =========================================================
   SEND NOTIFICATION
========================================================= */
export const sendNotification = async ({ farmerId, message }) => {
  try {
    const res = await api.post("/admin/send-notification", { farmerId, message });
    return res.data;
  } catch (err) {
    console.error("Error sending notification:", err.response?.data || err);
    throw err;
  }
};

/* =========================================================
   SENSOR DEPLOYMENT  (**UPDATED — NO FARMER ID REQUIRED**)
========================================================= */
export const getSensorDeployment = async () => {
  try {
    const res = await api.get("/admin/sensor-deployments");
    return res.data || [];
  } catch (err) {
    console.error("Error fetching sensor deployments:", err.response?.data || err);
    return [];
  }
};

export const addSensorDeployment = async (record) => {
  try {
    const payload = {
      location: record.location || "",
      sensorType: record.sensorType || "",
      status: record.status || "Active",
      lastMaintenance: record.lastMaintenance || null,
    };
    const res = await api.post("/admin/sensor-deployments", payload);
    return res.data;
  } catch (err) {
    console.error("Error adding sensor deployment:", err.response?.data || err);
    throw err;
  }
};

export const updateSensorDeployment = async (record) => {
  try {
    const payload = {
      _id: record._id,
      location: record.location || "",
      sensorType: record.sensorType || "",
      status: record.status || "Active",
      lastMaintenance: record.lastMaintenance || null,
    };
    const res = await api.put(`/admin/sensor-deployments/${payload._id}`, payload);
    return res.data;
  } catch (err) {
    console.error("Error updating sensor deployment:", err.response?.data || err);
    throw err;
  }
};

/* =========================================================
   REGIONAL CROP PATTERNS  (**UPDATED — area instead of value**)
========================================================= */
export const getRegionalCropPatterns = async () => {
  try {
    const res = await api.get("/admin/regional-crop-pattern");
    return res.data || [];
  } catch (err) {
    console.error("Error fetching regional crop patterns:", err.response?.data || err);
    return [];
  }
};

export const addRegionalCropPattern = async (record) => {
  try {
    const payload = {
      region: record.region || "",
      crop: record.crop || "",
      area: record.area || 0,
    };
    const res = await api.post("/admin/regional-crop-pattern", payload);
    return res.data;
  } catch (err) {
    console.error("Error adding regional crop pattern:", err.response?.data || err);
    throw err;
  }
};

export const updateRegionalCropPatterns = async (record) => {
  try {
    const payload = {
      _id: record._id,
      region: record.region || "",
      crop: record.crop || "",
      area: record.area || 0,
    };
    const res = await api.put(`/admin/regional-crop-pattern/${payload._id}`, payload);
    return res.data;
  } catch (err) {
    console.error("Error updating regional crop pattern:", err.response?.data || err);
    throw err;
  }
};

/* =========================================================
   DISTRICT OILSEED CULTIVATION  (**hectares instead of value**)
========================================================= */
export const getDistrictCultivation = async () => {
  try {
    const res = await api.get("/admin/district-oilseed");
    return res.data || [];
  } catch (err) {
    console.error("Error fetching district cultivation:", err.response?.data || err);
    return [];
  }
};

export const addDistrictOilSeed = async (record) => {
  try {
    const payload = {
      district: record.district || "",
      crop: record.crop || "",
      hectares: record.hectares || 0,
    };
    const res = await api.post("/admin/district-oilseed", payload);
    return res.data;
  } catch (err) {
    console.error("Error adding district oilseed data:", err.response?.data || err);
    throw err;
  }
};

export const updateDistrictCultivation = async (record) => {
  try {
    const payload = {
      _id: record._id,
      district: record.district || "",
      crop: record.crop || "",
      hectares: record.hectares || 0,
    };
    const res = await api.put(`/admin/district-oilseed/${payload._id}`, payload);
    return res.data;
  } catch (err) {
    console.error("Error updating district cultivation:", err.response?.data || err);
    throw err;
  }
};

/* =========================================================
   OILSEED IMPORT STATUS  (**quantity instead of value**)
========================================================= */
export const getOilseedImports = async () => {
  try {
    const res = await api.get("/admin/oilseed-imports");
    return res.data || [];
  } catch (err) {
    console.error("Error fetching oilseed imports:", err.response?.data || err);
    return [];
  }
};

export const addOilseedImport = async (record) => {
  try {
    const payload = {
      country: record.country || "",
      crop: record.crop || "",
      quantity: record.quantity || 0,
    };
    const res = await api.post("/admin/oilseed-imports", payload);
    return res.data;
  } catch (err) {
    console.error("Error adding oilseed import:", err.response?.data || err);
    throw err;
  }
};

export const updateOilseedImports = async (record) => {
  try {
    const payload = {
      _id: record._id,
      country: record.country || "",
      crop: record.crop || "",
      quantity: record.quantity || 0,
    };
    const res = await api.put(`/admin/oilseed-imports/${payload._id}`, payload);
    return res.data;
  } catch (err) {
    console.error("Error updating oilseed import:", err.response?.data || err);
    throw err;
  }
};
export const updateDistrictOilSeed = async (record) => {
  return updateDistrictCultivation(record);
};
