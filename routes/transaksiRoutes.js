import express from "express";
import { getTransaksi } from "../controllers/transaksiController.js";
const router = express.Router();

router.get("/", getTransaksi);
export default router;
