import db from "../config/db.js";

export const getItems = (req, res) => {
  db.query("SELECT * FROM items ORDER BY name ASC", (err, results) => {
    if (err) return res.status(500).json({ message: "Gagal mengambil data items", error: err });
    res.json(results);
  });
};

export const addItem = (req, res) => {
  const { name, quantity } = req.body;
  if (!name) return res.status(400).json({ message: "Nama item wajib diisi" });

  const query = "INSERT INTO items (name, quantity) VALUES (?, ?)";
  db.query(query, [name, quantity || null], (err) => {
    if (err) return res.status(500).json({ message: "Gagal menambahkan item", error: err });
    res.json({ message: "Item berhasil ditambahkan" });
  });
};

export const updateItem = (req, res) => {
  const { id } = req.params;
  const { name, quantity } = req.body;

  const query = `
    UPDATE items
    SET name = COALESCE(?, name),
        quantity = COALESCE(?, quantity)
    WHERE id = ?
  `;

  db.query(query, [name, quantity, id], (err, result) => {
    if (err) return res.status(500).json({ message: "Gagal mengupdate item", error: err });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Item tidak ditemukan" });
    res.json({ message: "Item berhasil diperbarui" });
  });
};


export const deleteItem = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM items WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ message: "Gagal menghapus item", error: err });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Item tidak ditemukan" });
    res.json({ message: "Item berhasil dihapus" });
  });
};
