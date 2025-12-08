// src/pages/SensorManagement.jsx
import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import {
  getMaintenanceSchedule,
  getTechnicians,
  addTechnician,
  assignTaskToTechnician,
  getFirmwareStatus,
  getMLModels,
  uploadDataset,
  retrainMLModel,
  addDevice,
} from "../api/sensorApi";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
} from "recharts";

const FIRMWARE_PIE_COLORS = ["#10B981", "#F59E0B", "#EF4444", "#3B82F6"];
const DEFAULT_ML_MODELS = [
  "Yield Prediction",
  "Crop Recommendation",
  "Pest/Disease Prediction",
  "Irrigation Requirement",
  "Fertilizer Recommendation",
  "Market Price Prediction",
  "Satellite Crop Health",
];

export default function SensorManagement() {
  // data states
  const [maintenance, setMaintenance] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [firmware, setFirmware] = useState([]); // array of { device, version, status, lastUpdated, _id? }
  const [mlModels, setMLModels] = useState([]); // from backend or fallback
  const [mlMetrics, setMLMetrics] = useState({}); // metrics keyed by model id/name

  // UI states
  const [newTask, setNewTask] = useState({ work: "", technicianId: "", status: "Pending" });
  const [newTechnician, setNewTechnician] = useState({ name: "", email: "" });
  const [selectedFiles, setSelectedFiles] = useState({}); // modelId -> FileList
  const [editingFirmware, setEditingFirmware] = useState(null); // record currently being edited
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    fetchAll();
  }, []);

  async function fetchAll() {
    await Promise.all([fetchMaintenance(), fetchTechnicians(), fetchFirmware(), fetchMLModels()]);
  }

  // ---------- FETCHERS ----------
  const fetchMaintenance = async () => {
    try {
      const data = await getMaintenanceSchedule();
      setMaintenance(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("fetchMaintenance:", err);
      setMaintenance([]);
    }
  };

  const fetchTechnicians = async () => {
    try {
      const data = await getTechnicians();
      setTechnicians(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("fetchTechnicians:", err);
      setTechnicians([]);
    }
  };

  const fetchFirmware = async () => {
    try {
      const data = await getFirmwareStatus();
      setFirmware(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("fetchFirmware:", err);
      setFirmware([]);
    }
  };

  const fetchMLModels = async () => {
    try {
      const data = await getMLModels();
      // normalize: if backend returns empty, use default models with ids = name
      if (!Array.isArray(data) || data.length === 0) {
        setMLModels(DEFAULT_ML_MODELS.map((name) => ({ id: name, name })));
      } else {
        setMLModels(data);
      }
    } catch (err) {
      console.error("fetchMLModels:", err);
      setMLModels(DEFAULT_ML_MODELS.map((name) => ({ id: name, name })));
    }
  };

  // ---------- Excel upload & parsing (Option 1 format) ----------
  // Expected columns: device | version | status | lastUpdated
  const handleExcelUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data);
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];
      const json = XLSX.utils.sheet_to_json(worksheet, { defval: "" });

      // map and sanitize rows
      const parsed = json
        .map((row) => {
          // accept columns in any capitalization
          const device = row.device ?? row.Device ?? row.DEVICE ?? row["Device Name"] ?? "";
          const version = row.version ?? row.Version ?? "";
          const status = row.status ?? row.Status ?? "";
          const lastUpdated = row.lastUpdated ?? row["lastUpdated"] ?? row["Last Updated"] ?? "";
          if (!device) return null; // skip invalid rows
          return { device: String(device), version: String(version), status: String(status), lastUpdated: String(lastUpdated) };
        })
        .filter(Boolean);

      if (parsed.length === 0) return alert("No valid rows found in Excel (need `device` column).");

      // update local state and optionally push to backend (we just update UI)
      setFirmware(parsed);
    } catch (err) {
      console.error("handleExcelUpload:", err);
      alert("Failed to parse Excel file.");
    } finally {
      // reset input (optional)
      e.target.value = "";
    }
  };

  // ---------- Firmware helpers: aggregation for charts ----------
  const getStatusDistribution = () => {
    const counts = {};
    firmware.forEach((f) => {
      const key = (f.status || "Unknown").toString();
      counts[key] = (counts[key] || 0) + 1;
    });
    return Object.entries(counts).map(([status, count]) => ({ name: status, value: count }));
  };

  const getVersionCounts = () => {
    const counts = {};
    firmware.forEach((f) => {
      const key = (f.version || "unknown").toString();
      counts[key] = (counts[key] || 0) + 1;
    });
    // convert to array sorted by count desc
    return Object.entries(counts)
      .map(([version, count]) => ({ version, count }))
      .sort((a, b) => b.count - a.count);
  };

  // ---------- Maintenance / Technician handlers ----------
  const handleAddTask = async () => {
    if (!newTask.work || !newTask.technicianId) return alert("Please fill work and select technician.");
    try {
      // wrap task object properly
      await assignTaskToTechnician(newTask.technicianId, { task: newTask.work, status: newTask.status || "Pending" });
      setNewTask({ work: "", technicianId: "", status: "Pending" });
      await fetchMaintenance();
    } catch (err) {
      console.error("handleAddTask:", err);
      alert("Failed to add task. Check console.");
    }
  };

  const handleAddTechnician = async () => {
    if (!newTechnician.name || !newTechnician.email) return alert("Please enter name and email.");
    try {
      const saved = await addTechnician(newTechnician);
      if (!saved?._id) throw new Error("Backend did not return _id.");
      setNewTechnician({ name: "", email: "" });
      await fetchTechnicians();
    } catch (err) {
      console.error("handleAddTechnician:", err);
      alert("Failed to add technician. Check console.");
    }
  };
  // ---------- ML handlers ----------
  const handleFileSelect = (modelId, fileList) => {
    setSelectedFiles((s) => ({ ...s, [modelId]: fileList }));
  };  
  
  const handleUploadDataset = async (modelId) => {
    const files = selectedFiles[modelId];
    if (!files || files.length === 0) return alert("Select file(s) first.");
    try {
      // encode modelId in URL
      const encodedId = encodeURIComponent(modelId);
      await uploadDataset(encodedId, Array.from(files));
      alert("Dataset uploaded successfully.");
      // optionally re-fetch ML models or metrics
      await fetchMLModels();
    } catch (err) {
      console.error("handleUploadDataset:", err);
      alert("Upload failed. Check console.");
    }
  };
  

  const handleRetrainModel = async (modelId) => {
    try {
      const encodedId = encodeURIComponent(modelId);
      const metrics = await retrainMLModel(encodedId);
      setMLMetrics((m) => ({ ...m, [modelId]: metrics }));
      alert("Retrain job submitted. Metrics updated.");
    } catch (err) {
      console.error("handleRetrainModel:", err);
      alert("Retrain failed. Check console.");
    }
  };

  // ---------- Firmware edit modal ----------
  const openEditModal = (rec = null) => {
    setEditingFirmware(rec ? { ...rec } : { device: "", version: "", status: "", lastUpdated: "" });
    setShowEditModal(true);
  };

  const saveFirmwareEdit = async () => {
    if (!editingFirmware?.device) return alert("Device name required.");
  
    try {
      if (!editingFirmware._id) {
        // Add new device
        const saved = await addDevice(editingFirmware);
        if (saved?._id) editingFirmware._id = saved._id;
      } else {
        // Optionally update existing device (if you implement updateDevice in API)
        // await updateDevice(editingFirmware._id, editingFirmware);
      }
  
      // update local firmware list
      setFirmware((prev) => {
        const index = prev.findIndex((p) =>
          editingFirmware._id ? p._id === editingFirmware._id : p.device === editingFirmware.device
        );
        if (index >= 0) {
          const copy = [...prev];
          copy[index] = { ...editingFirmware };
          return copy;
        }
        return [...prev, { ...editingFirmware }];
      });
  
      setShowEditModal(false);
      setEditingFirmware(null);
    } catch (err) {
      console.error("saveFirmwareEdit:", err);
      alert("Failed to save firmware record. Check console.");
    }
  };

  // ---------- small helpers ----------
  const safeMap = (arr) => (Array.isArray(arr) ? arr : []);

  // ---------- UI ----------
  const statusDistribution = getStatusDistribution();
  const versionCounts = getVersionCounts();

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold mb-2 text-gray-900">Sensor & ML Management</h1>

      {/* Maintenance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border rounded-xl p-6 bg-gradient-to-r from-blue-200 via-cyan-100 to-teal-200">
          <h2 className="text-2xl font-bold mb-4 bg-white inline-block px-3 py-1 rounded shadow">Maintenance Schedule</h2>

          <div className="space-y-3">
            {safeMap(maintenance).length === 0 ? (
              <p className="text-gray-600">No maintenance tasks scheduled.</p>
            ) : (
              safeMap(maintenance).map((m, i) => (
                <div key={i} className="p-3 rounded-md bg-white shadow flex justify-between items-center">
                  <div>
                    <p className="font-semibold">{m.work}</p>
                    <p className="text-sm text-gray-700">Technician: {m.technician ?? m.technicianName ?? "—"}</p>
                    <p className="text-sm text-gray-700">Status: {m.status}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-3 items-center">
            <input
              type="text"
              placeholder="Work description"
              value={newTask.work}
              onChange={(e) => setNewTask({ ...newTask, work: e.target.value })}
              className="border p-2 rounded w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <select
              value={newTask.technicianId}
              onChange={(e) => setNewTask({ ...newTask, technicianId: e.target.value })}
              className="border p-2 rounded w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Select Technician</option>
              {safeMap(technicians).map((t) => (
                <option key={t._id ?? t.id ?? t.email ?? t.name} value={t._id ?? t.id ?? t.email ?? t.name}>
                  {t.name} {t.region ? `(${t.region})` : ""}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Status"
              value={newTask.status}
              onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
              className="border p-2 rounded w-full md:w-48 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <button onClick={handleAddTask} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Add Task
            </button>
          </div>
        </div>

        {/* Add Technician */}
        <div className="border rounded-xl p-6 bg-gradient-to-r from-purple-200 via-pink-100 to-rose-200">
          <h2 className="text-2xl font-bold mb-4 bg-white inline-block px-3 py-1 rounded shadow">Technician Allocation</h2>

          <div className="space-y-3">
            {safeMap(technicians).length === 0 ? (
              <p className="text-gray-600">No technicians yet.</p>
            ) : (
              safeMap(technicians).map((t) => (
                <div key={t._id ?? t.email ?? t.name} className="p-3 bg-white rounded-md shadow flex justify-between items-center">
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-sm text-gray-700">{t.region ?? t.email ?? ""}</p>
                  </div>
                  <div className="text-sm text-gray-700">Assigned: {t.assigned ?? 0}</div>
                </div>
              ))
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-3 items-center">
            <input
              type="text"
              placeholder="Technician Name"
              value={newTechnician.name}
              onChange={(e) => setNewTechnician({ ...newTechnician, name: e.target.value })}
              className="border p-2 rounded w-full md:w-56 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <input
              type="email"
              placeholder="Technician Email"
              value={newTechnician.email}
              onChange={(e) => setNewTechnician({ ...newTechnician, email: e.target.value })}
              className="border p-2 rounded w-full md:w-56 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <button onClick={handleAddTechnician} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Add Technician
            </button>
          </div>
        </div>
      </div>

      {/* Firmware updates */}
      <div className="border rounded-xl p-6 bg-gradient-to-r from-orange-200 via-yellow-100 to-amber-200">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold mb-2 bg-white inline-block px-3 py-1 rounded shadow">Firmware Update Status</h2>
          <div className="flex items-center gap-3">
            <label className="bg-white px-3 py-1 rounded shadow cursor-pointer">
              Upload Excel
              <input type="file" accept=".xlsx,.xls" onChange={handleExcelUpload} className="hidden" />
            </label>
            <button onClick={() => openEditModal(null)} className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">Add New Device</button>
          </div>
        </div>

        {/* firmware list */}
        <div className="mt-4 space-y-3">
          {firmware.length === 0 ? (
            <p className="text-gray-600">No firmware data loaded. Upload Excel to visualize or add a device.</p>
          ) : (
            firmware.map((f, i) => (
              <div key={f._id ?? f.device + i} className="p-3 bg-white rounded-md shadow flex justify-between items-center">
                <div>
                  <p className="font-semibold">{f.device}</p>
                  <p className="text-sm text-gray-700">Version: {f.version}</p>
                  <p className="text-sm text-gray-700">Last Updated: {f.lastUpdated}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => alert(JSON.stringify(f, null, 2))} className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">View Details</button>
                  <button onClick={() => openEditModal(f)} className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">Edit Details</button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Charts: Status pie + Version counts bar */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded shadow" style={{ minHeight: 300, minWidth: 0 }}>
            <h3 className="font-semibold mb-2">Status Distribution</h3>
            <div style={{ width: "100%", height: 260, minWidth: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={statusDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius="80%" label>
                    {statusDistribution.map((entry, idx) => (
                      <Cell key={idx} fill={FIRMWARE_PIE_COLORS[idx % FIRMWARE_PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-4 rounded shadow" style={{ minHeight: 300, minWidth: 0 }}>
            <h3 className="font-semibold mb-2">Versions (count)</h3>
            <div style={{ width: "100%", height: 260, minWidth: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={versionCounts}>
                  <XAxis dataKey="version" stroke="#444" />
                  <YAxis stroke="#444" />
                  <Tooltip />
                  <Bar dataKey="count" fill="#f97316" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* ML Models */}
      <div className="border rounded-xl p-6 bg-gradient-to-r from-green-200 via-lime-100 to-emerald-200">
        <h2 className="text-2xl font-bold mb-4 bg-white inline-block px-3 py-1 rounded shadow">ML Models</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mlModels.map((model) => {
            const modelId = model.id ?? model.name;
            return (
              <div key={modelId} className="p-4 bg-white rounded shadow space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{model.name}</h3>
                  <div className="text-sm text-gray-600">ID: {modelId}</div>
                </div>

                {/* file upload + actions */}
                <div className="flex flex-wrap gap-3 items-center">
                  <input
                    type="file"
                    multiple
                    onChange={(e) => handleFileSelect(modelId, e.target.files)}
                    className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
                  />
                  <button onClick={() => handleUploadDataset(modelId)} className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">Add Dataset</button>
                  <button onClick={() => handleRetrainModel(modelId)} className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600">Retrain</button>
                </div>

                {/* performance metrics */}
                <div>
                  <strong>Performance Metrics:</strong>
                  {mlMetrics[modelId] ? (
                    <pre className="text-xs bg-gray-100 p-2 rounded mt-2">{JSON.stringify(mlMetrics[modelId], null, 2)}</pre>
                  ) : (
                    <p className="text-sm text-gray-600 mt-1">No metrics yet. Retrain or upload dataset to update.</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Edit Firmware Modal */}
      {showEditModal && editingFirmware && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-11/12 max-w-2xl">
            <h3 className="text-xl font-semibold mb-3">Edit Firmware Record</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                value={editingFirmware.device}
                onChange={(e) => setEditingFirmware((s) => ({ ...s, device: e.target.value }))}
                className="border p-2 rounded"
                placeholder="Device"
              />
              <input
                value={editingFirmware.version}
                onChange={(e) => setEditingFirmware((s) => ({ ...s, version: e.target.value }))}
                className="border p-2 rounded"
                placeholder="Version"
              />
              <input
                value={editingFirmware.status}
                onChange={(e) => setEditingFirmware((s) => ({ ...s, status: e.target.value }))}
                className="border p-2 rounded"
                placeholder="Status"
              />
              <input
                value={editingFirmware.lastUpdated}
                onChange={(e) => setEditingFirmware((s) => ({ ...s, lastUpdated: e.target.value }))}
                className="border p-2 rounded"
                placeholder="Last Updated (YYYY-MM-DD)"
              />
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => { setShowEditModal(false); setEditingFirmware(null); }} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
              <button onClick={saveFirmwareEdit} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
