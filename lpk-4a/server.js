const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Data in-memory
let items = [
  { id: 1, nama: "Laptop", harga: 8000000 },
  { id: 2, nama: "Mouse", harga: 150000 },
];
let nextId = 3;

function parseId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// GET semua item
app.get("/api/items", (req, res) => {
  res.json({ sukses: true, data: items });
});

// GET item berdasarkan ID
app.get("/api/items/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ sukses: false, pesan: "ID tidak valid" });
  }

  const item = items.find((i) => i.id === id);
  if (!item) {
    return res
      .status(404)
      .json({ sukses: false, pesan: "Item tidak ditemukan" });
  }

  res.json({ sukses: true, data: item });
});

// POST tambah item baru
app.post("/api/items", (req, res) => {
  const { nama, harga } = req.body;
  const hargaNum = Number(harga);

  if (typeof nama !== "string" || !nama.trim() || harga === undefined || Number.isNaN(hargaNum)) {
    return res.status(400).json({
      sukses: false,
      pesan: "nama dan harga wajib diisi dengan benar",
    });
  }

  const baru = {
    id: nextId++,
    nama: nama.trim(),
    harga: hargaNum,
  };

  items.push(baru);
  res.status(201).json({ sukses: true, data: baru });
});

// PUT update item berdasarkan ID
app.put("/api/items/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ sukses: false, pesan: "ID tidak valid" });
  }

  const item = items.find((i) => i.id === id);
  if (!item) {
    return res
      .status(404)
      .json({ sukses: false, pesan: "Item tidak ditemukan" });
  }

  const { nama, harga } = req.body;

  if (nama !== undefined) {
    if (typeof nama !== "string" || !nama.trim()) {
      return res
        .status(400)
        .json({ sukses: false, pesan: "nama tidak boleh kosong" });
    }
    item.nama = nama.trim();
  }

  if (harga !== undefined) {
    const hargaNum = Number(harga);
    if (Number.isNaN(hargaNum)) {
      return res
        .status(400)
        .json({ sukses: false, pesan: "harga harus berupa angka" });
    }
    item.harga = hargaNum;
  }

  res.json({ sukses: true, data: item });
});

// DELETE hapus item berdasarkan ID
app.delete("/api/items/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ sukses: false, pesan: "ID tidak valid" });
  }

  const exists = items.some((i) => i.id === id);
  if (!exists) {
    return res
      .status(404)
      .json({ sukses: false, pesan: "Item tidak ditemukan" });
  }

  items = items.filter((i) => i.id !== id);
  res.json({ sukses: true, pesan: "Item berhasil dihapus" });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});