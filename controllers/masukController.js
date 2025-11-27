import db from "../config/db.js";

export const tambahMasuk = (req, res) => {
  const { item_id, quantity, tanggal_transaksi, user_id } = req.body;

  if (!item_id || !quantity) {
    return res.status(400).json({ message: "item_id dan quantity wajib diisi" });
  }

  // Insert ke tabel produk_masuk
  const query = `
    INSERT INTO produk_masuk (item_id, quantity, tanggal_transaksi, user_id)
    VALUES (?, ?, ?, ?)
  `;
  db.query(query, [item_id, quantity, tanggal_transaksi, user_id || null], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Gagal menambahkan data masuk", error: err });
    }

    // Update stok barang di tabel items
    const updateQuery = `UPDATE items SET quantity = quantity + ? WHERE id = ?`;
    db.query(updateQuery, [quantity, item_id], (err2) => {
      if (err2) {
        console.error(err2);
        return res.status(500).json({ message: "Gagal memperbarui stok barang", error: err2 });
      }

      res.json({ message: "Produk masuk berhasil ditambahkan" });
    });
  });
};
