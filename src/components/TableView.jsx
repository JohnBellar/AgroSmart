import React from "react";

export default function TableView({ title, data, onClose, onRemove, onAssignVisit }) {
  if (!data || data.length === 0) return null;

  // Determine if data is a farmers list
  const isFarmersList = data[0]._id !== undefined;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg p-6 w-11/12 max-w-5xl shadow-lg">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">{title}</h2>
          <button className="text-red-500 font-bold text-lg" onClick={onClose}>✕</button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto max-h-96">
          <table className="w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100 sticky top-0">
              <tr>
                {Object.keys(data[0]).map((key, idx) => (
                  <th key={idx} className="border border-gray-300 px-3 py-2 text-left">
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </th>
                ))}
                {isFarmersList && <th className="border border-gray-300 px-3 py-2">Actions</th>}
              </tr>
            </thead>

            <tbody>
              {data.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  {Object.entries(row).map(([key, value], i) => (
                    <td key={i} className="border border-gray-300 px-3 py-2">
                      {/* Handle objects or arrays in value */}
                      {typeof value === "object" ? JSON.stringify(value) : value}
                    </td>
                  ))}

                  {isFarmersList && (
                    <td className="border border-gray-300 px-3 py-2 flex gap-2">
                      <button
                        onClick={() => onAssignVisit(row._id)}
                        className="bg-purple-500 text-white px-2 py-1 rounded hover:bg-purple-600 text-sm"
                      >
                        Assign Visit
                      </button>
                      <button
                        onClick={() => onRemove(row._id)}
                        className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 text-sm"
                      >
                        Remove
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
