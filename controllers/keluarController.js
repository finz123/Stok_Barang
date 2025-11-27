import db from '../config/db.js';

export const addProdukKeluar = (req, res) => {
  const { item_id, quantity, tanggal_transaksi, user_id } = req.body;

  if (!item_id || !quantity) {
    return res.status(400).json({ message: 'item_id dan quantity wajib diisi' });
  }

  // Cek apakah stok cukup dulu
  const checkQuery = `SELECT quantity FROM items WHERE id = ?`;
  db.query(checkQuery, [item_id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Gagal mengambil data stok', error: err });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: 'Barang tidak ditemukan' });
    }

    const currentQty = result[0].quantity;
    if (currentQty < quantity) {
      return res.status(400).json({ message: 'Stok tidak mencukupi' });
    }

    // Insert ke tabel produk_keluar
    const insertQuery = `
      INSERT INTO produk_keluar (item_id, quantity, tanggal_transaksi, user_id)
      VALUES (?, ?, ?, ?)
    `;
    db.query(insertQuery, [item_id, quantity, tanggal_transaksi, user_id || null], (err2) => {
      if (err2) {
        console.error(err2);
        return res.status(500).json({ message: 'Gagal menambahkan produk keluar', error: err2 });
      }

      // Kurangi stok di tabel items
      const updateQuery = `UPDATE items SET quantity = quantity - ? WHERE id = ?`;
      db.query(updateQuery, [quantity, item_id], (err3) => {
        if (err3) {
          console.error(err3);
          return res.status(500).json({ message: 'Gagal memperbarui stok barang', error: err3 });
        }

        res.json({ message: 'Produk keluar berhasil ditambahkan' });
      });
    });
  });
};
