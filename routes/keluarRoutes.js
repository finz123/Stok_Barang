import express from 'express';
import { addProdukKeluar } from '../controllers/keluarController.js';

const router = express.Router();

router.post('/', addProdukKeluar);

export default router;
