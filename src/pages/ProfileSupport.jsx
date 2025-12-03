import React, { useState, useEffect } from "react";
import axios from "axios";

export default function ProfileSupport() {
  const BACKEND_URL = "http://localhost:5001";

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    farmLocation: "",
    language: "English",
    photo: null,
  });

  const [ticket, setTicket] = useState({ subject: "", message: "" });
  const [ticketHistory, setTicketHistory] = useState([]);

  // Convert uploaded file to Base64
  const fileToBase64 = file =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });

  const handlePhotoUpload = async e => {
    const file = e.target.files[0];
    if (file) {
      const base64 = await fileToBase64(file);
      setProfile(prev => ({ ...prev, photo: base64 }));
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${BACKEND_URL}/api/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setProfile({
          name: res.data.name || "",
          email: res.data.email || "",
          phone: res.data.phone || "",
          farmLocation: res.data.farmLocation || "",
          language: res.data.language || "English",
          photo: res.data.photo || null,
        });
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };

    const fetchTickets = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${BACKEND_URL}/api/tickets/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTicketHistory(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Error fetching tickets:", err);
        setTicketHistory([]);
      }
    };

    fetchProfile();
    fetchTickets();
  }, []);

  const handleProfileChange = (key, value) =>
    setProfile(prev => ({ ...prev, [key]: value }));

  const handleProfileSave = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        `${BACKEND_URL}/api/profile`,
        {
          phone: profile.phone,
          farmLocation: profile.farmLocation,
          language: profile.language,
          photo: profile.photo,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setProfile(prev => ({ ...prev, ...res.data }));
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("Failed to update profile.");
    }
  };

  const handleTicketSubmit = async e => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        `${BACKEND_URL}/api/tickets`,
        { subject: ticket.subject, description: ticket.message },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setTicketHistory(prev => [res.data, ...prev]);
      setTicket({ subject: "", message: "" });
      alert("Ticket submitted successfully!");
    } catch (err) {
      console.error("Error submitting ticket:", err);
      alert("Failed to submit ticket.");
    }
  };

  return (
    <div className="p-8 min-h-screen bg-green-50">
      <h1 className="text-4xl font-bold text-green-900 mb-8 text-center">
        👤 Profile & Support
      </h1>

      {/* Farmer Profile */}
      <div className="bg-white p-6 rounded-2xl shadow-md border-2 border-green-200 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-green-800">
          Farmer Profile
        </h2>

        <div className="flex items-center gap-4 mb-4">
          <label className="cursor-pointer">
            <div className="w-24 h-24 rounded-full border-2 border-green-400 overflow-hidden bg-green-100 flex items-center justify-center">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt="Farmer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-green-600">Upload</span>
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoUpload}
            />
          </label>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="p-2 border rounded-lg focus:ring-2 focus:ring-green-400"
            value={profile.name}
            disabled
          />
          <input
            type="email"
            placeholder="Email"
            className="p-2 border rounded-lg focus:ring-2 focus:ring-green-400"
            value={profile.email}
            disabled
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="p-2 border rounded-lg focus:ring-2 focus:ring-green-400"
            value={profile.phone}
            onChange={e => handleProfileChange("phone", e.target.value)}
          />
          <input
            type="text"
            placeholder="Farm Location"
            className="p-2 border rounded-lg focus:ring-2 focus:ring-green-400"
            value={profile.farmLocation}
            onChange={e =>
              handleProfileChange("farmLocation", e.target.value)
            }
          />
          <select
            className="p-2 border rounded-lg focus:ring-2 focus:ring-green-400"
            value={profile.language}
            onChange={e => handleProfileChange("language", e.target.value)}
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Tamil</option>
            <option>Telugu</option>
          </select>
        </div>

        <button
          className="mt-4 bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition"
          onClick={handleProfileSave}
        >
          Save Profile
        </button>
      </div>

      {/* Ticket Support */}
      <div className="bg-white p-6 rounded-2xl shadow-md border-2 border-green-200 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-green-800">
          Helpdesk / Ticket Support
        </h2>
        <form onSubmit={handleTicketSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Subject"
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-green-400"
            value={ticket.subject}
            onChange={e => setTicket({ ...ticket, subject: e.target.value })}
            required
          />
          <textarea
            placeholder="Describe your issue..."
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-green-400"
            value={ticket.message}
            onChange={e => setTicket({ ...ticket, message: e.target.value })}
            rows={4}
            required
          />
          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition"
          >
            Submit Ticket
          </button>
        </form>
      </div>

      {/* Ticket History */}
      {ticketHistory.length > 0 && (
        <div className="bg-white p-6 rounded-2xl shadow-md border-2 border-green-200">
          <h2 className="text-2xl font-semibold mb-4 text-green-800">
            📝 Ticket History
          </h2>
          <ul className="space-y-4">
            {ticketHistory.map((t, idx) => (
              <li
                key={idx}
                className="p-3 border rounded-lg shadow-sm bg-green-50"
              >
                <p className="font-semibold text-green-700">{t.subject}</p>
                <p className="text-sm text-green-900 mt-1">{t.description}</p>
                <p className="text-xs text-green-600 mt-1">
                  Submitted: {new Date(t.createdAt).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
