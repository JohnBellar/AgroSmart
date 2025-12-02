import { useLocation, useNavigate } from "react-router-dom";
import { verifyOtp } from "../api/auth";
import { useState } from "react";

export default function VerifyOTP() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");

  const handleVerify = async () => {
    try {
      const res = await verifyOtp(state.email, otp);

      // store token and role in localStorage
      localStorage.setItem("token", res.token);
      localStorage.setItem("role", state.role || "farmer"); // fallback

      alert("Account verified! Redirecting...");

      if (state.role === "admin") navigate("/admin");
      else navigate("/farmer");
    } catch (err) {
      alert(err.response?.data?.error || "Invalid OTP");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-3">Verify OTP</h1>

      <p className="mb-3">OTP sent to: <strong>{state.email}</strong></p>

      <input
        type="text"
        placeholder="Enter OTP"
        className="border p-2 w-full mb-2"
        onChange={(e) => setOtp(e.target.value)}
      />

      <button
        onClick={handleVerify}
        className="bg-blue-600 text-white px-4 py-2 rounded w-full"
      >
        Verify
      </button>
    </div>
  );
}
