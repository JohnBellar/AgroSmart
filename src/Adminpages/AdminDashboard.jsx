import React, { useState, useEffect } from "react";
import { Users, UserPlus, UserMinus, MapPinCheck } from "lucide-react";
import PieChartComponent from "../components/PieChart";
import BarChartComponent from "../components/BarChart";
import TableView from "../components/TableView";
import DataEntryModal from "../components/DataentryModal";
import * as XLSX from "xlsx";

import { 
  getTotalFarmers, 
  getSensorDeployment, 
  getRegionalCropPatterns, 
  getDistrictCultivation, 
  getOilseedImports, 
  addFarmer, 
  removeFarmer, 
  sendNotification, 
  updateRegionalCropPatterns,
  addRegionalCropPattern,
  updateDistrictOilSeed,
  addDistrictOilSeed,
  updateOilseedImports,
  addOilseedImport,
  updateSensorDeployment,
  addSensorDeployment
} from "../api/adminApi";

import { CloudRain, Sun, Wind } from "lucide-react";

const weatherAlerts = [
  { region: "Coimbatore", alert: "Heavy Rain Expected – Stop Irrigation", icon: <CloudRain size={45} />, gradient: "from-blue-300 to-blue-500" },
  { region: "Jaipur", alert: "High Temperature – Mulching Recommended", icon: <Sun size={45} />, gradient: "from-yellow-300 to-orange-400" },
  { region: "Mysuru", alert: "Strong Winds – Protect Young Crops", icon: <Wind size={45} />, gradient: "from-gray-300 to-gray-500" },
];

