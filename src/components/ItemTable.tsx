import { useState, useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL; // backend URL dari .env

const ItemTable = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newItem, setNewItem] = useState({ name: "", quantity: 0 });
  const [editItemId, setEditItemId] = useState(null);
  const [editItemData, setEditItemData] = useState({ name: "", quantity: 0 });

  // Fetch data
  const fetchItems = () => {
    setLoading(true);
    fetch(`${API_URL}/api/items`)
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchItems();
  }, []);

 // Tambah item baru dengan debug
const handleAdd = async () => {
  // Validasi input
  if (!newItem.name || newItem.quantity <= 0) {
    return alert("Isi data dengan benar!");
  }

  try {
    console.log("Mengirim item:", newItem); // cek payload sebelum dikirim

    const res = await fetch(`${API_URL}/api/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItem),
    });

    // Ambil response text dulu untuk debug
    const text = await res.text();
    console.log("Response status:", res.status, "Response body:", text);

    if (!res.ok) {
      // kalau server kirim pesan error, tampilkan
      throw new Error(text || "Gagal menambahkan item");
    }

    // parsing JSON
    const data = JSON.parse(text);

    console.log("Item berhasil ditambahkan:", data);

    // reset form
    setNewItem({ name: "", quantity: 0 });

    // refresh list
    fetchItems();
  } catch (err) {
    console.error("Error menambahkan item:", err.message);
    alert("Gagal menambahkan item. Cek console untuk detail.");
  }
};


  // Update item
  const handleUpdate = (id) => {
    fetch(`${API_URL}/api/items/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editItemData),
    })
      .then((res) => res.json())
      .then(() => {
        setEditItemId(null);
        setEditItemData({ name: "", quantity: 0 });
        fetchItems();
      })
      .catch((err) => console.error(err));
  };

   // 🔥 Hapus item
  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus item ini?")) return;

    try {
      const res = await fetch(`${API_URL}/api/items/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Gagal menghapus item");
      }

      console.log(`Item dengan ID ${id} berhasil dihapus`);
      fetchItems();
    } catch (err) {
      console.error("Error menghapus item:", err.message);
      alert("Gagal menghapus item. Cek console untuk detail.");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h3 className="text-xl font-semibold mb-2">Tambah Stok Baru</h3>
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Nama Barang"
          value={newItem.name}
          onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
          className="border px-2 py-1"
        />
        <input
          type="number"
          placeholder="Jumlah"
          value={newItem.quantity}
          onChange={(e) => setNewItem({ ...newItem, quantity: Number(e.target.value) })}
          className="border px-2 py-1"
        />
        <button onClick={handleAdd} className="bg-green-500 text-white px-4 py-1 rounded">
          Tambah
        </button>
      </div>

      <table className="min-w-full border border-gray-200">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Nama Barang</th>
            <th className="border px-4 py-2">Jumlah</th>
            <th className="border px-4 py-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id || item.id}>
              <td className="border px-4 py-2">{item.id || item.id}</td>
              <td className="border px-4 py-2">
                {editItemId === item.id ? (
                  <input
                    type="text"
                    value={editItemData.name}
                    onChange={(e) => setEditItemData({ ...editItemData, name: e.target.value })}
                    className="border px-2 py-1"
                  />
                ) : (
                  item.name
                )}
              </td>
              <td className="border px-4 py-2">
                {editItemId === item.id ? (
                  <input
                    type="number"
                    value={editItemData.quantity}
                    onChange={(e) =>
                      setEditItemData({ ...editItemData, quantity: Number(e.target.value) })
                    }
                    className="border px-2 py-1"
                  />
                ) : (
                  item.quantity
                )}
              </td>
              <td className="border px-4 py-2 flex gap-2">
                {editItemId === item.id ? (
                  <button
                    onClick={() => handleUpdate(item.id)}
                    className="bg-blue-500 text-white px-2 py-1 rounded"
                  >
                    Simpan
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setEditItemId(item.id);
                      setEditItemData({ name: item.name, quantity: item.quantity });
                    }}
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                )}
                {/* Tombol Hapus */}
                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ItemTable;
