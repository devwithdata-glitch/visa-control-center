import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoute.js";
import scamRoutes from "./routes/scamRoute.js";
import masterRoutes from "./routes/masterRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Main Root Endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "API is running" });
});

// App Routes
app.use("/api/auth", authRoutes);
app.use("/api/scam-posts", scamRoutes);
app.use("/api/master-data", masterRoutes);

app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  // Initialize default admin on server startup
  const { initAdmin } = await import("./utils/initAdmin.js");
  await initAdmin();
});