export default function AdminDashboard() {
  const [totalFarmers, setTotalFarmers] = useState(0);
  const [farmersList, setFarmersList] = useState([]);
  const [sensorData, setSensorData] = useState([]);
  const [regionalCropData, setRegionalCropData] = useState([]);
  const [districtCultivation, setDistrictCultivation] = useState([]);
  const [importData, setImportData] = useState([]);

  const [tableViewData, setTableViewData] = useState(null);
  const [tableViewTitle, setTableViewTitle] = useState("");
  const [showTableView, setShowTableView] = useState(false);
  const [showAddFarmerModal, setShowAddFarmerModal] = useState(false);

  const [newFarmer, setNewFarmer] = useState({ name: "", email: "", phone: "", location: "" });
  const [loading, setLoading] = useState(true);

  // Data Entry Modal
  const [showDataEntryModal, setShowDataEntryModal] = useState(false);
  const [dataEntryTitle, setDataEntryTitle] = useState("");
  const [dataEntryData, setDataEntryData] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const farmersRes = await getTotalFarmers();
      setTotalFarmers(farmersRes.count || 0);
      setFarmersList(farmersRes.farmers || []);

      setSensorData(await getSensorDeployment() || []);
      setRegionalCropData(await getRegionalCropPatterns() || []);
      setDistrictCultivation(await getDistrictCultivation() || []);
      setImportData(await getOilseedImports() || []);
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
      alert("Failed to fetch dashboard data");
    } finally {
      setLoading(false);
    }
  };

  // ------------------ Farmers CRUD ------------------
  const handleViewFarmers = () => {
    if (!farmersList || farmersList.length === 0) {
      alert("No farmers available");
      return;
    }
    setTableViewTitle("All Farmers");
    setTableViewData(farmersList);
    setShowTableView(true);
  };

  const handleAddFarmer = async () => {
    try {
      await addFarmer(newFarmer);
      setShowAddFarmerModal(false);
      setNewFarmer({ name: "", email: "", phone: "", location: "" });
      fetchDashboardData();
      alert("Farmer added successfully");
    } catch (err) {
      console.error(err);
      alert("Error adding farmer");
    }
  };

  const handleRemoveFarmer = async (farmerId) => {
    if (!window.confirm("Are you sure you want to remove this farmer?")) return;
    try {
      await removeFarmer(farmerId);
      fetchDashboardData();
      alert("Farmer removed successfully");
    } catch (err) {
      console.error(err);
      alert("Error removing farmer");
    }
  };

  const handleAssignVisit = async (farmerId) => {
    try {
      await sendNotification({ farmerId, message: "You have a new visit assigned by admin." });
      alert("Visit notification sent to farmer");
    } catch (err) {
      console.error(err);
      alert("Error sending notification");
    }
  };

  // ------------------ Unified Excel Upload Handler ------------------
  const handleExcelUpload = async (e, section) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        const bstr = evt.target.result;
        const wb = XLSX.read(bstr, { type: "binary" });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws);

        if (data.length === 0) {
          alert("Excel file is empty");
          return;
        }

        let skippedRows = 0;

        if (section === "Sensor Deployment Status") {
          for (let r of data) {
            if (!r.farmerId || !r.location) { skippedRows++; continue; }
            await addSensorDeployment({
              location: r.location,
              deployed: r.deployed === "true" || r.deployed === true,
              farmerId: r.farmerId
            });
          }
          setSensorData(await getSensorDeployment());

        } else if (section === "Regional Crop Patterns") {
          for (let r of data) {
            const percentage = r.percentage ?? r.area ?? null;
            if (!r.region || !r.crop || percentage === null) { skippedRows++; continue; }
            await addRegionalCropPattern({
              region: r.region,
              crop: r.crop,
              percentage
            });
          }
          setRegionalCropData(await getRegionalCropPatterns());

        } else if (section === "District-wise Oilseed Cultivation") {
          for (let r of data) {
            const hectares = r.hectares ?? r.area ?? null;
            if (!r.district || !r.crop || hectares === null) { skippedRows++; continue; }
            await addDistrictOilSeed({
              district: r.district,
              crop: r.crop,
              hectares
            });
          }
          setDistrictCultivation(await getDistrictCultivation());

        } else if (section === "Oilseed Import Status") {
          for (let r of data) {
            const quantity = r.quantity ?? r.value ?? null;
            if (!r.country || !r.crop || quantity === null) { skippedRows++; continue; }
            await addOilseedImport({
              country: r.country,
              crop: r.crop,
              quantity
            });
          }
          setImportData(await getOilseedImports());
        }

        alert(`${section} uploaded successfully${skippedRows > 0 ? `, ${skippedRows} rows skipped due to missing required fields` : ""}`);

      } catch (err) {
        console.error("Error saving uploaded data:", err);
        alert("Failed to save uploaded data");
      }
    };
    reader.readAsBinaryString(file);
  };

  // ------------------ Save Data Entry Modal ------------------
  const handleSaveDataEntry = async (updatedRecords) => {
    try {
      if (dataEntryTitle === "Regional Crop Patterns") {
        for (let r of updatedRecords) {
          if (!r.region || !r.crop || r.percentage == null) continue;
          if (r._id) await updateRegionalCropPatterns(r);
          else await addRegionalCropPattern(r);
        }
        setRegionalCropData(updatedRecords);

      } else if (dataEntryTitle === "District-wise Oilseed Cultivation") {
        for (let r of updatedRecords) {
          if (!r.district || !r.crop || r.hectares == null) continue;
          if (r._id) await updateDistrictOilSeed(r);
          else await addDistrictOilSeed(r);
        }
        setDistrictCultivation(updatedRecords);

      } else if (dataEntryTitle === "Oilseed Import Status") {
        for (let r of updatedRecords) {
          if (!r.country || !r.crop || r.quantity == null) continue;
          if (r._id) await updateOilseedImports(r);
          else await addOilseedImport(r);
        }
        setImportData(updatedRecords);
      }

      alert("Data saved successfully");
      setShowDataEntryModal(false);

    } catch (err) {
      console.error(err);
      alert("Error saving data");
    }
  };

  if (loading) return <div className="p-6">Loading dashboard...</div>;

  return (
    <div className="p-6 w-full">

      {/* ---------------- TOP GRID ---------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* TOTAL FARMERS */}
        <div className="border border-black rounded-xl p-6 bg-gradient-to-r from-rose-200 via-red-100 to-pink-200 animate-gradient">
          <h2 className="text-2xl font-bold mb-3 bg-white px-3 py-1 rounded shadow-lg w-fit">Total Farmers Onboarded</h2>
          <p className="text-4xl font-bold text-gray-900 mb-4">{totalFarmers} Farmers</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div onClick={handleViewFarmers} className="flex flex-col items-center bg-white p-4 rounded-lg border shadow hover:scale-105 cursor-pointer">
              <Users size={32} className="text-blue-600" />
              <p className="font-semibold text-sm mt-2 text-center">View Farmers</p>
            </div>

            <div onClick={() => setShowAddFarmerModal(true)} className="flex flex-col items-center bg-white p-4 rounded-lg border shadow hover:scale-105 cursor-pointer">
              <UserPlus size={32} className="text-green-600" />
              <p className="font-semibold text-sm mt-2 text-center">Add Farmer</p>
            </div>

            <div onClick={handleViewFarmers} className="flex flex-col items-center bg-white p-4 rounded-lg border shadow hover:scale-105 cursor-pointer">
              <UserMinus size={32} className="text-red-600" />
              <p className="font-semibold text-sm mt-2 text-center">Remove Farmer</p>
            </div>

            <div onClick={handleViewFarmers} className="flex flex-col items-center bg-white p-4 rounded-lg border shadow hover:scale-105 cursor-pointer">
              <MapPinCheck size={32} className="text-purple-600" />
              <p className="font-semibold text-sm mt-2 text-center">Assign Visit</p>
            </div>
          </div>
        </div>

        {/* SENSOR DEPLOYMENT */}
        <div className="border border-black rounded-xl p-6 bg-gradient-to-r from-cyan-200 via-sky-100 to-blue-300 animate-gradient">
          <h2 className="text-2xl font-bold mb-3 bg-white px-3 py-1 rounded shadow-lg w-fit">Sensor Deployment Status</h2>
          <PieChartComponent data={sensorData} dataKey="status" nameKey="location" colors={["#60a5fa","#3b82f6","#2563eb"]} height={250} />
          <div className="flex gap-2 mt-3">
            <input type="file" accept=".xlsx, .xls" onChange={(e) => handleExcelUpload(e, "Sensor Deployment Status")} />
          </div>
        </div>

        {/* REGIONAL CROP PATTERNS */}
        <div className="border border-black rounded-xl p-6 bg-gradient-to-r from-purple-200 via-indigo-100 to-blue-200 animate-gradient-slow">
          <h2 className="text-2xl font-bold mb-3 bg-white px-3 py-1 rounded shadow-lg w-fit">Regional Crop Patterns</h2>
          <PieChartComponent data={regionalCropData} dataKey="percentage" nameKey="crop" colors={["#a78bfa","#8b5cf6","#7c3aed"]} height={250} />
          <div className="flex gap-2 mt-3">
            <input type="file" accept=".xlsx, .xls" onChange={(e) => handleExcelUpload(e, "Regional Crop Patterns")} />
          </div>
        </div>

        {/* DISTRICT OILSEED CULTIVATION */}
        <div className="border border-black rounded-xl p-6 bg-gradient-to-r from-green-200 via-emerald-100 to-teal-200 animate-gradient">
          <h2 className="text-2xl font-bold mb-3 bg-white px-3 py-1 rounded shadow-lg w-fit">District-wise Oilseed Cultivation</h2>
          <BarChartComponent 
            data={districtCultivation} 
            dataKey="district" 
            bars={[{ key: "hectares", color: "#22c55e" }]} 
          />
          <div className="flex gap-2 mt-3">
            <input type="file" accept=".xlsx, .xls" onChange={(e) => handleExcelUpload(e, "District-wise Oilseed Cultivation")} />
          </div>
        </div>

        {/* OILSEED IMPORT STATUS */}
        <div className="border border-black rounded-xl p-6 bg-gradient-to-r from-orange-200 via-yellow-100 to-lime-200 animate-gradient-slow col-span-1 lg:col-span-2">
          <h2 className="text-2xl font-bold mb-3 bg-white px-3 py-1 rounded shadow-lg w-fit">Oilseed Import Status by Country</h2>
          <BarChartComponent data={importData} dataKey="crop" bars={[{ key: "quantity", color: "#f97316" }]} />
          <div className="flex gap-2 mt-3">
            <input type="file" accept=".xlsx, .xls" onChange={(e) => handleExcelUpload(e, "Oilseed Import Status")} />
          </div>
        </div>

      </div>

      {/* WEATHER ALERTS */}
      <div className="mt-8 border border-black rounded-xl p-6 bg-gradient-to-r from-red-200 via-rose-100 to-pink-300 animate-gradient-slow w-full">
        <h2 className="text-2xl font-bold mb-5 bg-white px-3 py-1 rounded shadow-lg w-fit">Weather & Pest Alerts Forecasting</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {weatherAlerts.map((w, index) => (
            <div key={index} className={`p-5 rounded-lg shadow-lg border bg-gradient-to-br ${w.gradient}`}>
              <h3 className="font-bold text-xl">{w.region}</h3>
              <p className="mt-1 font-medium">{w.alert}</p>
              <div className="mt-4">{w.icon}</div>
            </div>
          ))}
        </div>
      </div>

      {/* TABLE VIEW MODAL */}
      {showTableView && tableViewData && (
        <TableView 
          title={tableViewTitle} 
          data={tableViewData} 
          onClose={() => setShowTableView(false)} 
          onRemove={handleRemoveFarmer} 
          onAssignVisit={handleAssignVisit} 
        />
      )}

      {/* ADD FARMER MODAL */}
      {showAddFarmerModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl w-96">
            <h2 className="text-xl font-bold mb-4">Add New Farmer</h2>
            {["name","email","phone","location"].map((field) => (
              <input
                key={field}
                type={field==="email" ? "email" : "text"}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={newFarmer[field]}
                onChange={(e) => setNewFarmer({...newFarmer, [field]: e.target.value})}
                className="w-full mb-2 p-2 border rounded"
              />
            ))}
            <div className="flex justify-end gap-2 mt-2">
              <button className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400" onClick={() => setShowAddFarmerModal(false)}>Cancel</button>
              <button className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600" onClick={handleAddFarmer}>Add</button>
            </div>
          </div>
        </div>
      )}

      {/* DATA ENTRY MODAL */}
      {showDataEntryModal && (
        <DataEntryModal
          title={dataEntryTitle}
          data={dataEntryData}
          onClose={() => setShowDataEntryModal(false)}
          onSave={handleSaveDataEntry}
        />
      )}
    </div>
  );
}
