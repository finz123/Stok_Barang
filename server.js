import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import userRoutes from "./routes/userRoutes.js";
import itemsRoutes from "./routes/itemsRoutes.js";
import masukRoutes from "./routes/masukRoutes.js";
import keluarRoutes from "./routes/keluarRoutes.js";
import transaksiRoutes from "./routes/transaksiRoutes.js";
import db from "./config/db.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);
app.use("/api/items", itemsRoutes);
app.use("/api/masuk", masukRoutes);
app.use("/api/keluar", keluarRoutes);
app.use("/api/transaksi", transaksiRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
