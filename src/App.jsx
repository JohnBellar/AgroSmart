import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// ---------- Auth Pages ----------
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import VerifyOTP from "./pages/VerifyOtp.jsx";

// ---------- Farmer Components ----------
import Sidebar from './components/Sidebar.jsx';
import Home from './pages/Home.jsx';
import CropRecommendation from './pages/CropRecommendation.jsx';
import MarketPrices from './pages/MarketPrices.jsx';
import FarmHealth from './pages/FarmHealth.jsx';
import SmartIrrigation from './pages/SmartIrrigation.jsx';
import KnowledgeBase from './pages/KnowledgeBase.jsx';
import ProfileSupport from './pages/ProfileSupport.jsx';

// ---------- Admin Components ----------
import AdminSidebar from "./Adminpages/AdminSidebar.jsx";
import AdminDashboard from "./Adminpages/AdminDashboard.jsx";
import SensorManagement from "./Adminpages/SensorManagement.jsx";
import KnowledgeBaseManagement from "./Adminpages/KnowledgeBaseManagement.jsx";
import RolePermissions from "./Adminpages/RolePermissions.jsx";

// ---------- Voice Assistant ----------
import VoiceAssistant from "./components/VoiceAssistant.jsx";

// ------------------------------------------------
// PROTECTED ROUTE
// ------------------------------------------------
function ProtectedRoute({ children, allowed }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) return <Navigate to="/login" replace />;
  if (allowed && !allowed.includes(role)) return <Navigate to="/login" replace />;

  return children;
}

// ------------------------------------------------
// FARMER LAYOUT
// ------------------------------------------------
function FarmerLayout() {
  return (
    <div className="flex h-screen bg-gray-50 relative">
      <Sidebar />
      <div className="flex-1 p-6 overflow-auto">
        <Routes>
          <Route index element={<Home />} /> {/* default route */}
          <Route path="home" element={<Home />} />
          <Route path="crop-recommendation" element={<CropRecommendation />} />
          <Route path="market-prices" element={<MarketPrices />} />
          <Route path="farm-health" element={<FarmHealth />} />
          <Route path="smart-irrigation" element={<SmartIrrigation />} />
          <Route path="knowledge-base" element={<KnowledgeBase />} />
          <Route path="profile-support" element={<ProfileSupport />} />
          <Route path="*" element={<Navigate to="home" replace />} />
        </Routes>
      </div>
      <VoiceAssistant />
    </div>
  );
}

// ------------------------------------------------
// ADMIN LAYOUT
// ------------------------------------------------
function AdminLayout() {
  return (
    <div className="flex h-screen bg-gray-50 relative">
      <AdminSidebar />
      <div className="flex-1 p-6 overflow-auto">
        <Routes>
          <Route index element={<AdminDashboard />} /> {/* default route */}
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="sensor-management" element={<SensorManagement />} />
          <Route path="knowledge-base-management" element={<KnowledgeBaseManagement />} />
          <Route path="role-permissions" element={<RolePermissions />} />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Routes>
      </div>
      <VoiceAssistant />
    </div>
  );
}

// ------------------------------------------------
// MAIN APP
// ------------------------------------------------
export default function App() {
  return (
    <Router>
      <Routes>
        {/* AUTH ROUTES */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />

        {/* FARMER DASHBOARD */}
        <Route
          path="/farmer/*"
          element={
            <ProtectedRoute allowed={["farmer"]}>
              <FarmerLayout />
            </ProtectedRoute>
          }
        />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowed={["admin"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        />

        {/* DEFAULT REDIRECT */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}
