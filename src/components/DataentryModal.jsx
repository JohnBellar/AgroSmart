// src/components/DataEntryModal.jsx
import React, { useState, useEffect } from "react";

export default function DataEntryModal({ title, data, onClose, onSave, farmersList = [] }) {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    if (data && data.length > 0) {
      // Deep copy to avoid mutating props directly
      setRecords(data.map(item => ({ ...item })));
    } else {
      setRecords([]);
    }
  }, [data]);

  const handleChange = (index, key, value) => {
    const updated = [...records];
    // Convert to number if the field is numeric
    updated[index][key] = key === "value" || !isNaN(value) ? Number(value) : value;
    setRecords(updated);
  };

  const handleAddRow = () => {
    let newRow = {};

    if (title === "Sensor Deployment Status") {
      // For sensor deployment, ensure farmerId and location exist
      newRow = {
        farmerId: farmersList.length > 0 ? farmersList[0]._id : "",
        location: "",
        value: 0, // optional
      };
    } else if (data && data.length > 0) {
      // Copy keys from first row
      newRow = Object.keys(data[0]).reduce((acc, k) => ({ ...acc, [k]: "" }), {});
    } else {
      newRow = { name: "", value: 0 };
    }

    setRecords([...records, newRow]);
  };

  const handleRemoveRow = (index) => {
    const updated = [...records];
    updated.splice(index, 1);
    setRecords(updated);
  };

  const handleSave = () => {
    onSave(records);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl w-11/12 max-w-4xl overflow-y-auto max-h-[90vh]">
        <h2 className="text-2xl font-bold mb-4">{title}</h2>

        <table className="w-full border border-gray-300 border-collapse mb-4">
          <thead className="bg-gray-100">
            <tr>
              {records.length > 0 && Object.keys(records[0]).map((key, idx) => (
                <th key={idx} className="border border-gray-300 px-2 py-1 text-left">
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </th>
              ))}
              <th className="border border-gray-300 px-2 py-1">Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                {Object.entries(row).map(([key, value], i) => (
                  <td key={i} className="border border-gray-300 px-2 py-1">
                    {title === "Sensor Deployment Status" && key === "farmerId" ? (
                      <select
                        value={value || ""}
                        onChange={(e) => handleChange(idx, key, e.target.value)}
                        className="w-full p-1 border rounded"
                      >
                        <option value="">Select Farmer</option>
                        {farmersList.map(f => (
                          <option key={f._id} value={f._id}>
                            {f.name} ({f.email})
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={typeof value === "number" ? "number" : "text"}
                        value={value}
                        onChange={(e) => handleChange(idx, key, e.target.value)}
                        className="w-full p-1 border rounded"
                      />
                    )}
                  </td>
                ))}
                <td className="border border-gray-300 px-2 py-1 flex gap-1">
                  <button
                    className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                    onClick={() => handleRemoveRow(idx)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-between mt-4">
          <button className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400" onClick={handleAddRow}>
            Add Row
          </button>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400" onClick={onClose}>
              Cancel
            </button>
            <button className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600" onClick={handleSave}>
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
