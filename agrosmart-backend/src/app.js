const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const authRoutes = require("./routes/auth");
const farmerRoutes = require("./routes/farmers");
const userRoutes = require("./routes/users");

const app = express();

// --- CORS ---
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET","POST","PUT","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type","Authorization"]
}));

// --- Body parser ---
app.use(express.json());
app.use(morgan("dev"));

// --- Routes ---
app.use("/api/auth", authRoutes);
app.use("/api/farmers", farmerRoutes);
app.use("/api/users", userRoutes);

// --- Root ---
app.get("/", (req, res) => res.send("AgroSmart Backend Running..."));

module.exports = app;
