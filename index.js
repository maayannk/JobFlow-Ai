require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
require("./scheduler/cronJobs"); // Initialize cron jobs

const jobsRoutes = require("./routes/jobsRoutes");

const app = express();
app.use(morgan("dev"));

// Robust CORS configuration
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: false // Must be false when origin is *
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Job Automation API Running");
});

app.use("/api/jobs", jobsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server synchronized and running on port ${PORT}`);
  console.log(`📅 System Time: ${new Date().toLocaleString()}`);
});

