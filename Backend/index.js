const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// TEST ROUTE (IMPORTANT)
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// MongoDB Connection
mongoose
  .connect("mongodb://localhost:27017/legal_dashboard")
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
  

// Routes
const dashboardRoutes = require("./routes/dashboardRoutes");
app.use("/api", dashboardRoutes);

// Server Start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
