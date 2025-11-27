import db from "../config/db.js";


export const getTransaksi = (_, res) => {
  const sql = `
    SELECT id, 'MASUK' as tipe, item_id, quantity, tanggal FROM produk_masuk
    UNION
    SELECT id, 'KELUAR' as tipe, item_id, quantity, tanggal FROM produk_keluar
    ORDER BY tanggal DESC
  `;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};
