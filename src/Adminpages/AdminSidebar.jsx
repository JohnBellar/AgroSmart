import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function AdminSidebar() {
  const location = useLocation();
  const [activePage, setActivePage] = useState("");

  const menu = [
    { id: "AdminDashboard", label: "Overview / Analytics", path: "dashboard" },
    { id: "SensorManagement", label: "Sensor / Device Management", path: "sensor-management" },
    { id: "KnowledgeBaseManagement", label: "Knowledge Base Management", path: "knowledge-base-management" },
    { id: "RolePermissions", label: "User Role & Permissions", path: "role-permissions" }
  ];

  useEffect(() => {
    // Highlight the current route on page load or navigation
    const current = menu.find(item => location.pathname.includes(item.path));
    if (current) setActivePage(current.id);
  }, [location.pathname]);

  return (
    <div className="w-64 bg-green-800 text-white p-4 flex flex-col">
      <h2 className="text-xl font-bold mb-6 text-center">🌾 AgroSmart</h2>
      <ul className="flex-1">
        {menu.map((item) => (
          <Link
            key={item.id}
            to={`/admin/${item.path}`}
            className={`block p-3 rounded-lg mb-2 cursor-pointer ${
              activePage === item.id ? "bg-green-600" : "hover:bg-green-700"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </ul>
    </div>
  );
}
