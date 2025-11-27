import express from "express";
import { tambahMasuk } from "../controllers/masukController.js";
const router = express.Router();

router.post("/", tambahMasuk);
export default router;
