
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import routes
const authRoutes = require("./Routes/authRoutes");
const staffRoutes = require("./Routes/staffRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/staff", staffRoutes);

// Test API
app.get("/", (req, res) => {
    res.send("Sunbeam Course Management Backend is running");
});


app.listen( process.env.PORT, (err) => {
    console.log(`Server running on port ${process.env.PORT}`);
});
