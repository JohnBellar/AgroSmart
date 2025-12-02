import React, { useState } from "react";
import { Bell } from "lucide-react";

// ---------- Dummy Data ----------
const officersData = [
  { id: 1, name: "Rajesh Kumar", role: "Officer", email: "rajesh@example.com" },
  { id: 2, name: "Priya Sharma", role: "Admin", email: "priya@example.com" },
];

const ticketsData = [
  { id: 1, farmer: "Suresh Patel", issue: "Irrigation pump malfunction", status: "Pending" },
  { id: 2, farmer: "Anita Reddy", issue: "Pest attack on mustard", status: "In Progress" },
];

export default function RolePermissions() {
  const [officers, setOfficers] = useState(officersData);
  const [tickets, setTickets] = useState(ticketsData);

  const addOfficer = () => {
    const newOfficer = { id: Date.now(), name: "New Officer", role: "Officer", email: "new@example.com" };
    setOfficers([...officers, newOfficer]);
  };

  const resetPassword = (id) => {
    alert(`Password reset for officer ID: ${id}`);
  };

  const revokeAccess = (id) => {
    alert(`Access revoked for officer ID: ${id}`);
  };

  const assignTicket = (id) => {
    alert(`Ticket ID ${id} assigned to support`);
  };

  return (
    <div className="p-6 w-full">

      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-6 bg-white px-4 py-2 rounded shadow-lg w-fit">
        Permission and Support
      </h1>

      {/* ---------- User Role & Permission Control ---------- */}
      <div className="border border-black rounded-xl p-6 mb-6 bg-gradient-to-r from-green-100 via-green-200 to-green-300 animate-gradient">
        <h2 className="text-2xl font-bold mb-4 bg-white px-3 py-1 rounded shadow w-fit">
          User Role & Permission Control
        </h2>

        <div className="flex flex-col gap-4">
          {officers.map((officer) => (
            <div key={officer.id} className="flex justify-between items-center bg-white p-4 rounded shadow">
              <div>
                <p className="font-semibold">{officer.name}</p>
                <p className="text-sm text-gray-600">{officer.role} | {officer.email}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => resetPassword(officer.id)}
                  className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Reset Password
                </button>
                <button
                  onClick={() => revokeAccess(officer.id)}
                  className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Revoke Access
                </button>
              </div>
            </div>
          ))}
          <button
            onClick={addOfficer}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 w-fit"
          >
            Add New Officer
          </button>
        </div>
      </div>

      {/* ---------- Support & Ticket Resolver ---------- */}
      <div className="border border-black rounded-xl p-6 bg-gradient-to-r from-yellow-100 via-yellow-200 to-yellow-300 animate-gradient">
        <h2 className="text-2xl font-bold mb-4 bg-white px-3 py-1 rounded shadow w-fit">
          Support & Ticket Resolver
        </h2>

        <div className="flex flex-col gap-4">
          {tickets.map((ticket) => (
            <div key={ticket.id} className="flex justify-between items-center bg-white p-4 rounded shadow">
              <div>
                <p className="font-semibold">{ticket.farmer}</p>
                <p className="text-sm text-gray-600">{ticket.issue}</p>
                <p className="text-xs font-medium text-gray-500">Status: {ticket.status}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => assignTicket(ticket.id)}
                  className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                >
                  Assign
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
